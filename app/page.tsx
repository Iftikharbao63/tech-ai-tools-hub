import Link from "next/link";
import { CATEGORIES, SITE_TAGLINE, formatDate, getAllArticles, type Article } from "@/lib/articles";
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
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-600">
          <span aria-hidden="true" className="h-px w-5 bg-blue-600" />
          {eyebrow}
        </p>
        <h2 className="mt-2 text-[1.75rem] font-extrabold leading-tight tracking-tight text-[#111827] sm:text-[2rem]">
          {title}
        </h2>
      </div>
      {href && linkLabel && (
        <Link href={href} className="group/link inline-flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-800 hover:underline hover:underline-offset-4">
          {linkLabel}
          <span aria-hidden="true" className="transition-transform group-hover/link:translate-x-0.5">→</span>
        </Link>
      )}
    </div>
  );
}

/** Large featured-story card for the Bento Editor's Picks layout. */
function FeaturedStory({ article }: { article: Article }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-[0_1px_2px_rgba(17,24,39,0.05),0_10px_28px_-14px_rgba(17,24,39,0.18)] transition duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_2px_4px_rgba(17,24,39,0.06),0_18px_40px_-16px_rgba(17,24,39,0.22)]">
      <Link href={`/blog/${article.slug}`} aria-label={article.title} className="block overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          width={1200}
          height={630}
          loading="eager"
          decoding="async"
          className="h-64 w-full object-cover transition duration-500 group-hover:scale-[1.02] sm:h-80"
        />
      </Link>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-center gap-2 text-xs font-bold">
          <Link
            href={`/blog?category=${encodeURIComponent(article.category)}`}
            className="rounded-full bg-blue-50 px-2.5 py-1 text-blue-700 hover:bg-blue-100"
          >
            {article.category}
          </Link>
          <span className="font-medium text-slate-500">{article.readingTime} min read</span>
        </div>
        <h3 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-[1.75rem]">
          <Link href={`/blog/${article.slug}`} className="group-hover:text-blue-700">
            {article.title}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-base leading-relaxed text-slate-600">{article.excerpt}</p>
        <p className="mt-4 text-xs font-medium text-slate-500">
          {formatDate(article.date)} ·{" "}
          <Link href="/author" className="hover:text-blue-600">
            {article.author}
          </Link>
        </p>
      </div>
    </article>
  );
}

