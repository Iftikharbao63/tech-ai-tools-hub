import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, SITE_NAME, SITE_URL, getAllArticles } from "@/lib/articles";
import { ArticleCard } from "@/components/ArticleCard";

export const metadata: Metadata = {
  title: "Blog — All Articles",
  description:
    "Browse every article on Tech & AI Tools Hub: AI tools, tech guides, software reviews, how-to tutorials and tech news.",
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: `Blog — All Articles | ${SITE_NAME}`,
    description:
      "Browse every article on Tech & AI Tools Hub: AI tools, tech guides, software reviews, how-to tutorials and tech news.",
    url: `${SITE_URL}/blog`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Blog — All Articles | ${SITE_NAME}`,
    description:
      "Browse every article on Tech & AI Tools Hub: AI tools, tech guides, software reviews, how-to tutorials and tech news.",
  },
};

const PAGE_SIZE = 9;

function pageHref(
  page: number,
  q: string,
  category: string,
): string {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (category) params.set("category", category);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/blog?${query}` : "/blog";
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; page?: string }>;
}) {
  const params = await searchParams;
  const q = (params.q || "").trim().toLowerCase();
  const category = params.category || "";
  const all = getAllArticles();
  const filtered = all.filter((a) => {
    const matchesCategory = !category || a.category === category;
    const matchesQuery =
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.description.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const requestedPage = parseInt(params.page || "1", 10);
  const currentPage = Math.min(
    totalPages,
    Math.max(1, Number.isNaN(requestedPage) ? 1 : requestedPage),
  );
  const pageArticles = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
        All articles
      </h1>
      <p className="mt-3 max-w-2xl text-slate-600">
        Practical guides, honest reviews and simple explanations — every article
        on {SITE_NAME}, in one place.
      </p>

      <form action="/blog" method="get" className="mt-6 flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row">
        <label htmlFor="blog-search" className="sr-only">Search articles</label>
        <input
          id="blog-search"
          name="q"
          type="search"
          defaultValue={params.q || ""}
          placeholder="Search articles…"
          className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-600"
        />
        <label htmlFor="blog-category" className="sr-only">Filter by category</label>
        <select
          id="blog-category"
          name="category"
          defaultValue={category}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-600"
        >
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <button type="submit" className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700">
          Filter
        </button>
        {(q || category) && (
          <Link href="/blog" className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-center text-sm font-bold text-slate-700 hover:bg-slate-100">
            Clear
          </Link>
        )}
      </form>

      <p className="mt-6 text-sm font-medium text-slate-500" role="status">
        {filtered.length} {filtered.length === 1 ? "article" : "articles"}
        {category ? ` in ${category}` : ""}
        {q ? ` matching “${params.q}”` : ""}
      </p>

      {filtered.length > 0 ? (
        <>
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pageArticles.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
          {totalPages > 1 && (
            <nav aria-label="Blog pages" className="mt-10 flex items-center justify-center gap-2">
              {currentPage > 1 && (
                <Link
                  href={pageHref(currentPage - 1, params.q || "", category)}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-100"
                >
                  ← Previous
                </Link>
              )}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <Link
                  key={p}
                  href={pageHref(p, params.q || "", category)}
                  aria-current={p === currentPage ? "page" : undefined}
                  className={
                    p === currentPage
                      ? "rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white"
                      : "rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-100"
                  }
                >
                  {p}
                </Link>
              ))}
              {currentPage < totalPages && (
                <Link
                  href={pageHref(currentPage + 1, params.q || "", category)}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-100"
                >
                  Next →
                </Link>
              )}
            </nav>
          )}
          {totalPages > 1 && (
            <p className="mt-4 text-center text-sm text-slate-500">
              Page {currentPage} of {totalPages}
            </p>
          )}
        </>
      ) : (
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-lg font-bold text-slate-900">No articles found</p>
          <p className="mt-2 text-sm text-slate-600">
            Try a different search term or category, or browse all articles.
          </p>
          <Link href="/blog" className="mt-4 inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700">
            Show all articles
          </Link>
        </div>
      )}
    </div>
  );
}
