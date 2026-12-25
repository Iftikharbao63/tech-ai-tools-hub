import type { Metadata } from "next";
import Image from "next/image";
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

export const dynamicParams = false;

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
      section: article.category,
      tags: [article.category, ...article.tags],
      ...(image
        ? { images: [{ url: image, width: 1600, height: 900, alt: article.imageAlt || article.title }] }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      ...(image ? { images: [{ url: image, alt: article.imageAlt || article.title }] } : {}),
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

  // Related: topical relevance first — shared tags outweigh a shared
  // category, recency only breaks the balance — never the article
  // itself, and never a duplicate. At least one slot is reserved for
  // an older guide (outside the newest 10) when a topical older match
  // exists, so proven evergreen articles keep receiving internal links
  // instead of related slots always going to the newest posts.
  const articleTags = new Set(article.tags.map((t) => t.toLowerCase()));
  // Generic brand/topic tags appear on many guides; they signal less
  // topical closeness than a specific shared tag, so they score less.
  const STOP_TAGS = new Set(["chatgpt", "claude", "gemini", "free ai tools", "ai tools", "ai", "free tools"]);
  const latestSlugs = new Set(all.slice(0, 10).map((a) => a.slug));
  const scoredRelated = all
    .map((a, index) => {
      const sharedTags = a.tags.filter((t) =>
        articleTags.has(t.toLowerCase()),
      );
      const tagOverlap = sharedTags.length;
      const tagScore = sharedTags.reduce(
        (sum, t) => sum + (STOP_TAGS.has(t.toLowerCase()) ? 2 : 10),
        0,
      );
      const sameCategory = a.category === article.category;
      // Recency bonus: 2 for the newest article fading to 0 for the
      // oldest — enough to prefer fresh guides among equals, never
      // enough to beat a shared tag (10) or category (3).
      const recency =
        all.length > 1 ? 2 * (1 - index / (all.length - 1)) : 0;
      return {
        a,
        index,
        topical: tagOverlap > 0 || sameCategory,
        score: tagScore + (sameCategory ? 3 : 0) + recency,
      };
    })
    .filter(({ a, index }) => {
      if (a.slug === article.slug) return false;
      // Exclude chronological prev/next so related does not repeat them.
      const selfIdx = all.findIndex((x) => x.slug === article.slug);
      return index !== selfIdx - 1 && index !== selfIdx + 1;
    })
    .sort((x, y) => y.score - x.score || x.index - y.index);
  const relatedList = scoredRelated.slice(0, 3).map(({ a }) => a);
  if (
    relatedList.length === 3 &&
    relatedList.every((a) => latestSlugs.has(a.slug))
  ) {
    const olderTopical = scoredRelated.find(
      ({ a, topical }) =>
        topical &&
        !latestSlugs.has(a.slug) &&
        !relatedList.some((r) => r.slug === a.slug),
    );
    if (olderTopical) relatedList[2] = olderTopical.a;
  }

  // Previous / next in the newest-first list: previous = older, next = newer.
  const idx = all.findIndex((a) => a.slug === article.slug);
  const isUpdated = article.updated > article.date;
  const topRelated = relatedList[0];
  const topicTags = [...new Map(article.tags.map((t) => [t.toLowerCase(), t])).values()].slice(0, 6);
  const showLimitsTracker =
    article.category === "AI Tools" ||
    article.category === "Reviews" ||
    article.tags.some((t) => /free|ai tools|chatgpt|claude|gemini/i.test(t));
  const previous = idx >= 0 && idx < all.length - 1 ? all[idx + 1] : undefined;
  const next = idx > 0 ? all[idx - 1] : undefined;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    dateModified: article.updated,
    // Author is the site's editorial team byline (see /author), typed as
    // an Organization since the byline is a team, not a named individual;
    // no job title, degree, or other credential is claimed anywhere.
    author: {
      "@type": "Organization",
      name: article.author,
      url: `${SITE_URL}/author`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/apple-touch-icon.png`,
      },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    articleSection: article.category,
    keywords: article.tags.join(", "),
    inLanguage: "en-GB",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    ...(image
      ? {
          image: {
            "@type": "ImageObject",
            url: image,
            width: 1600,
            height: 900,
          },
        }
      : {}),
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: article.title, item: url },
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
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 print:max-w-none print:px-0 print:py-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
        />
      )}
      <nav
        aria-label="Breadcrumb"
        className="inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-full bg-white px-4 py-2 text-[13px] font-medium text-slate-500 shadow-sm ring-1 ring-slate-200/80 print:hidden"
      >
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          Home
        </Link>
        <span aria-hidden="true" className="text-slate-500">›</span>
        <Link
          href="/blog"
          className="inline-flex min-h-[44px] items-center transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          Blog
        </Link>
        <span aria-hidden="true" className="text-slate-500">›</span>
        <Link
          href={`/blog?category=${encodeURIComponent(article.category)}`}
          className="inline-flex min-h-[44px] items-center transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          {article.category}
        </Link>
        <span aria-hidden="true" className="text-slate-500">›</span>
        <span aria-current="page" className="max-w-[16rem] truncate text-slate-700 sm:max-w-xs">
          {article.title}
        </span>
      </nav>

      <header className="mt-10">
        {/* Terminal-style kicker: our own tech-native eyebrow. */}
        <p className="animate-fade-up flex flex-wrap items-center gap-2 font-mono text-[13px] font-bold uppercase tracking-[0.2em] text-slate-500">
          <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-blue-600" />
          <Link
            href={`/blog?category=${encodeURIComponent(article.category)}`}
            className="inline-flex min-h-[44px] items-center transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            {article.category}
          </Link>
          <span aria-hidden="true" className="text-slate-500">/</span>
          <span>Tech &amp; AI Tools Hub</span>
        </p>
        <h1 style={{ animationDelay: "60ms" }} className="font-display animate-fade-up mt-6 text-balance text-[2.75rem] font-black leading-[1.04] tracking-[-0.02em] text-[#111827] sm:text-[3.5rem]">
          {article.title}
        </h1>
        {/* The brief — the standfirst set as a deep-navy panel. */}
        <div style={{ animationDelay: "120ms" }} className="animate-fade-up relative mt-8 overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#111827] via-[#13233f] to-[#2a1e4f] p-6 shadow-[0_24px_50px_-24px_rgba(17,24,39,0.55)] ring-1 ring-white/10 sm:p-8 print:rounded-none print:bg-none print:p-0 print:shadow-none print:ring-0">
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-500 via-violet-400 to-transparent" />
          <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-blue-600/20 blur-3xl" />
          <p className="relative flex items-center gap-3 font-mono text-[13px] font-bold uppercase tracking-[0.24em] text-blue-300">
            The brief
            <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-blue-400/50 to-transparent" />
          </p>
          <p className="relative mt-4 text-lg font-medium leading-relaxed text-white/95 sm:text-xl sm:leading-[1.65] print:text-[#111827]">
            {article.excerpt}
          </p>
        </div>
        {/* Spec-sheet byline: mono labels, hairline rules. */}
        <div style={{ animationDelay: "180ms" }} className="animate-fade-up mt-8 flex flex-wrap items-center gap-x-9 gap-y-5 border-y border-slate-200/80 py-6">
          <Link
            href="/author"
            className="flex items-center gap-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <img
              src="/logo-mark.svg"
              alt=""
              width={40}
              height={40}
              className="h-11 w-11 rounded-full shadow-sm ring-2 ring-white"
            />
            <span className="text-sm">
              <span className="block font-bold leading-snug text-[#111827] hover:text-blue-700">
                {article.author}
              </span>
              <span className="mt-0.5 block font-mono text-[13px] font-bold uppercase tracking-[0.2em] text-slate-500">
                Editorial Team
              </span>
            </span>
          </Link>
          <div>
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.2em] text-slate-500">
              Published
            </p>
            <p className="mt-1.5 text-sm font-bold text-[#111827]">
              <time dateTime={article.date}>{formatDate(article.date)}</time>
            </p>
          </div>
          <div>
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.2em] text-slate-500">
              Updated
            </p>
            <p className="mt-1.5 text-sm font-bold text-[#111827]">
              <time dateTime={article.updated}>{formatDate(article.updated)}</time>
            </p>
          </div>
          <div>
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.2em] text-slate-500">
              Read time
            </p>
            <p className="mt-1.5 text-sm font-bold text-[#111827]">
              {article.readingTime} min
            </p>
          </div>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          Researched against official sources and reviewed by a human editor
          before publication.{" "}
          <Link
            href="/editorial-policy"
            className="inline-flex min-h-[44px] items-center rounded font-bold text-blue-700 underline decoration-blue-300 decoration-2 underline-offset-4 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            How we check our work
          </Link>{" "}
          · Spotted an error?{" "}
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center rounded font-bold text-blue-700 underline decoration-blue-300 decoration-2 underline-offset-4 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            Report a correction
          </Link>
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {isUpdated
            ? `First published ${formatDate(article.date)} and updated ${formatDate(article.updated)} — the updated date above is the last recorded revision, not a repost.`
            : `First published ${formatDate(article.date)}; no later update is recorded for this guide yet.`}{" "}
          By {article.author}, our editorial team — not a named individual
          expert.{" "}
          <Link href="/author" className="inline-flex min-h-[44px] items-center rounded font-bold text-blue-700 underline decoration-blue-300 decoration-2 underline-offset-4 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
            Who writes these guides
          </Link>
        </p>
        <nav aria-label="Save, share and follow" className="mt-4 flex flex-wrap items-center gap-2 print:hidden">
          <a href="#share-this-article" className="inline-flex min-h-[44px] items-center rounded-full bg-[#111827] px-4 py-2 text-sm font-bold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">
            Share this guide ↓
          </a>
          <Link href="/saved" className="inline-flex min-h-[44px] items-center rounded-full bg-white px-4 py-2 text-sm font-bold text-blue-700 ring-1 ring-slate-200 transition hover:ring-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">
            Your saved articles
          </Link>
          <a href="/feed.xml" className="inline-flex min-h-[44px] items-center rounded-full bg-white px-4 py-2 text-sm font-bold text-blue-700 ring-1 ring-slate-200 transition hover:ring-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">
            Follow new guides by RSS
          </a>
          <span className="text-sm text-slate-600">
            Short on time? Use <strong className="text-[#111827]">Save for later</strong> in the reading toolbar above the article — saved guides stay in this browser only.
          </span>
        </nav>
      </header>

      {imagePath && (
        <figure style={{ animationDelay: "220ms" }} className="animate-fade-in mt-12">
          <Image
            src={imagePath}
            alt={article.imageAlt || `Original illustration for “${article.title}”`}
            width={1200}
            height={675}
            sizes="(max-width: 896px) 100vw, 896px"
            quality={75}
            priority
            fetchPriority="high"
            unoptimized={imagePath.endsWith(".svg")}
            className="aspect-[16/9] w-full rounded-[2rem] object-cover shadow-[0_28px_60px_-28px_rgba(17,24,39,0.5)] ring-1 ring-slate-900/10"
          />
          <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3.5 font-mono text-[13px] font-semibold uppercase tracking-wider text-slate-500">
            <span>Fig. 01 — Original illustration for Tech &amp; AI Tools Hub</span>
            <span>{article.category}</span>
          </figcaption>
        </figure>
      )}

      {takeaways.length > 0 && (
        <aside
          aria-label="Key takeaways"
          className="animate-fade-up mt-12 border-y-2 border-[#111827] py-8"
        >
          <p className="flex items-center gap-3 font-mono text-[13px] font-bold uppercase tracking-[0.24em] text-blue-700">
            Key takeaways
            <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-blue-600/40 to-transparent" />
          </p>
          <ol className="mt-7 space-y-6">
            {takeaways.map((t, i) => (
              <li key={t} className="flex items-start gap-4 sm:gap-5">
                <span
                  aria-hidden="true"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-blue-50 to-violet-50 font-mono text-[13px] font-bold text-blue-700 ring-1 ring-blue-100"
                >
                  0{i + 1}
                </span>
                <p className="pt-1.5 text-[15px] leading-[1.75] text-slate-700">{t}</p>
              </li>
            ))}
          </ol>
        </aside>
      )}

      <TableOfContents items={toc} />

      <ArticleBody
        html={article.html}
        slug={article.slug}
        title={article.title}
        readingTime={article.readingTime}
        context={`${article.category} ${article.tags.join(" ")} ${article.excerpt}`}
      />

      <div id="share-this-article" className="scroll-mt-24">
        <ShareBar url={url} title={article.title} />
      </div>

      <section aria-labelledby="next-step-heading" className="mt-12 print:hidden">
        <p className="flex items-center gap-3 font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-700">
          Your next step
          <span aria-hidden="true" className="h-px flex-1 bg-slate-200" />
        </p>
        <h2 id="next-step-heading" className="font-display mt-2.5 text-3xl font-black tracking-tight text-[#111827]">
          Where to go from here
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="flex flex-col rounded-[1.5rem] bg-white p-5 shadow-sm ring-1 ring-slate-200/80">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-blue-700">1 · Read deeper</p>
            {topRelated ? (
              <>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  The closest match to this guide in {topRelated.category} ({topRelated.readingTime} min read):
                </p>
                <Link href={`/blog/${topRelated.slug}`} className="mt-3 inline-flex min-h-[44px] items-center font-bold leading-snug text-blue-700 underline decoration-blue-300 decoration-2 underline-offset-4 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
                  {topRelated.title} →
                </Link>
              </>
            ) : (
              <Link href={`/blog?category=${encodeURIComponent(article.category)}`} className="mt-3 inline-flex min-h-[44px] items-center font-bold text-blue-700 underline decoration-blue-300 decoration-2 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
                More {article.category} guides →
              </Link>
            )}
          </div>
          <div className="flex flex-col rounded-[1.5rem] bg-white p-5 shadow-sm ring-1 ring-slate-200/80">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-blue-700">2 · Try it yourself</p>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
              {showLimitsTracker
                ? "Before paying for a plan, check what the free tier includes and where its limits bite."
                : "Put the idea into practice with a free, browser-only experiment — no sign-up, nothing uploaded."}
            </p>
            <Link href={showLimitsTracker ? "/free-ai-tools-limits-tracker" : "/tools"} className="mt-3 inline-flex min-h-[44px] items-center font-bold leading-snug text-blue-700 underline decoration-blue-300 decoration-2 underline-offset-4 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
              {showLimitsTracker ? "Free AI tools limits tracker →" : "Open The Lab →"}
            </Link>
            {showLimitsTracker && (
              <Link href="/tools" className="inline-flex min-h-[44px] items-center text-sm font-bold text-slate-700 underline decoration-slate-300 decoration-2 underline-offset-4 transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
                Or browse all Lab tools
              </Link>
            )}
          </div>
          <div className="flex flex-col rounded-[1.5rem] bg-white p-5 shadow-sm ring-1 ring-slate-200/80">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-blue-700">3 · Keep this guide</p>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
              Save it for later from the reading toolbar, share it above, or follow new guides by RSS — no account and no email address needed.
            </p>
            <div className="mt-2 flex flex-wrap gap-x-4">
              <Link href="/saved" className="inline-flex min-h-[44px] items-center font-bold text-blue-700 underline decoration-blue-300 decoration-2 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
                Saved articles
              </Link>
              <a href="/feed.xml" className="inline-flex min-h-[44px] items-center font-bold text-blue-700 underline decoration-blue-300 decoration-2 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
                RSS feed
              </a>
            </div>
          </div>
        </div>
        {topicTags.length > 0 && (
          <nav aria-label="Explore this topic" className="mt-6 flex flex-wrap items-center gap-2">
            <span className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-slate-600">Explore this topic:</span>
            <Link href={`/blog?category=${encodeURIComponent(article.category)}`} className="inline-flex min-h-[44px] items-center rounded-full bg-[#111827] px-4 py-2 text-[13px] font-bold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">
              {article.category}
            </Link>
            {topicTags.map((tag) => (
              <Link key={tag} href={`/blog?q=${encodeURIComponent(tag)}`} className="inline-flex min-h-[44px] items-center rounded-full bg-white px-4 py-2 text-[13px] font-bold text-slate-700 ring-1 ring-slate-200 transition hover:text-blue-700 hover:ring-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">
                {tag}
              </Link>
            ))}
          </nav>
        )}
      </section>

      <section className="relative mt-14 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#111827] via-[#13233f] to-[#2a1e4f] p-6 shadow-[0_24px_50px_-24px_rgba(17,24,39,0.55)] ring-1 ring-white/10 sm:p-9 print:hidden">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-500 via-violet-400 to-transparent" />
        <h2 className="font-display relative text-2xl font-black tracking-tight text-white">
          Get the next guide by RSS
        </h2>
        <p className="relative mt-2.5 max-w-xl text-sm leading-relaxed text-slate-300">
          Our newsletter has not launched yet, so we are not asking for your
          email address. RSS is the working way to follow new guides today —
          free, no account, and you can stop any time in your reader.
        </p>
        <div className="relative mt-6">
          <NewsletterForm />
        </div>
      </section>

      {(previous || next) && (
        <nav aria-label="Previous and next articles" className="mt-16 print:hidden">
          <p className="flex items-center gap-3 font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-slate-500">
            Continue reading
            <span aria-hidden="true" className="h-px flex-1 bg-slate-200" />
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 sm:gap-5">
            {previous ? (
              <Link
                href={`/blog/${previous.slug}`}
                className="group relative overflow-hidden rounded-[1.75rem] bg-white p-6 shadow-sm ring-1 ring-slate-200/80 transition duration-300 ease-out hover:-translate-x-1 hover:shadow-[0_20px_40px_-20px_rgba(37,99,235,0.4)] active:scale-[0.99] motion-reduce:transform-none hover:ring-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 sm:p-7"
              >
                <span className="font-mono text-[13px] font-bold uppercase tracking-[0.2em] text-blue-700">
                  ← Previous
                </span>
                <span className="font-display mt-3 block text-xl font-black leading-snug tracking-tight text-[#111827] transition group-hover:text-blue-700">
                  {previous.title}
                </span>
                <span className="mt-2 block text-[13px] font-medium text-slate-500">
                  {previous.category} · {previous.readingTime} min read
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link
                href={`/blog/${next.slug}`}
                className="group relative overflow-hidden rounded-[1.75rem] bg-white p-6 text-right shadow-sm ring-1 ring-slate-200/80 transition duration-300 ease-out hover:translate-x-1 hover:shadow-[0_20px_40px_-20px_rgba(37,99,235,0.4)] active:scale-[0.99] motion-reduce:transform-none hover:ring-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 sm:p-7"
              >
                <span className="font-mono text-[13px] font-bold uppercase tracking-[0.2em] text-blue-700">
                  Next →
                </span>
                <span className="font-display mt-3 block text-xl font-black leading-snug tracking-tight text-[#111827] transition group-hover:text-blue-700">
                  {next.title}
                </span>
                <span className="mt-2 block text-[13px] font-medium text-slate-500">
                  {next.category} · {next.readingTime} min read
                </span>
              </Link>
            )}
          </div>
        </nav>
      )}

      {relatedList.length > 0 && (
        <section className="animate-fade-up mt-20 border-t border-slate-200/80 pt-12 print:hidden">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="flex items-center gap-2.5 font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-700">
                <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-blue-600" />
                Keep reading
              </p>
              <h2 className="font-display mt-2.5 text-3xl font-black tracking-tight text-[#111827]">
                Related articles
              </h2>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-slate-600">
                Chosen for shared topics with this guide first, then category
                and recency — including an older evergreen guide where one fits.
              </p>
            </div>
            <Link
              href="/blog"
              className="inline-flex min-h-[44px] items-center rounded-full bg-white px-5 py-2.5 text-sm font-bold text-blue-700 shadow-sm ring-1 ring-slate-200/80 transition duration-200 hover:-translate-y-px active:scale-95 motion-reduce:transform-none hover:shadow hover:ring-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              View all articles →
            </Link>
            <Link
              href={`/blog?category=${encodeURIComponent(article.category)}`}
              className="inline-flex min-h-[44px] items-center rounded-full bg-white px-5 py-2.5 text-sm font-bold text-blue-700 shadow-sm ring-1 ring-slate-200/80 transition hover:ring-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              More {article.category} →
            </Link>
          </div>
          <div className="mt-8 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedList.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
