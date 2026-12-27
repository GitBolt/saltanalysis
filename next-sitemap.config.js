/** @type {import('next-sitemap').IConfig} */
const DATES = require("./src/data/content-dates.json");
const UNLISTED = require("./src/data/unlisted-salts.json");

const isUnlistedSalt = (path) => {
  const m = decodeURIComponent(path).match(/^\/salt\/([^|]+)\|([^/]+)\/analysis$/);
  if (!m) return false;
  const [, cation, anion] = m;
  return (
    UNLISTED.cations.includes(cation) ||
    UNLISTED.anions.includes(anion) ||
    UNLISTED.pairs.includes(`${cation}|${anion}`)
  );
};

const sectionFor = (path) => {
  if (path === "/") return "home";
  if (path === "/how-to-do-salt-analysis") return "guide";
  if (path === "/salt-analysis-chart") return "chart";
  const first = path.split("/")[1];
  return DATES[first] ? first : "home";
};
const FEATURED_SALTS = new Set([
  "/salt/nh_4|cl/analysis",
  "/salt/pb|ch_3coo/analysis",
  "/salt/nh_4|co_3/analysis",
  "/salt/nh_4|so_4/analysis",
  "/salt/al|so_4/analysis",
  "/salt/pb|no_3/analysis",
  "/salt/zn|so_4/analysis",
  "/salt/ba|cl/analysis",
  "/salt/al|no_3/analysis",
  "/salt/cu|so_4/analysis",
  "/salt/mg|so_4/analysis",
  "/salt/pb|cl/analysis",
  "/salt/sr|cl/analysis",
  "/salt/ba|no_3/analysis",
  "/salt/ca|co_3/analysis",
  "/salt/zn|cl/analysis",
  "/salt/nh_4|c_2o_4/analysis",
  "/salt/ba|br/analysis",
]);

module.exports = {
  siteUrl: "https://saltanalysis.com",
  generateRobotsTxt: true,
  generateIndexSitemap: true,
  autoLastmod: false,
  changefreq: "weekly",
  priority: 0.7,
  exclude: ["/api/*", "/salt/*/flow", "/404", "/category/*"],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/*"],
      },
      { userAgent: "Googlebot", allow: "/", disallow: ["/api/*"] },
      { userAgent: "Bingbot", allow: "/", disallow: ["/api/*"] },
      { userAgent: "OAI-SearchBot", allow: "/", disallow: ["/api/*"] },
      { userAgent: "ChatGPT-User", allow: "/", disallow: ["/api/*"] },
      { userAgent: "GPTBot", allow: "/", disallow: ["/api/*"] },
      { userAgent: "PerplexityBot", allow: "/", disallow: ["/api/*"] },
      { userAgent: "Perplexity-User", allow: "/", disallow: ["/api/*"] },
      { userAgent: "ClaudeBot", allow: "/", disallow: ["/api/*"] },
      { userAgent: "Claude-SearchBot", allow: "/", disallow: ["/api/*"] },
      { userAgent: "Claude-User", allow: "/", disallow: ["/api/*"] },
      { userAgent: "Google-Extended", allow: "/", disallow: ["/api/*"] },
      { userAgent: "Applebot", allow: "/", disallow: ["/api/*"] },
      { userAgent: "Applebot-Extended", allow: "/", disallow: ["/api/*"] },
      { userAgent: "Meta-ExternalAgent", allow: "/", disallow: ["/api/*"] },
      { userAgent: "Meta-ExternalFetcher", allow: "/", disallow: ["/api/*"] },
      { userAgent: "DuckAssistBot", allow: "/", disallow: ["/api/*"] },
      { userAgent: "MistralAI-User", allow: "/", disallow: ["/api/*"] },
      { userAgent: "Amazonbot", allow: "/", disallow: ["/api/*"] },
      { userAgent: "YouBot", allow: "/", disallow: ["/api/*"] },
      { userAgent: "cohere-ai", allow: "/", disallow: ["/api/*"] },
    ],
  },
  transform: async (config, path) => {
    if (isUnlistedSalt(path)) return null;
    let priority = 0.7;
    let changefreq = "weekly";

    if (path === "/") {
      priority = 1.0;
      changefreq = "daily";
    } else if (
      path === "/how-to-do-salt-analysis" ||
      path === "/viva" ||
      path === "/lab"
    ) {
      priority = 0.95;
      changefreq = "weekly";
    } else if (path === "/quiz") {
      priority = 0.85;
      changefreq = "weekly";
    } else if (FEATURED_SALTS.has(path)) {
      priority = 0.95;
      changefreq = "weekly";
    } else if (path.startsWith("/salt/")) {
      priority = 0.8;
      changefreq = "monthly";
    } else if (path.includes("Additional")) {
      priority = 0.4;
      changefreq = "monthly";
    } else if (
      path === "/salt-analysis-chart" ||
      path.startsWith("/ion/") ||
      path.startsWith("/test/") ||
      path.startsWith("/group/")
    ) {
      priority = 0.9;
      changefreq = "monthly";
    } else if (path.startsWith("/identify/") || path === "/exam") {
      priority = 0.85;
      changefreq = "monthly";
    } else if (path.startsWith("/category/")) {
      priority = 0.75;
      changefreq = "weekly";
    }

    return {
      loc: encodeURI(path),
      lastmod: DATES[sectionFor(path)],
      changefreq,
      priority,
      trailingSlash: path === "/",
      alternateRefs: config.alternateRefs ?? [],
    };
  },
};
