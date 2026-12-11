import Link from "next/link";
import { CATEGORIES, SITE_TAGLINE, formatDate, getAllArticles } from "@/lib/articles";
import { ArticleCard } from "@/components/ArticleCard";
import { NewsletterForm } from "@/components/NewsletterForm";

/** Small section header: eyebrow label + heading + optional "view all" link. */
function SectionHeader({
  eyebrow,
  title,
  href,
  linkLabel,
}: {
  eyebrow: string;
  title: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-blue-600">{eyebrow}</p>
        <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0a2540] sm:text-3xl">
          {title}
        </h2>
      </div>
      {href && linkLabel && (
        <Link href={href} className="text-sm font-bold text-blue-600 hover:text-blue-800 hover:underline">
          {linkLabel} →
        </Link>
      )}
    </div>
  );
}

export default function HomePage() {
  const articles = getAllArticles();

  // Editor-selected featured articles, max 3.
  const featured = articles.filter((a) => a.featured).slice(0, 3);
  const featuredSlugs = new Set(featured.map((a) => a.slug));

  // Latest = every article NOT in Featured, so no article appears twice
  // across Featured and Latest. This includes the 4th featured-flagged
  // article and "How to Use AI Tools to Write Better Emails" is in
  // Featured, so it is shown there; every article appears at least once.
  const latest = articles.filter((a) => !featuredSlugs.has(a.slug));

  // Trending: compact numbered list of the non-featured articles, longest
  // reads first. Same articles as in Latest, but in a different (list)
  // format — Featured and Latest themselves never overlap.
  const trending = articles
    .filter((a) => !a.featured)
    .sort((a, b) => b.readingTime - a.readingTime || a.slug.localeCompare(b.slug))
    .slice(0, 4);

  const categories = CATEGORIES.map((cat) => {
    const inCategory = articles.filter((a) => a.category === cat);
    return { name: cat, count: inCategory.length, top: inCategory[0] };
  });

  return (
    <div>
      {/* Hero — soft grey, no gradient */}
      <section className="border-b border-slate-100 bg-[#f8fafc]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
            Tech &amp; AI Tools Hub
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-black leading-tight tracking-tight text-[#0a2540] sm:text-5xl">
            AI tools and tech, explained simply.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
            {SITE_TAGLINE}
          </p>
          <form action="/blog" method="get" className="mt-8 flex max-w-xl flex-col gap-2 sm:flex-row">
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
            Popular:{" "}
            <Link href="/blog?q=AI+productivity+tools" className="font-semibold text-slate-600 underline decoration-slate-300 hover:text-blue-600">
              AI productivity tools
            </Link>
            {" · "}
            <Link href="/blog?q=ChatGPT+vs+Claude+vs+Gemini" className="font-semibold text-slate-600 underline decoration-slate-300 hover:text-blue-600">
              ChatGPT vs Claude vs Gemini
            </Link>
            {" · "}
            <Link href="/blog?q=online+safety" className="font-semibold text-slate-600 underline decoration-slate-300 hover:text-blue-600">
              online safety
            </Link>
          </p>
        </div>
      </section>

      {/* Featured — editor-selected, max 3 */}
      {featured.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-12" aria-label="Featured articles">
          <SectionHeader eyebrow="Editor's picks" title="Featured articles" href="/blog" linkLabel="View all articles" />
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
      )}

      {/* Latest + Trending */}
      <section className="mx-auto max-w-6xl px-4 py-6" aria-label="Latest and trending articles">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SectionHeader eyebrow="Fresh from the hub" title="Latest articles" href="/blog" linkLabel="View all articles" />
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {latest.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          </div>
          <aside aria-label="Trending articles" className="lg:pt-1">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600">Trending now</p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0a2540]">Trending</h2>
            <ol className="mt-6 space-y-5 border-t border-slate-200">
              {trending.map((a, i) => (
                <li key={a.slug} className="flex gap-4 border-b border-slate-100 pb-5 pt-5 first:pt-0">
                  <span className="text-3xl font-black leading-none text-blue-100" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-600">{a.category}</p>
                    <h3 className="mt-1 text-base font-bold leading-snug text-slate-900">
                      <Link href={`/blog/${a.slug}`} className="hover:text-blue-600">
                        {a.title}
                      </Link>
                    </h3>
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {formatDate(a.date)} · {a.readingTime} min read
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      {/* Category sections — one card per category with its latest article */}
      <section className="mx-auto max-w-6xl px-4 py-12" aria-label="Browse by category">
        <SectionHeader eyebrow="Browse by topic" title="Explore every category" href="/blog" linkLabel="View all articles" />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <Link
              key={c.name}
              href={`/blog?category=${encodeURIComponent(c.name)}`}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-blue-300 hover:shadow-md"
            >
              <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                {c.name}
              </span>
              <span className="mt-3 block text-base font-bold leading-snug text-slate-900 group-hover:text-blue-700">
                {c.top ? c.top.title : c.name}
              </span>
              <span className="mt-2 block text-xs font-medium text-slate-500">
                {c.count} {c.count === 1 ? "article" : "articles"} in {c.name} →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Newsletter — deep navy */}
      <section className="mx-auto max-w-6xl px-4 pb-4">
        <div className="rounded-2xl bg-[#0a2540] px-6 py-10 sm:px-10">
          <h2 className="text-2xl font-extrabold tracking-tight text-white">Get one useful tech guide a week</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
            Join readers who want practical AI and tech advice without the hype.
            No spam, unsubscribe anytime.
          </p>
          <div className="mt-5 max-w-xl [&_input]:bg-white [&_input]:border-slate-300 [&_p]:text-slate-300">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </div>
  );
}
