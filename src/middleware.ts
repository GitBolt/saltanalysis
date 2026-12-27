import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const cleanSaltSegment = (segment: string): string => {
  let value = segment;
  try {
    value = decodeURIComponent(value);
  } catch {
    // keep
  }
  return value
    .replace(/[⁺⁻¹²³]/g, "")
    .replace(/[₀-₉]/g, (d) => `_${d.charCodeAt(0) - 0x2080}`)
    .toLowerCase();
};

// Old cation category pages now live at /group/<slug>.
const CATEGORY_TO_GROUP: Record<string, string> = {
  "group zero": "zero",
  "group i": "1",
  "group ii": "2",
  "group iii": "3",
  "group iv": "4",
  "group v (alkaline earth)": "5",
  "group vi": "6",
};

const STATIC_EXT_RE =
  /\.(?:png|jpe?g|gif|webp|avif|svg|ico|pdf|json|xml|txt|css|js|mjs|woff2?|ttf|eot|map|md)$/i;

const parseQuality = (params: string[]): number => {
  for (const param of params) {
    const trimmed = param.trim();
    if (trimmed.toLowerCase().startsWith("q=")) {
      const q = Number(trimmed.slice(2).trim());
      if (Number.isFinite(q) && q >= 0 && q <= 1) return q;
      return 0;
    }
  }
  return 1;
};

const prefersMarkdown = (acceptHeader: string | null): boolean => {
  if (!acceptHeader) return false;
  let mdQ = 0;
  let htmlQ: number | null = null;

  for (const part of acceptHeader.split(",")) {
    const [rawType, ...params] = part.split(";");
    const mediaType = rawType?.trim().toLowerCase();
    if (!mediaType) continue;
    const q = parseQuality(params);
    if (mediaType === "text/markdown") {
      if (q > mdQ) mdQ = q;
    } else if (mediaType === "text/html") {
      if (htmlQ === null || q > htmlQ) htmlQ = q;
    }
  }

  if (mdQ <= 0) return false;
  if (htmlQ === null) return true;
  return mdQ >= htmlQ;
};

const isMarkdownExcludedPath = (pathname: string): boolean => {
  if (pathname.startsWith("/_next/") || pathname === "/_next") return true;
  if (pathname.startsWith("/api/") || pathname === "/api") return true;
  if (pathname.startsWith("/category/") || pathname === "/category") return true;
  if (/^\/salt\/[^/]+\/flow\/?$/.test(pathname)) return true;
  if (STATIC_EXT_RE.test(pathname)) return true;
  return false;
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const category = pathname.match(/^\/category\/cation\/([^/]+)\/?$/);
  if (category) {
    let name = category[1];
    try {
      name = decodeURIComponent(name);
    } catch {
      // keep raw
    }
    const group = CATEGORY_TO_GROUP[name.trim().toLowerCase()];
    if (!group) return NextResponse.next();
    const url = request.nextUrl.clone();
    url.pathname = `/group/${group}`;
    return NextResponse.redirect(url, 301);
  }

  const match = pathname.match(/^\/salt\/([^/]+)\/(analysis|flow)\/?$/);
  if (match) {
    const [, salt, page] = match;
    let decoded = salt;
    try {
      decoded = decodeURIComponent(salt);
    } catch {
      // keep raw
    }
    // Only redirect when there were charge superscripts to strip. Comparing against the raw
    // (percent-encoded) segment would loop forever, because "|" always arrives as "%7C".
    const cleaned = cleanSaltSegment(salt);
    if (cleaned !== decoded) {
      const url = request.nextUrl.clone();
      url.pathname = `/salt/${cleaned}/${page}`;
      return NextResponse.redirect(url, 301);
    }
  }

  if (
    (request.method === "GET" || request.method === "HEAD") &&
    !isMarkdownExcludedPath(pathname) &&
    prefersMarkdown(request.headers.get("accept"))
  ) {
    const url = request.nextUrl.clone();
    url.pathname = "/api/md";
    url.search = "";
    url.searchParams.set("path", pathname);
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon\\.ico).*)"],
};
