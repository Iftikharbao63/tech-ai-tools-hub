import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  SITE_NAME,
  SITE_URL,
  extractFaq,
  extractKeyTakeaways,
  extractToc,
  formatDate,
  getAllArticles,
  getArticleBySlug,
  resolveFeaturedImage,
  type Article,
} from "@/lib/articles";
import { ArticleCard } from "@/components/ArticleCard";
import { ArticleBody, ShareBar, TableOfContents } from "@/components/ArticleBody";
import { NewsletterForm } from "@/components/NewsletterForm";

export async function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }));
}

/** Absolute featured-image URL for metadata/JSON-LD, or null when no
    image file exists. Prefers the frontmatter `image` (.jpg) and falls
    back to the .svg for the slug. */
function featuredImageUrl(article: Article): string | null {
  const resolved = resolveFeaturedImage(article);
  return resolved ? `${SITE_URL}${resolved}` : null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article not found" };
  const url = `${SITE_URL}/blog/${article.slug}`;
  const image = featuredImageUrl(article);
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: article.title,
      description: article.description,
      publishedTime: article.date,
      modifiedTime: article.updated,
      authors: [article.author],
      tags: [article.category],
      ...(image ? { images: [{ url: image, alt: article.title }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const faq = extractFaq(article.content);
  const toc = extractToc(article.content);
  const takeaways = extractKeyTakeaways(article.content);
  const image = featuredImageUrl(article);
  const imagePath = resolveFeaturedImage(article);
  const url = `${SITE_URL}/blog/${article.slug}`;
  const all = getAllArticles();

  // Related: same category first, then the rest — never the article itself,
  // and never a duplicate.
  const sameCategory = all.filter(
    (a) => a.slug !== article.slug && a.category === article.category,
  );
  const others = all.filter(
    (a) => a.slug !== article.slug && a.category !== article.category,
  );
  const relatedList = [...sameCategory, ...others].slice(0, 3);

  // Previous / next in the newest-first list: previous = older, next = newer.
  const idx = all.findIndex((a) => a.slug === article.slug);
  const previous = idx >= 0 && idx < all.length - 1 ? all[idx + 1] : undefined;
  const next = idx > 0 ? all[idx - 1] : undefined;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    dateModified: article.updated,
    // Author is the site's editorial team byline (see /author). Typed as
    // Person per the site's author schema; no job title, degree, or other
    // credential is claimed anywhere.
    author: {
      "@type": "Person",
      name: article.author,
      url: `${SITE_URL}/author`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    articleSection: article.category,
    ...(image ? { image } : {}),
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      {
        "@type": "ListItem",
        position: 3,
        name: article.category,
        item: `${SITE_URL}/blog?category=${encodeURIComponent(article.category)}`,
      },
      { "@type": "ListItem", position: 4, name: article.title, item: url },
    ],
  };
  const faqJsonLd =
    faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }
      : null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <nav
        aria-label="Breadcrumb"
        className="inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-full bg-[#f1f5f9] px-3.5 py-1.5 text-[13px] font-medium text-slate-500"
      >
        <Link
          href="/"
          className="transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          Home
        </Link>
        <span aria-hidden="true" className="text-slate-300">›</span>
        <Link
          href="/blog"
          className="transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          Blog
        </Link>
        <span aria-hidden="true" className="text-slate-300">›</span>
        <Link
          href={`/blog?category=${encodeURIComponent(article.category)}`}
          className="transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          {article.category}
        </Link>
        <span aria-hidden="true" className="text-slate-300">›</span>
        <span aria-current="page" className="max-w-[16rem] truncate text-slate-700 sm:max-w-xs">
          {article.title}
        </span>
      </nav>

      <header className="mt-8">
        {/* Terminal-style kicker: our own tech-native eyebrow. */}
        <p className="flex flex-wrap items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
          <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-blue-600" />
          <Link
            href={`/blog?category=${encodeURIComponent(article.category)}`}
            className="transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            {article.category}
          </Link>
          <span aria-hidden="true" className="text-slate-300">/</span>
          <span>Tech &amp; AI Tools Hub</span>
        </p>
        <h1 className="mt-5 text-[2.75rem] font-black leading-[1.02] tracking-[-0.03em] text-[#111827] sm:text-[3.5rem]">
          {article.title}
        </h1>
        {/* The brief — the standfirst set as a deep-navy panel. */}
        <div className="mt-7 rounded-3xl bg-[#111827] p-6 sm:p-7">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-blue-400">
            The brief
          </p>
          <p className="mt-3 text-lg font-medium leading-relaxed text-white/95 sm:text-xl sm:leading-relaxed">
            {article.excerpt}
          </p>
        </div>
        {/* Spec-sheet byline: mono labels, hairline rules. */}
        <div className="mt-7 flex flex-wrap items-start gap-x-8 gap-y-4 border-y border-slate-200/80 py-5">
          <Link
            href="/author"
            className="flex items-center gap-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <img
              src="/logo-mark.svg"
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 rounded-full ring-1 ring-slate-200"
            />
            <span className="text-sm">
              <span className="block font-bold leading-snug text-[#111827] hover:text-blue-700">
                {article.author}
              </span>
              <span className="mt-0.5 block font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                Editorial Team
              </span>
            </span>
          </Link>
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
              Published
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-700">
              <time dateTime={article.date}>{formatDate(article.date)}</time>
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
              Updated
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-700">
              <time dateTime={article.updated}>{formatDate(article.updated)}</time>
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
              Read time
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-700">
              {article.readingTime} min
            </p>
          </div>
        </div>
      </header>

      {imagePath && (
        <figure className="mt-10">
          <img
            src={imagePath}
            alt={article.title}
            width={1200}
            height={630}
            loading="eager"
            decoding="async"
            className="aspect-[16/9] w-full rounded-[2rem] object-cover shadow-xl ring-1 ring-slate-200/80"
          />
          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 font-mono text-[11px] uppercase tracking-wider text-slate-400">
            <span>Fig. 01 — Original illustration for Tech &amp; AI Tools Hub</span>
            <span>{article.category}</span>
          </figcaption>
        </figure>
      )}

      {takeaways.length > 0 && (
        <aside
          aria-label="Key takeaways"
          className="mt-10 border-y-2 border-[#111827] py-7"
        >
          <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-blue-700">
            Key takeaways
          </p>
          <ol className="mt-6 space-y-5">
            {takeaways.map((t, i) => (
              <li key={t} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="font-mono text-sm font-bold text-blue-600"
                >
                  0{i + 1}
                </span>
                <p className="text-[15px] leading-relaxed text-slate-700">{t}</p>
              </li>
            ))}
          </ol>
        </aside>
      )}

      <TableOfContents items={toc} />

      <ArticleBody html={article.html} />

      <ShareBar url={url} title={article.title} />

      <section className="mt-12 rounded-3xl bg-[#111827] p-6 shadow-md sm:p-8">
        <h2 className="text-xl font-extrabold tracking-tight text-white">
          Enjoyed this guide?
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
          Get one practical AI and tech guide in your inbox every week.
        </p>
        <div className="mt-5">
          <NewsletterForm />
        </div>
      </section>

      {(previous || next) && (
        <nav aria-label="Previous and next articles" className="mt-14">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-slate-400">
            Continue reading
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {previous ? (
              <Link
                href={`/blog/${previous.slug}`}
                className="group rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:ring-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                  ← Previous
                </span>
                <span className="mt-2.5 block text-lg font-extrabold leading-snug tracking-tight text-[#111827] transition group-hover:text-blue-700">
                  {previous.title}
                </span>
                <span className="mt-2 block text-xs font-medium text-slate-500">
                  {previous.category} · {previous.readingTime} min read
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link
                href={`/blog/${next.slug}`}
                className="group rounded-3xl bg-white p-6 text-right shadow-sm ring-1 ring-slate-200/80 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:ring-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                  Next →
                </span>
                <span className="mt-2.5 block text-lg font-extrabold leading-snug tracking-tight text-[#111827] transition group-hover:text-blue-700">
                  {next.title}
                </span>
                <span className="mt-2 block text-xs font-medium text-slate-500">
                  {next.category} · {next.readingTime} min read
                </span>
              </Link>
            )}
          </div>
        </nav>
      )}

      {relatedList.length > 0 && (
        <section className="mt-16 border-t border-slate-200/80 pt-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-blue-700">
                Keep reading
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-[1.75rem]">
                Related articles
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-sm font-bold text-blue-700 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              View all articles →
            </Link>
          </div>
          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedList.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
