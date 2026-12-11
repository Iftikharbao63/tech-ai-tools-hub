import type { Metadata } from "next";
import fs from "fs";
import path from "path";
import {
  CATEGORIES,
  SITE_NAME,
  SITE_URL,
  formatDate,
  getAllArticles,
} from "@/lib/articles";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Publication dashboard for Tech & AI Tools Hub: article counts, category breakdown, reading totals and site status — all computed from the site's real content.",
  alternates: { canonical: `${SITE_URL}/dashboard` },
  openGraph: {
    title: `Dashboard | ${SITE_NAME}`,
    description:
      "Publication dashboard for Tech & AI Tools Hub: article counts, category breakdown, reading totals and site status.",
    url: `${SITE_URL}/dashboard`,
    type: "website",
  },
};

const TRUST_PAGES = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Editorial Policy", href: "/editorial-policy" },
  { label: "Author", href: "/author" },
];

function wordCount(md: string): number {
  return md.split(/\s+/).filter(Boolean).length;
}

function sitemapUrlCount(): number | null {
  try {
    const xml = fs.readFileSync(
      path.join(process.cwd(), "public", "sitemap.xml"),
      "utf-8",
    );
    return (xml.match(/<loc>/g) ?? []).length;
  } catch {
    return null;
  }
}

