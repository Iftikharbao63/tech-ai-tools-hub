import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static-friendly: no server-only features are used; the blog is
  // fully pre-rendered at build time from Markdown files in /content.
  poweredByHeader: false,
  reactStrictMode: true,
  // Gzip/Brotli for HTML/JS/CSS (Next default; pinned so it can't regress).
  compress: true,
  experimental: {
    // Client router cache: reuse a dynamic page (the /blog search/filter
    // route) for 30s so repeat clicks and back/forward feel instant
    // instead of re-fetching from the server every time. Different
    // search URLs are separate cache entries, so results stay correct.
    staleTimes: { dynamic: 30 },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
