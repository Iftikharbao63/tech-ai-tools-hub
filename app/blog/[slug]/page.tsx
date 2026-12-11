import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  SITE_NAME,
  SITE_URL,
  extractFaq,
  extractToc,
  formatDate,
  getAllArticles,
  getArticleBySlug,
} from "@/lib/articles";
import { ArticleCard } from "@/components/ArticleCard";
import { ArticleBody, ShareBar, TableOfContents } from "@/components/ArticleBody";
import { NewsletterForm } from "@/components/NewsletterForm";

export async function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }));
}

function featuredImageUrl(slug: string): string | null {
  const file = path.join(process.cwd(), "public", "images", `${slug}.svg`);
  return fs.existsSync(file) ? `${SITE_URL}/images/${slug}.svg` : null;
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
  const image = featuredImageUrl(article.slug);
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
  const image = featuredImageUrl(article.slug);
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

      <header className="mt-6">
        <Link
          href={`/blog?category=${encodeURIComponent(article.category)}`}
          className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 transition hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          {article.category}
        </Link>
        <h1 className="mt-4 text-4xl font-black leading-[1.08] tracking-tight text-[#111827] sm:text-[2.75rem]">
          {article.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600 sm:text-xl sm:leading-relaxed">
          {article.excerpt}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 border-y border-slate-100 py-4">
          <Link
            href="/author"
            className="flex items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111827] text-sm font-extrabold text-white"
            >
              T
            </span>
            <span className="text-sm">
              <span className="block font-bold text-[#111827] hover:text-blue-700">
                {article.author}
              </span>
              <span className="block text-xs text-slate-500">Editorial Team</span>
            </span>
          </Link>
          <span aria-hidden="true" className="hidden h-8 w-px bg-slate-200 sm:block" />
          <p className="text-sm text-slate-500">
            Published{" "}
            <time dateTime={article.date} className="font-semibold text-slate-700">
              {formatDate(article.date)}
            </time>
            {" · "}Updated{" "}
            <time dateTime={article.updated} className="font-semibold text-slate-700">
              {formatDate(article.updated)}
            </time>
            {" · "}{article.readingTime} min read
          </p>
        </div>
      </header>

      {image && (
        <figure className="mt-8">
          <img
            src={`/images/${article.slug}.svg`}
            alt={article.title}
            className="w-full rounded-3xl shadow-md ring-1 ring-slate-200/80"
          />
        </figure>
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
        <nav
          aria-label="Previous and next articles"
          className="mt-10 grid gap-4 sm:grid-cols-2"
        >
          {previous ? (
            <Link
              href={`/blog/${previous.slug}`}
              className="group rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200/80 transition duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 transition group-hover:text-blue-600">
                ← Previous article
              </span>
              <span className="mt-2 block font-bold leading-snug text-[#111827] transition group-hover:text-blue-700">
                {previous.title}
              </span>
              <span className="mt-1.5 block text-xs font-medium text-slate-500">
                {previous.category} · {previous.readingTime} min read
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              href={`/blog/${next.slug}`}
              className="group rounded-3xl bg-white p-5 text-right shadow-sm ring-1 ring-slate-200/80 transition duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 transition group-hover:text-blue-600">
                Next article →
              </span>
              <span className="mt-2 block font-bold leading-snug text-[#111827] transition group-hover:text-blue-700">
                {next.title}
              </span>
              <span className="mt-1.5 block text-xs font-medium text-slate-500">
                {next.category} · {next.readingTime} min read
              </span>
            </Link>
          )}
        </nav>
      )}

      {relatedList.length > 0 && (
        <section className="mt-14">
          <p className="text-xs font-extrabold uppercase tracking-widest text-blue-700">
            Keep reading
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-[1.75rem]">
            Related articles
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedList.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