export default function DashboardPage() {
  const articles = getAllArticles();
  const totalWords = articles.reduce((sum, a) => sum + wordCount(a.content), 0);
  const totalMinutes = articles.reduce((sum, a) => sum + a.readingTime, 0);
  const totalHours = Math.floor(totalMinutes / 60);
  const totalMinutesRemainder = totalMinutes % 60;
  const dates = articles.map((a) => a.date).sort();
  const oldest = dates[0];
  const newest = dates[dates.length - 1];
  const sitemapCount = sitemapUrlCount();

  const byCategory = CATEGORIES.map((category) => ({
    category,
    count: articles.filter((a) => a.category === category).length,
  })).sort((a, b) => b.count - a.count);
  const maxCategoryCount = Math.max(...byCategory.map((c) => c.count), 1);

  const byWords = [...articles].sort(
    (a, b) => wordCount(b.content) - wordCount(a.content),
  );
  const longest = byWords[0];
  const shortest = byWords[byWords.length - 1];
  const latest = articles.slice(0, 5);

  const stats = [
    { label: "Articles published", value: String(articles.length), note: "original guides, reviews and explainers" },
    { label: "Categories", value: String(CATEGORIES.length), note: "AI Tools to Tech News" },
    {
      label: "Total words",
      value: totalWords.toLocaleString("en-US"),
      note: "across all article bodies",
    },
    {
      label: "Total reading time",
      value: `${totalHours} h ${totalMinutesRemainder} min`,
      note: `${totalMinutes} minutes in total`,
    },
    { label: "First published", value: formatDate(oldest), note: "oldest article date" },
    { label: "Newest article", value: formatDate(newest), note: "most recent publication date" },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
        Publication dashboard
      </p>
      <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
        Site dashboard
      </h1>
      <p className="mt-3 max-w-2xl text-slate-600">
        A live overview of {SITE_NAME}, computed from the site&apos;s real
        articles and pages. No traffic, view, revenue or visitor numbers are
        shown here — this site runs no analytics, so none exist to show.
      </p>

      {/* Stat cards — Bento grid */}
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {stat.label}
            </p>
            <p className="mt-2 text-3xl font-black tracking-tight text-slate-900">
              {stat.value}
            </p>
            <p className="mt-1 text-sm text-slate-500">{stat.note}</p>
          </div>
        ))}
      </div>

      {/* Category breakdown + longest/shortest */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
            Articles by category
          </h2>
          <ul className="mt-5 space-y-4">
            {byCategory.map(({ category, count }) => (
              <li key={category}>
                <div className="flex items-baseline justify-between text-sm">
                  <a
                    href={`/blog?category=${encodeURIComponent(category)}`}
                    className="font-semibold text-slate-900 hover:text-blue-600"
                  >
                    {category}
                  </a>
                  <span className="text-slate-500">
                    {count} {count === 1 ? "article" : "articles"}
                  </span>
                </div>
                <div
                  className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100"
                  role="img"
                  aria-label={`${category}: ${count} articles`}
                >
                  <div
                    className="h-full rounded-full bg-blue-600"
                    style={{ width: `${(count / maxCategoryCount) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-slate-500">
            {articles.length} articles across {CATEGORIES.length} categories.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
            Longest &amp; shortest reads
          </h2>
          <dl className="mt-5 space-y-5">
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Longest article
              </dt>
              <dd className="mt-1">
                <a
                  href={`/blog/${longest.slug}`}
                  className="font-semibold text-slate-900 hover:text-blue-600"
                >
                  {longest.title}
                </a>
                <p className="mt-0.5 text-sm text-slate-500">
                  {wordCount(longest.content).toLocaleString("en-US")} words ·{" "}
                  {longest.readingTime} min read · {longest.category}
                </p>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Shortest article
              </dt>
              <dd className="mt-1">
                <a
                  href={`/blog/${shortest.slug}`}
                  className="font-semibold text-slate-900 hover:text-blue-600"
                >
                  {shortest.title}
                </a>
                <p className="mt-0.5 text-sm text-slate-500">
                  {wordCount(shortest.content).toLocaleString("en-US")} words ·{" "}
                  {shortest.readingTime} min read · {shortest.category}
                </p>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Reading time range
              </dt>
              <dd className="mt-1 text-sm text-slate-600">
                Every article takes between{" "}
                {Math.min(...articles.map((a) => a.readingTime))} and{" "}
                {Math.max(...articles.map((a) => a.readingTime))} minutes to
                read.
              </dd>
            </div>
          </dl>
        </section>
      </div>

      {/* Latest articles */}
      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
            Latest articles
          </h2>
          <a href="/blog" className="text-sm font-semibold text-blue-600 hover:text-blue-700">
            View all articles →
          </a>
        </div>
        <p className="mt-1 text-sm text-slate-500">
          All articles were published on 11 December 2026, so this list
          follows the site&apos;s publication order.
        </p>
        <ul className="mt-5 divide-y divide-slate-100">
          {latest.map((article) => (
            <li key={article.slug} className="py-4 first:pt-0 last:pb-0">
              <a
                href={`/blog/${article.slug}`}
                className="text-base font-semibold text-slate-900 hover:text-blue-600"
              >
                {article.title}
              </a>
              <p className="mt-0.5 text-sm text-slate-500">
                {article.category} · {formatDate(article.date)} ·{" "}
                {article.readingTime} min read
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Site status */}
      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
          Site status
        </h2>
        <dl className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-slate-50 p-4">
            <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Sitemap
            </dt>
            <dd className="mt-1 text-sm text-slate-700">
              <a href="/sitemap.xml" className="font-semibold text-blue-600 hover:text-blue-700">
                sitemap.xml
              </a>{" "}
              — {sitemapCount !== null ? `${sitemapCount} URLs listed` : "live sitemap available"}{" "}
              · <a href="/robots.txt" className="font-semibold text-blue-600 hover:text-blue-700">robots.txt</a>{" "}
              points to it.
            </dd>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Search Console
            </dt>
            <dd className="mt-1 text-sm text-slate-700">
              Search Console verified — techaitools.blog is a verified Domain
              property and the sitemap has been submitted.
            </dd>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
              AdSense
            </dt>
            <dd className="mt-1 text-sm text-slate-700">
              Not yet applied — ads.txt still carries a placeholder publisher
              ID, and no application has been submitted.
            </dd>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Analytics &amp; cookies
            </dt>
            <dd className="mt-1 text-sm text-slate-700">
              No analytics and no tracking cookies — that is why this
              dashboard shows content numbers only, not traffic.
            </dd>
          </div>
        </dl>
        <h3 className="mt-6 text-sm font-bold uppercase tracking-wider text-slate-500">
          Trust pages
        </h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {TRUST_PAGES.map((page) => (
            <li key={page.href}>
              <a
                href={page.href}
                className="inline-block rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 hover:border-blue-600 hover:text-blue-600"
              >
                {page.label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Quick links */}
      <section className="mt-8 rounded-2xl bg-slate-900 p-6 text-white shadow-sm sm:p-8">
        <h2 className="text-xl font-extrabold tracking-tight">Keep exploring</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href="/blog"
            className="rounded-full bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-700"
          >
            All articles →
          </a>
          <a
            href="/author"
            className="rounded-full border border-slate-600 px-4 py-2 text-sm font-bold text-white hover:border-white"
          >
            About the author
          </a>
          <a
            href="/editorial-policy"
            className="rounded-full border border-slate-600 px-4 py-2 text-sm font-bold text-white hover:border-white"
          >
            Editorial policy
          </a>
          <a
            href="/"
            className="rounded-full border border-slate-600 px-4 py-2 text-sm font-bold text-white hover:border-white"
          >
            Back to home
          </a>
        </div>
      </section>
    </div>
  );
}
