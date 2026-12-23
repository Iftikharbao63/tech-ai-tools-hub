import type { MetadataRoute } from "next";
import { SITE_URL, getAllArticles } from "@/lib/articles";

const STATIC_PAGES = [
  "about",
  "author",
  "contact",
  "privacy-policy",
  "terms",
  "disclaimer",
  "editorial-policy",
] as const;

const TOOL_PAGES = [
  "ai-cost-calculator",
  "password-strength",
  "reading-time",
  "image-compressor",
  "word-counter",
  "qr-code-generator",
  "json-formatter",
  "color-contrast-checker",
  "percentage-calculator",
  "ai-token-counter",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getAllArticles();
  const latestUpdate = articles.reduce(
    (latest, article) => (article.updated > latest ? article.updated : latest),
    articles[0]?.updated ?? "2026-12-11",
  );

  return [
    {
      url: `${SITE_URL}/`,
      lastModified: latestUpdate,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: latestUpdate,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/free-ai-tools-limits-tracker`,
      lastModified: "2026-12-23",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/tools`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...STATIC_PAGES.map((page) => ({
      url: `${SITE_URL}/${page}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...TOOL_PAGES.map((tool) => ({
      url: `${SITE_URL}/tools/${tool}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...articles.map((article) => ({
      url: `${SITE_URL}/blog/${article.slug}`,
      lastModified: article.updated,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
