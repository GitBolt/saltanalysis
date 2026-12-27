import type { NextApiRequest, NextApiResponse } from "next";
import { renderMarkdownForPath, SITE_URL } from "@/lib/markdown";

const LLMS_LINKS = `<${SITE_URL}/llms.txt>; rel="alternate"; type="text/plain", <${SITE_URL}/llms-full.txt>; rel="alternate"; type="text/plain"`;

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return res.status(405).send("Method Not Allowed");
  }

  const rawParam = req.query.path;
  const rawPath = Array.isArray(rawParam) ? rawParam.join("/") : rawParam ?? "/";
  const normalizedPath = rawPath.startsWith("/") ? rawPath : `/${rawPath}`;

  const doc = renderMarkdownForPath(normalizedPath);
  if (!doc) {
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("X-Robots-Tag", "noindex");
    return res.status(404).send("Not found");
  }

  const tokenEstimate = Math.ceil(doc.markdown.length / 4);

  res.setHeader("Content-Type", "text/markdown; charset=utf-8");
  res.setHeader("Vary", "Accept, Accept-Encoding");
  res.setHeader("X-Robots-Tag", "noindex");
  res.setHeader("Link", `<${doc.canonicalUrl}>; rel="canonical", ${LLMS_LINKS}`);
  res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=604800");
  res.setHeader("x-markdown-tokens", String(tokenEstimate));

  if (req.method === "HEAD") {
    return res.status(200).end();
  }
  return res.status(200).send(doc.markdown);
}
