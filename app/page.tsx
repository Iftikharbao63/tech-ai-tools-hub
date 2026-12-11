import Link from "next/link";
import { CATEGORIES, SITE_TAGLINE, getAllArticles } from "@/lib/articles";
import { ArticleCard } from "@/components/ArticleCard";
import { NewsletterForm } from "@/components/NewsletterForm";

export default function HomePage() {
  const articles = getAllArticles();
  const featured = articles.filter((a) => a.featured).slice(0, 3);
  const latest = articles.slice(0, 6);
  const counts = CATEGORIES.map((cat) => ({
    name: cat,
    count: articles.filter((a) => a.category === cat).length,
  }));

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-50 to-white">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center sm:py-20">
          <h1 className="mx-auto max-w-3xl text-4xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl">
            AI tools and tech, explained simply.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
            {SITE_TAGLINE}
          </p>
          <form action="/blog" method="get" className="mx-auto mt-8 flex max-w-xl flex-col gap-2 sm:flex-row">
            <label htmlFor="home-search" className="sr-only">
              Search articles
            </label>
            <input
              id="home-search"
              name="q"
              type="search"
              placeholder="Search guides, tools and reviews…"
              className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-bold text-white hover:bg-blue-700"
            >
              Search
            </button>
          </form>
          <p className="mt-4 text-sm text-slate-500">
            Popular: AI productivity tools · ChatGPT vs Claude vs Gemini · online safety
          </p>
        </div>
      </section>

      {/* Featured */}
      {featured.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-10">
          <div className="flex items-baseline justify-between">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">Featured articles</h2>
            <Link href="/blog" className="text-sm font-bold text-blue-600 hover:underline">
              View all articles →
            </Link>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
      )}

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-4 py-6">
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">Browse by category</h2>
        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {counts.map((c) => (
            <Link
              key={c.name}
              href={`/blog?category=${encodeURIComponent(c.name)}`}
              className="rounded-xl border border-slate-200 bg-white p-4 text-center shadow-sm hover:border-blue-300 hover:shadow-md"
            >
              <span className="block text-sm font-bold text-slate-900">{c.name}</span>
              <span className="mt-1 block text-xs text-slate-500">
                {c.count} {c.count === 1 ? "article" : "articles"}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">Latest articles</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-6xl px-4 pb-4">
        <div className="rounded-2xl bg-slate-900 px-6 py-10 sm:px-10">
          <h2 className="text-2xl font-extrabold text-white">Get one useful tech guide a week</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
            Join readers who want practical AI and tech advice without the hype.
            No spam, unsubscribe anytime.
          </p>
          <div className="mt-5 max-w-xl [&_input]:bg-white">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </div>
  );
}
