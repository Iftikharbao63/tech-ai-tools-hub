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

function chipHref(category: string, q: string): string {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (category) params.set("category", category);
  const query = params.toString();
  return query ? `/blog?${query}` : "/blog";
}

const POPULAR_SEARCHES = ["AI tools", "Gemini", "password manager", "video editing"];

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
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <p className="text-xs font-extrabold uppercase tracking-widest text-blue-700">
        The blog
      </p>
      <h1 className="mt-2 text-4xl font-black tracking-tight text-[#111827] sm:text-5xl">
        All articles
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
        Practical guides, honest reviews and simple explanations — every article
        on {SITE_NAME}, in one place.
      </p>

      <form
        action="/blog"
        method="get"
        className="mt-8 flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200/80 sm:flex-row sm:items-center"
      >
        <div className="relative flex-1">
          <label htmlFor="blog-search" className="sr-only">Search articles</label>
          <span aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 hidden -translate-y-1/2 text-slate-400 sm:block">
            ⌕
          </span>
          <input
            id="blog-search"
            name="q"
            type="search"
            defaultValue={params.q || ""}
            placeholder="Search articles…"
            className="w-full rounded-xl border border-slate-200 bg-[#fafbfd] px-4 py-3 text-sm text-[#111827] outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10 sm:pl-10"
          />
        </div>
        <label htmlFor="blog-category" className="sr-only">Filter by category</label>
        <select
          id="blog-category"
          name="category"
          defaultValue={category}
          className="rounded-xl border border-slate-200 bg-[#fafbfd] px-3 py-3 text-sm text-[#111827] outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10"
        >
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <button
          type="submit"
          className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Filter
        </button>
        {(q || category) && (
          <Link
            href="/blog"
            className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-center text-sm font-bold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Clear
          </Link>
        )}
      </form>

      {/* Category quick-filter chips */}
      <div className="mt-5 flex flex-wrap items-center gap-2" aria-label="Filter by category">
        <Link
          href={chipHref("", params.q || "")}
          aria-current={!category ? "true" : undefined}
          className={
            !category
              ? "rounded-full bg-[#111827] px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              : "rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-slate-600 shadow-sm ring-1 ring-slate-200/80 transition hover:text-blue-700 hover:ring-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          }
        >
          All
        </Link>
        {CATEGORIES.map((c) => (
          <Link
            key={c}
            href={chipHref(c, params.q || "")}
            aria-current={category === c ? "true" : undefined}
            className={
              category === c
                ? "rounded-full bg-[#111827] px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                : "rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-slate-600 shadow-sm ring-1 ring-slate-200/80 transition hover:text-blue-700 hover:ring-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            }
          >
            {c}
          </Link>
        ))}
      </div>

      <p
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#f1f5f9] px-3.5 py-1.5 text-sm font-semibold text-slate-600"
        role="status"
      >
        <span className="font-extrabold text-[#111827]">{filtered.length}</span>
        {filtered.length === 1 ? "article" : "articles"}
        {category ? ` in ${category}` : ""}
        {q ? ` matching “${params.q}”` : ""}
      </p>

      {filtered.length > 0 ? (
        <>
          <div className="mt-6 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {pageArticles.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
          {totalPages > 1 && (
            <nav aria-label="Blog pages" className="mt-12 flex items-center justify-center gap-1.5">
              {currentPage > 1 && (
                <Link
                  href={pageHref(currentPage - 1, params.q || "", category)}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm transition hover:border-blue-200 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  ← Previous
                </Link>
              )}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <Link
                  key={p}
                  href={pageHref(p, params.q || "", category)}
                  aria-current={p === currentPage ? "page" : undefined}
                  aria-label={`Page ${p}`}
                  className={
                    p === currentPage
                      ? "flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white shadow-sm"
                      : "flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-sm font-bold text-slate-700 shadow-sm transition hover:border-blue-200 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                  }
                >
                  {p}
                </Link>
              ))}
              {currentPage < totalPages && (
                <Link
                  href={pageHref(currentPage + 1, params.q || "", category)}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm transition hover:border-blue-200 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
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
        <div className="mt-6 rounded-3xl bg-white px-6 py-14 text-center shadow-sm ring-1 ring-slate-200/80">
          <span
            aria-hidden="true"
            className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-2xl text-blue-600"
          >
            ⌕
          </span>
          <p className="mt-5 text-xl font-extrabold tracking-tight text-[#111827]">
            No articles found
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
            We couldn&apos;t find anything
            {q ? ` matching “${params.q}”` : ""}
            {category ? ` in ${category}` : ""}. Try a different search term or
            category, or browse all articles.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Popular:
            </span>
            {POPULAR_SEARCHES.map((term) => (
              <Link
                key={term}
                href={`/blog?q=${encodeURIComponent(term)}`}
                className="rounded-full bg-[#f1f5f9] px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {term}
              </Link>
            ))}
          </div>
          <Link
            href="/blog"
            className="mt-7 inline-block rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Show all articles
          </Link>
        </div>
      )}
    </div>
  );
}
