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
  if (!match) return NextResponse.next();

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
  if (cleaned === decoded) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/salt/${cleaned}/${page}`;
  return NextResponse.redirect(url, 301);
}

export const config = {
  matcher: ["/salt/:path*", "/category/cation/:path*"],
};
