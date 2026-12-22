import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static-friendly: no server-only features are used; the blog is
  // fully pre-rendered at build time from Markdown files in /content.
  poweredByHeader: false,
  reactStrictMode: true,
  // Gzip/Brotli for HTML/JS/CSS (Next default; pinned so it can't regress).
  compress: true,
  images: {
    // Modern formats for card/hero images via next/image; local
    // /images/*.jpg only, so no remotePatterns needed. Optimised
    // variants are immutable per source file — cache them for a day.
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86400,
  },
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
          // Site is HTTPS-only on its own domain; pin browsers to HTTPS.
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains",
          },
          // Isolate browsing context; allow-popups keeps future
          // ad/payment popups working when AdSense units go live.
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin-allow-popups",
          },
          { key: "X-DNS-Prefetch-Control", value: "on" },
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
      {
        // Root public assets (logo, icons, OG image): rarely change,
        // safe to cache for a day with a week of stale-while-revalidate.
        source: "/:file(logo\\.svg|logo-mark\\.svg|favicon\\.svg|favicon\\.ico|apple-touch-icon\\.png|icon-192\\.png|icon-512\\.png|og-image\\.png|og-image\\.svg)",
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