/** One tile of the category Bento grid: topic, count, and its latest titles. */
function CategoryTile({
  title,
  blurb,
  href,
  articles,
  wide,
}: {
  title: string;
  blurb: string;
  href: string;
  articles: Article[];
  wide?: boolean;
}) {
  return (
    <section
      className={`flex flex-col rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-[0_1px_2px_rgba(17,24,39,0.04),0_4px_16px_-8px_rgba(17,24,39,0.08)] transition duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_2px_4px_rgba(17,24,39,0.05),0_12px_28px_-14px_rgba(17,24,39,0.18)] ${
        wide ? "sm:col-span-2" : ""
      }`}
      aria-label={title}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-extrabold tracking-tight text-[#111827]">{title}</h3>
          <p className="mt-1 text-sm text-slate-500">{blurb}</p>
        </div>
        <Link
          href={href}
          className="shrink-0 rounded-full bg-[#f1f5f9] px-3 py-1 text-xs font-bold text-[#111827] hover:bg-blue-50 hover:text-blue-700"
        >
          {articles.length} {articles.length === 1 ? "article" : "articles"} →
        </Link>
      </div>
      <ul className="mt-4 flex-1 space-y-3 border-t border-slate-100 pt-4">
        {articles.slice(0, 3).map((a) => (
          <li key={a.slug} className="flex items-baseline gap-2">
            <span className="h-1.5 w-1.5 shrink-0 translate-y-[-2px] rounded-full bg-blue-600" aria-hidden="true" />
            <Link href={`/blog/${a.slug}`} className="text-sm font-semibold leading-snug text-slate-800 hover:text-blue-700">
              {a.title}
            </Link>
          </li>
        ))}
      </ul>
      <Link href={href} className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-800 hover:underline hover:underline-offset-4">
        View all in {title}
        <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}

export default function HomePage() {
  const articles = getAllArticles();

  // Editor-selected featured articles, max 3.
  const featured = articles.filter((a) => a.featured).slice(0, 3);
  const featuredSlugs = new Set(featured.map((a) => a.slug));

  // Non-featured articles, in publication order.
  const nonFeatured = articles.filter((a) => !featuredSlugs.has(a.slug));

  // Latest = the first 8 non-featured articles. Trending is drawn from the
  // REMAINING non-featured articles, so Featured, Latest and Trending are
  // fully disjoint — no article appears twice across the three sections.
  const latest = nonFeatured.slice(0, 8);
  const latestSlugs = new Set(latest.map((a) => a.slug));
  const trending = nonFeatured
    .filter((a) => !latestSlugs.has(a.slug))
    .sort((a, b) => b.readingTime - a.readingTime || a.slug.localeCompare(b.slug))
    .slice(0, 4);

  const byCategory = (cats: string[]) =>
    articles.filter((a) => cats.includes(a.category));
  const inCategory = (cat: string) => articles.filter((a) => a.category === cat);

  return (
    <div>
      {/* Hero — milky white, editorial */}
      <section className="border-b border-[#e5e7eb] bg-[#fafbfd]">
        <div className="animate-fade-up mx-auto max-w-6xl px-4 py-16 sm:py-20">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-600">
            <span aria-hidden="true" className="h-px w-5 bg-blue-600" />
            Tech &amp; AI Tools Hub
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-black leading-[1.08] tracking-tight text-[#111827] sm:text-5xl">
            AI tools and tech, explained simply.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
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
              className="flex-1 rounded-xl border border-[#e5e7eb] bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 hover:shadow"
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
          <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-slate-400">
            {articles.length} in-depth articles <span aria-hidden="true" className="mx-1 text-slate-300">·</span> {CATEGORIES.length} topics
          </p>
        </div>
      </section>

      {/* Editor's Picks — Bento: 1 large featured story + 2 smaller cards */}
      {featured.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-14" aria-label="Featured articles">
          <SectionHeader eyebrow="Editor's picks" title="Featured stories" href="/blog" linkLabel="View all articles" />
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 lg:row-span-2">
              <FeaturedStory article={featured[0]} />
            </div>
            {featured.slice(1).map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
      )}

      {/* Latest + Trending — fully disjoint selections */}
      <section className="mx-auto max-w-6xl px-4 py-8" aria-label="Latest and trending articles">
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
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#111827]">Trending stories</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              The longer reads readers keep coming back to.
            </p>
            <ol className="mt-6 space-y-5 border-t border-[#e5e7eb]">
              {trending.map((a, i) => (
                <li key={a.slug} className="flex gap-4 border-b border-slate-100 pb-5 pt-5 first:pt-0">
                  <span className="text-3xl font-black leading-none tabular-nums text-blue-200" aria-hidden="true">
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

      {/* Category Bento — one tile per topic area */}
      <section className="mx-auto max-w-6xl px-4 py-14" aria-label="Browse by category">
        <SectionHeader eyebrow="Browse by topic" title="Explore every category" href="/blog" linkLabel="View all articles" />
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <CategoryTile
            title="AI Tools & Guides"
            blurb="Practical guides to the AI tools worth your time."
            href="/blog"
            articles={byCategory(["AI Tools", "Tech Guides"])}
            wide
          />
          <CategoryTile
            title="Technology Tutorials"
            blurb="Step-by-step how-to guides for everyday tech."
            href="/blog?category=How-To"
            articles={inCategory("How-To")}
          />
          <CategoryTile
            title="Software Reviews & Comparisons"
            blurb="Honest reviews and head-to-head comparisons."
            href="/blog?category=Reviews"
            articles={inCategory("Reviews")}
          />
          <CategoryTile
            title="Technology News"
            blurb="How AI and technology are changing work and life."
            href="/blog?category=Tech%20News"
            articles={inCategory("Tech News")}
          />
          <CategoryTile
            title="Software & Apps"
            blurb="The best free apps for work, study and creativity."
            href="/blog?category=Software%20%26%20Apps"
            articles={inCategory("Software & Apps")}
          />
        </div>
      </section>

      {/* Newsletter — deep navy */}
      <section className="mx-auto max-w-6xl px-4 pb-4">
        <div className="rounded-3xl border border-white/10 bg-[#111827] px-6 py-10 shadow-sm sm:px-10">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-400">
            <span aria-hidden="true" className="h-px w-5 bg-blue-500" />
            Newsletter
          </p>
          <h2 className="mt-2 text-[1.75rem] font-extrabold leading-tight tracking-tight text-white">Get one useful tech guide a week</h2>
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
