// Tells Bing (which shares with the other IndexNow engines) about every URL in the live sitemap.
// Run after a production deploy:  node scripts/indexnow.mjs [path-prefix ...]
// With prefixes (e.g. /ion /test) only matching URLs are sent.
const KEY = "d11984b2bbd8541f730b56e4aef710c3";
const HOST = "saltanalysis.com";
const prefixes = process.argv.slice(2);

const index = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const sitemaps = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const urls = [];
for (const sitemap of sitemaps) {
  const xml = await (await fetch(sitemap)).text();
  for (const [, loc] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const path = new URL(loc).pathname;
    if (!prefixes.length || prefixes.some((p) => path.startsWith(p))) urls.push(loc);
  }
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
console.log(`IndexNow: sent ${urls.length} URLs, HTTP ${res.status}`);
