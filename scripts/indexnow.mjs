// Tells Bing (which shares with the other IndexNow engines) about every URL in the live sitemap.
// Run after a production deploy:  node scripts/indexnow.mjs [path-prefix ...]
// With prefixes (e.g. /ion /test) only matching URLs are sent.
const KEY = "d11984b2bbd8541f730b56e4aef710c3";
const HOST = "saltanalysis.com";
const prefixes = process.argv.slice(2);

const fetchText = async (url) => {
  const res = await fetch(url);
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}: HTTP ${res.status} ${text.slice(0, 200)}`);
  }
  return text;
};

const index = await fetchText(`https://${HOST}/sitemap.xml`);
const sitemaps = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const urls = [];
for (const sitemap of sitemaps) {
  const xml = await fetchText(sitemap);
  for (const [, loc] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const path = new URL(loc).pathname;
    if (!prefixes.length || prefixes.some((p) => path.startsWith(p))) urls.push(loc);
  }
}

if (urls.length === 0) {
  console.error("IndexNow: no matching URLs found in sitemap.");
  process.exit(1);
}

const res = await fetch("https://www.bing.com/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList: urls,
  }),
});

const body = await res.text();
console.log(
  `IndexNow: sent ${urls.length} URLs, HTTP ${res.status}${body ? ` (${body.trim()})` : ""}`
);

if (!res.ok) {
  console.error(`IndexNow submission failed: HTTP ${res.status} ${body}`);
  process.exit(1);
}
