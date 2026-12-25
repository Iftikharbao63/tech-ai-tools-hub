import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, SITE_NAME, SITE_URL, formatDate, getAllArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "About the Author",
  description:
    "About the Tech & AI Tools Hub Editorial Team: who writes our AI and technology guides, what we cover, and the editorial standards we follow.",
  alternates: { canonical: `${SITE_URL}/author` },
  openGraph: {
    title: `About the Author | ${SITE_NAME}`,
    description:
      "About the Tech & AI Tools Hub Editorial Team: who writes our AI and technology guides, what we cover, and the editorial standards we follow.",
    url: `${SITE_URL}/author`,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — Practical AI Tools, Tech Guides & Reviews`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `About the Author | ${SITE_NAME}`,
    description: "About the Tech & AI Tools Hub Editorial Team: who writes our AI and technology guides, what we cover, and the editorial standards we follow.",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        alt: `${SITE_NAME} — Practical AI Tools, Tech Guides & Reviews`,
      },
    ],
  },
};

export default function AuthorPage() {
  const articles = getAllArticles();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/author#webpage`,
        url: `${SITE_URL}/author`,
        name: `About the Author | ${SITE_NAME}`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/author#person` },
        inLanguage: "en-GB",
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/author#person`,
        name: "Iftikhar Ahmad",
        url: `${SITE_URL}/author`,
        description:
          "Founder of Tech & AI Tools Hub, an independent publication of practical AI and technology guides reviewed by a human editor before publication.",
        worksFor: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "About the Author", item: `${SITE_URL}/author` },
        ],
      },
    ],
  };
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="flex items-center gap-4">
        <img src="/logo-mark.svg" alt="Tech & AI Tools Hub" width="120" height="120" className="h-16 w-16" />
        <div>
          <p className="font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-700">Editorial team</p>
          <h1 className="font-display mt-2 text-balance text-4xl font-black leading-[1.05] tracking-tight text-[#111827] sm:text-5xl">About the Author</h1>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <p className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-slate-600 ring-1 ring-slate-200/80 shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
          Last updated: 23 December 2026
        </p>
        <p className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-slate-600 ring-1 ring-slate-200/80 shadow-sm">
          {articles.length} articles · {CATEGORIES.length} categories
        </p>
      </div>
      <nav aria-label="On this page" className="mt-6 rounded-2xl border border-[#E5E7EB] bg-white px-5 py-4 shadow-sm sm:px-6">
        <p className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-slate-600">On this page</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          <li><a href="#what-we-cover" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">What we cover</a></li>
          <li><a href="#how-we-work" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">How we work</a></li>
          <li><a href="#editorial-standards" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Editorial standards</a></li>
          <li><a href="#contact-the-team" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Contact the team</a></li>
        </ul>
      </nav>
      <div className="article-body mt-6 rounded-2xl border border-[#E5E7EB] bg-white px-5 py-6 shadow-sm sm:px-8 sm:py-8">
        <p>
          Articles on Tech &amp; AI Tools Hub are written by the{" "}
          <strong>Tech &amp; AI Tools Hub Editorial Team</strong> — a small
          team that writes about practical technology for everyday readers.
          The site was founded and is run by <strong>Iftikhar Ahmad</strong>,
          who is responsible for what it publishes. We write under the team
          name because the work is collaborative: articles are researched,
          drafted and reviewed by the team together, rather than by a single
          named writer, and every article is reviewed by a human editor
          before it is published.
        </p>
        <h2 id="what-we-cover" className="scroll-mt-24">What we cover</h2>
        <p>
          We cover six areas — AI Tools, Tech Guides, Software &amp; Apps,
          How-To, Reviews and Tech News. What each category includes is
          described on our{" "}
          <Link href="/about#what-we-write-about">About page</Link>.
        </p>
        <h2 id="how-we-work" className="scroll-mt-24">How we work</h2>
        <p>
          We write in plain English, show practical steps, and say clearly
          when a tool has limits. Research starts from official sources —
          the tool&apos;s own documentation, pricing and help pages — and
          articles link to those sources so readers can verify claims.
          AI tools may help with drafting, but every article is reviewed by
          a human editor before it is published, and we update articles
          when tools and features change.
        </p>
        <p>
          The team also builds <Link href="/tools">The Lab</Link>, our set of
          10 free browser-based tools (password strength checker, word
          counter, QR code generator and more). They run entirely on your
          device, and guides link to them where they genuinely help.
        </p>
        <p>
          We do not claim qualifications, degrees or professional titles we
          do not hold, and we do not present ourselves as experts in fields
          outside technology. Our articles are general information, not
          professional advice.
        </p>
        <p>
          If you are new here, the fastest way to judge the team&apos;s work
          is to read one guide from each topic we return to most:{" "}
          <Link href="/blog/how-to-use-notion-ai-productivity-2026">Notion</Link>,{" "}
          <Link href="/blog/best-free-browser-extensions-privacy-productivity">browser extensions</Link>,{" "}
          <Link href="/blog/machine-learning-vs-ai-vs-deep-learning-explained">AI explainers</Link> and{" "}
          <Link href="/blog/how-to-set-up-two-factor-authentication-2026">online security</Link>.
          Each one links to the official sources behind its claims, so you
          can check them yourself.
        </p>
        <h2 id="editorial-standards" className="scroll-mt-24">Editorial standards</h2>
        <p>
          Our full standards — how we choose topics, research articles,
          handle corrections, and stay independent from advertisers — are set
          out in our <Link href="/editorial-policy">Editorial Policy</Link>. In
          short: we write original content, we do not invent tests, results
          or credentials, and no advertiser influences what we write.
        </p>
        <h2 id="contact-the-team" className="scroll-mt-24">Contact the team</h2>
        <p>
          Questions, corrections or suggestions for a future guide? Please
          use our <Link href="/contact">contact page</Link>. We read every message.
          You can also learn more about the site on our{" "}
          <Link href="/about">About page</Link>.
        </p>
      </div>
      <section aria-label="Articles by the Editorial Team" className="mt-10">
        <h2 className="font-display text-3xl font-black tracking-tight text-[#111827]">Articles by the Editorial Team</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Every article on this site is written by the Editorial Team. The
          full archive is listed below, grouped by category — {articles.length}{" "}
          articles in total.
        </p>
        {CATEGORIES.map((category) => {
          const inCategory = articles.filter((a) => a.category === category);
          if (inCategory.length === 0) return null;
          return (
            <div key={category} className="mt-6">
              <h3 className="flex items-center gap-2 text-base font-bold text-[#111827]">
                {category}
                <span className="rounded-full bg-[#F1F5F9] px-2.5 py-0.5 text-[13px] font-bold text-slate-600 ring-1 ring-[#E5E7EB]">
                  {inCategory.length} {inCategory.length === 1 ? "article" : "articles"}
                </span>
              </h3>
              <ul className="mt-3 divide-y divide-slate-100 overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-sm">
                {inCategory.map((article) => (
                  <li key={article.slug}>
                    <Link href={`/blog/${article.slug}`} className="block px-4 py-3 transition-colors hover:bg-[#FAFBFD]">
                      <span className="block text-sm font-semibold text-[#111827] hover:text-[#2563EB]">{article.title}</span>
                      <span className="mt-0.5 block text-[13px] text-slate-600">{formatDate(article.date)} · {article.readingTime} min read</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </section>
      <div className="mt-8 rounded-2xl border border-[#E5E7EB] bg-[#F1F5F9] px-5 py-5 sm:px-6">
        <p className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-slate-600">More from Tech &amp; AI Tools Hub</p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/about" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#111827] hover:text-[#2563EB]">About the site</Link>
          <Link href="/editorial-policy" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#111827] hover:text-[#2563EB]">Editorial Policy</Link>
          <Link href="/contact" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#111827] hover:text-[#2563EB]">Contact us</Link>
        </div>
      </div>
    </div>
  );
}