import type { Metadata } from "next";
import { SITE_NAME, SITE_URL, getAllArticles, resolveFeaturedImage } from "@/lib/articles";
import { SavedArticles, type SavedArticleMeta } from "@/components/SavedArticles";

export const metadata: Metadata = {
  title: "Saved articles",
  description:
    "Your saved Tech & AI Tools Hub guides, stored only in this browser on this device.",
  alternates: { canonical: `${SITE_URL}/saved` },
  // Personal, device-local list — keep it out of search indexes and
  // out of the sitemap.
  robots: { index: false, follow: true },
  openGraph: {
    title: `Saved articles | ${SITE_NAME}`,
    description:
      "Your saved Tech & AI Tools Hub guides, stored only in this browser on this device.",
    url: `${SITE_URL}/saved`,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — Practical AI Tools, Tech Guides & Reviews`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Saved articles | ${SITE_NAME}`,
    description: "Your saved Tech & AI Tools Hub guides, stored only in this browser on this device.",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        alt: `${SITE_NAME} — Practical AI Tools, Tech Guides & Reviews`,
      },
    ],
  },
};

export default function SavedPage() {
  const articles: SavedArticleMeta[] = getAllArticles().map((a) => ({
    slug: a.slug,
    title: a.title,
    description: a.description,
    category: a.category,
    date: a.date,
    readingTime: a.readingTime,
    image: resolveFeaturedImage(a),
  }));

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-700">
        Saved for later
      </p>
      <h1 className="font-display mt-5 text-balance text-4xl font-black leading-[1.05] tracking-tight text-[#111827] sm:text-5xl">
        Your saved articles
      </h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">
        Guides you bookmarked with <strong>Save for later</strong>, most
        recently saved first. They live only in this browser — no account, no tracking,
        nothing sent to a server.
      </p>
      <SavedArticles articles={articles} />
    </div>
  );
}
