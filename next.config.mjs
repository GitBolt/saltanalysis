/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    outputFileTracingIncludes: {
      "/api/md": ["./public/anions.json", "./public/cations.json"],
    },
    outputFileTracingExcludes: {
      "/api/md": [
        "./public/salt-analysis-chart.pdf",
        "./public/salt-analysis-chart.png",
        "./public/og.png",
        "./public/favicon.ico",
        "./public/robots.txt",
        "./public/sitemap*.xml",
        "./public/llms*.txt",
        "./public/d11984b2bbd8541f730b56e4aef710c3.txt",
      ],
    },
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.saltanalysis.com" }],
        destination: "https://saltanalysis.com/:path*",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/index.md",
        destination: "/api/md?path=/",
      },
      {
        source: "/:path*.md",
        destination: "/api/md?path=/:path*",
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
        ],
      },
      {
        source: "/((?!api/|_next/|.*\\.md$|salt-analysis-chart\\.pdf$).*)",
        headers: [
          { key: "Vary", value: "Accept, Accept-Encoding" },
        ],
      },
      {
        source: "/((?!api/|_next/|.*\\.md$|salt-analysis-chart\\.pdf$).*)",
        missing: [
          { type: "header", key: "accept", value: ".*text/markdown.*" },
        ],
        headers: [
          {
            key: "Link",
            value:
              '<https://saltanalysis.com/llms.txt>; rel="alternate"; type="text/plain", <https://saltanalysis.com/llms-full.txt>; rel="alternate"; type="text/plain"',
          },
        ],
      },
      {
        source: "/salt-analysis-chart.pdf",
        headers: [
          {
            key: "Link",
            value:
              '<https://saltanalysis.com/salt-analysis-chart>; rel="canonical", <https://saltanalysis.com/llms.txt>; rel="alternate"; type="text/plain", <https://saltanalysis.com/llms-full.txt>; rel="alternate"; type="text/plain"',
          },
        ],
      },
      {
        source: "/api/((?!md$).*)",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      {
        source: "/salt/:salt/flow",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, follow" },
        ],
      },
    ];
  },
};

export default nextConfig;
