import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static-friendly: no server-only features are used; the blog is
  // fully pre-rendered at build time from Markdown files in /content.
};

export default nextConfig;
