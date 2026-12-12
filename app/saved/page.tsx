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
    <div className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2563EB]">
        Saved for later
      </p>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
        Your saved articles
      </h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">
        Guides you bookmarked with <strong>Save for later</strong>, newest
        first. They live only in this browser — no account, no tracking,
        nothing sent to a server.
      </p>
      <SavedArticles articles={articles} />
    </div>
  );
}
