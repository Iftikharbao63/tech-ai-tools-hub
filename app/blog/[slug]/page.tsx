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
import { ArticleBody, ShareBar } from "@/components/ArticleBody";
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
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/" className="hover:text-blue-600">
          Home
        </Link>
        {" / "}
        <Link href="/blog" className="hover:text-blue-600">
          Blog
        </Link>
        {" / "}
        <Link
          href={`/blog?category=${encodeURIComponent(article.category)}`}
          className="hover:text-blue-600"
        >
          {article.category}
        </Link>
        {" / "}
        <span aria-current="page" className="text-slate-700">
          {article.title}
        </span>
      </nav>

      <header className="mt-4">
        <Link
          href={`/blog?category=${encodeURIComponent(article.category)}`}
          className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 hover:bg-blue-100"
        >
          {article.category}
        </Link>
        <h1 className="mt-4 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl">
          {article.title}
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-slate-600">{article.excerpt}</p>
        <p className="mt-4 text-sm font-medium text-slate-500">
          By{" "}
          <Link href="/author" className="font-bold text-slate-700 hover:text-blue-600">
            {article.author}
          </Link>
          {" · "}Published {formatDate(article.date)}
          {" · "}Last updated {formatDate(article.updated)}
          {" · "}{article.readingTime} min read
        </p>
      </header>

      {image && (
        <figure className="mt-8">
          <img
            src={`/images/${article.slug}.svg`}
            alt={article.title}
            className="w-full rounded-2xl border border-slate-200"
          />
        </figure>
      )}

      {toc.length > 0 && (
        <nav
          aria-label="Table of contents"
          className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5"
        >
          <p className="text-sm font-extrabold tracking-wide text-slate-900">
            In this article
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {toc.map((item) => (
              <li key={item.id} className={item.level === 3 ? "pl-5" : ""}>
                <a href={`#${item.id}`} className="text-blue-700 hover:underline">
                  {item.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <ArticleBody html={article.html} />

      <ShareBar url={url} title={article.title} />

      <section className="mt-10 rounded-2xl bg-slate-50 p-6">
        <h2 className="text-xl font-extrabold text-slate-900">Enjoyed this guide?</h2>
        <p className="mt-2 text-sm text-slate-600">
          Get one practical AI and tech guide in your inbox every week.
        </p>
        <div className="mt-4">
          <NewsletterForm />
        </div>
      </section>

      {(previous || next) && (
        <nav aria-label="Previous and next articles" className="mt-10 grid gap-4 sm:grid-cols-2">
          {previous ? (
            <Link
              href={`/blog/${previous.slug}`}
              className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-600 hover:shadow-sm"
            >
              <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
                ← Previous article
              </span>
              <span className="mt-2 block font-bold leading-snug text-slate-900">
                {previous.title}
              </span>
              <span className="mt-1 block text-xs font-medium text-slate-500">
                {previous.category} · {previous.readingTime} min read
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              href={`/blog/${next.slug}`}
              className="rounded-2xl border border-slate-200 bg-white p-5 text-right transition hover:border-blue-600 hover:shadow-sm"
            >
              <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Next article →
              </span>
              <span className="mt-2 block font-bold leading-snug text-slate-900">
                {next.title}
              </span>
              <span className="mt-1 block text-xs font-medium text-slate-500">
                {next.category} · {next.readingTime} min read
              </span>
            </Link>
          )}
        </nav>
      )}

      {relatedList.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Related articles
          </h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            {relatedList.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
