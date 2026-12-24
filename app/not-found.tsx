import type { Metadata } from "next";
import Link from "next/link";
import { getAllArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "The page you were looking for could not be found. Browse the latest guides on Tech & AI Tools Hub instead.",
};

export default function NotFound() {
  const latest = getAllArticles().slice(0, 4);

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      <p className="flex items-center gap-2.5 font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-700">
        <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-blue-600" />
        Error 404
        <span
          aria-hidden="true"
          className="h-px w-10 bg-gradient-to-r from-blue-600 to-violet-400"
        />
      </p>
      <h1 className="font-display mt-5 text-5xl font-black leading-[1.02] tracking-tight text-[#111827] sm:text-6xl">
        This page wandered off.
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
        The link may be old, or the address may have a typo. The guides
        themselves are all still here — pick a starting point below.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex min-h-10 items-center rounded-full bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Go to homepage
        </Link>
        <Link
          href="/blog"
          className="inline-flex min-h-10 items-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#111827] shadow-sm ring-1 ring-slate-200 transition hover:ring-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Browse all articles
        </Link>
        <Link
          href="/tools"
          className="inline-flex min-h-10 items-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#111827] shadow-sm ring-1 ring-slate-200 transition hover:ring-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Try the Lab tools
        </Link>
      </div>

      {latest.length > 0 && (
        <section aria-labelledby="not-found-latest" className="mt-14">
          <h2
            id="not-found-latest"
            className="font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-slate-600"
          >
            Latest guides
          </h2>
          <ul className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
            {latest.map((article) => (
              <li key={article.slug}>
                <Link
                  href={`/blog/${article.slug}`}
                  className="group flex items-baseline justify-between gap-4 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <span className="font-display text-lg font-bold leading-snug text-[#111827] group-hover:text-blue-700">
                    {article.title}
                  </span>
                  <span className="shrink-0 font-mono text-[13px] font-semibold uppercase tracking-wide text-slate-600">
                    {article.category}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
