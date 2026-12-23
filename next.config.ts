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
    // Every source image is 1600x900, so cap candidates at 1600w: the
    // default 1920/2048/3840 entries only bloat every srcset/preload
    // and can trigger upscaled downloads on very wide screens.
    deviceSizes: [480, 640, 750, 828, 1080, 1200, 1600],
    // Optimised variants are immutable per (source, width, quality) and
    // featured images use per-article filenames, so cache for a week.
    minimumCacheTTL: 604800,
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
          { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=2592000",
          },
        ],
      },
      {
        source: "/:file(ads\\.txt|robots\\.txt)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, stale-while-revalidate=86400",
          },
        ],
      },
      {
        // Root public assets (logo, icons, OG image): rarely change,
        // safe to cache for a week with a month of stale-while-revalidate.
        source: "/:file(logo\\.svg|logo-mark\\.svg|favicon\\.svg|favicon\\.ico|apple-touch-icon\\.png|icon-192\\.png|icon-512\\.png|og-image\\.png|og-image\\.svg)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=2592000",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
