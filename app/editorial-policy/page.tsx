import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL, getAllArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Editorial Policy",
  description:
    "Editorial Policy for Tech & AI Tools Hub: how we choose topics, research and review articles, use AI assistance, and correct mistakes.",
  alternates: { canonical: `${SITE_URL}/editorial-policy` },
  openGraph: {
    title: `Editorial Policy | ${SITE_NAME}`,
    description:
      "Editorial Policy for Tech & AI Tools Hub: how we choose topics, research and review articles, use AI assistance, and correct mistakes.",
    url: `${SITE_URL}/editorial-policy`,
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
    title: `Editorial Policy | ${SITE_NAME}`,
    description: "Editorial Policy for Tech & AI Tools Hub: how we choose topics, research and review articles, use AI assistance, and correct mistakes.",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        alt: `${SITE_NAME} — Practical AI Tools, Tech Guides & Reviews`,
      },
    ],
  },
};

export default function EditorialPolicyPage() {
  const articleCount = getAllArticles().length;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/editorial-policy#webpage`,
        url: `${SITE_URL}/editorial-policy`,
        name: `Editorial Policy | ${SITE_NAME}`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-GB",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Editorial Policy", item: `${SITE_URL}/editorial-policy` },
        ],
      },
    ],
  };
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <p className="font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-700">Trust &amp; transparency</p>
      <h1 className="font-display mt-5 text-balance text-4xl font-black leading-[1.05] tracking-tight text-[#111827] sm:text-5xl">Editorial Policy</h1>
      <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-slate-600 ring-1 ring-slate-200/80 shadow-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
        Last updated: 23 December 2026
      </p>
      <nav aria-label="On this page" className="mt-6 rounded-2xl border border-[#E5E7EB] bg-white px-5 py-4 shadow-sm sm:px-6">
        <p className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-slate-600">On this page</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          <li><a href="#what-we-publish" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">What we publish</a></li>
          <li><a href="#how-articles-are-researched" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">How articles are researched</a></li>
          <li><a href="#ai-assistance-and-human-review" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">AI assistance and human review</a></li>
          <li><a href="#what-we-never-do" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">What we never do</a></li>
          <li><a href="#reviews-and-comparisons" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Reviews and comparisons</a></li>
          <li><a href="#review-methodology" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Review methodology</a></li>
          <li><a href="#affiliate-relationships" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Affiliate relationships</a></li>
          <li><a href="#advertising" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Advertising</a></li>
          <li><a href="#corrections-and-updates" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Corrections and updates</a></li>
          <li><a href="#corrections-policy" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Corrections policy</a></li>
          <li><a href="#lab-tools" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">The Lab tools</a></li>
          <li><a href="#independence" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Independence</a></li>
        </ul>
      </nav>
      <div className="article-body mt-6 rounded-2xl border border-[#E5E7EB] bg-white px-5 py-6 shadow-sm sm:px-8 sm:py-8">
        <p>
          Tech &amp; AI Tools Hub is an independent technology publication,
          founded and run by Iftikhar Ahmad. This policy explains how we
          choose what to write about, how our {articleCount} articles are
          researched and checked, and how we handle mistakes. It applies to
          every article and to the free tools in{" "}
          <Link href="/tools">The Lab</Link>.
        </p>
        <h2 id="what-we-publish" className="scroll-mt-24">What we publish</h2>
        <p>
          We publish practical guides, explainers, comparisons and news about
          AI tools, software and everyday technology — written for beginners
          and busy professionals, not just experts. We choose topics because
          readers ask about them or because a tool or feature has changed in a
          way that affects everyday use. We do not publish articles to promote
          a product, and no one pays us to write about a tool.
        </p>
        <h2 id="how-articles-are-researched" className="scroll-mt-24">How articles are researched</h2>
        <p>
          Before writing, we read the tool&apos;s official documentation and
          website, check its current free and paid plans, and look for
          reliable independent sources where they exist. We link to official
          sources so readers can verify key facts for themselves. Where a
          feature or price is unclear or may have changed, we say so rather
          than guessing.
        </p>
        <p>Our source standards, in order of preference:</p>
        <ol>
          <li><strong>Official documentation, pricing and help pages</strong> from the tool&apos;s provider — the primary source for features, limits and prices.</li>
          <li><strong>Official announcements</strong> for news and feature changes, checked on the provider&apos;s own site before we report them.</li>
          <li><strong>Reliable independent sources</strong> where they exist, used to cross-check rather than to copy.</li>
        </ol>
        <p>
          Every article ends with a Sources &amp; Further Reading section
          linking to the specific official pages behind its claims — not
          just homepages — so any reader can trace a fact back to where we
          found it. If a claim cannot be traced to a source we can link,
          it does not go in the article.
        </p>
        <h2 id="ai-assistance-and-human-review" className="scroll-mt-24">AI assistance and human review</h2>
        <p>
          AI tools may assist with drafting and organising an article, but
          every article is reviewed by a human editor before publication. The
          editor checks the facts against official sources, removes anything
          that cannot be verified, and makes sure the advice is practical and
          in plain English. Nothing is published on AI output alone.
        </p>
        <h2 id="what-we-never-do" className="scroll-mt-24">What we never do</h2>
        <div className="mb-4 rounded-xl border border-[#E5E7EB] bg-[#F1F5F9] px-4 py-4 sm:px-5">
          <ul>
            <li>We never invent product tests, personal experiences, or results we did not observe.</li>
            <li>We never invent expert credentials, degrees, statistics, or research.</li>
            <li>We never publish copied or scraped content. Our articles are written originally for this site.</li>
            <li>We never present a sponsored mention as an independent opinion.</li>
          </ul>
        </div>
        <h2 id="reviews-and-comparisons" className="scroll-mt-24">Reviews and comparisons</h2>
        <p>
          When we compare tools, we compare what they actually offer — their
          features, free plans, limits and pricing as stated by the provider
          — and we say clearly where a tool falls short. A comparison is our
          honest editorial judgement based on publicly available information;
          it is not a recommendation to buy anything, and readers should check
          the official website before paying for a tool.
        </p>
        <h2 id="review-methodology" className="scroll-mt-24">Review methodology</h2>
        <p>
          Our comparisons are based on publicly available information, not on
          laboratory testing. For each tool we review, we:
        </p>
        <ul>
          <li>Read the provider&apos;s official documentation and website, and check its current free and paid plans, limits and pricing.</li>
          <li>Compare the same features across tools — what each one offers, what it costs, and where it falls short — so readers can compare like with like.</li>
          <li>Look for reliable independent sources where they exist, and link to official sources so readers can verify key facts.</li>
          <li>Say clearly when a feature or price is unclear or may have changed, rather than guessing.</li>
        </ul>
        <p>
          We do not run lab tests, benchmark software, or claim hands-on
          testing we have not done. Where an article describes using a tool,
          it is based on the public information above, and we say so. A
          comparison is editorial judgement, not a recommendation to buy.
        </p>
        <h2 id="affiliate-relationships" className="scroll-mt-24">Affiliate relationships</h2>
        <p>
          This site currently has no affiliate relationships and earns no
          commission from links in our articles. If that changes, we will
          disclose it on this page and in any affected article, and a link
          will never change what we write about a tool.
        </p>
        <h2 id="advertising" className="scroll-mt-24">Advertising</h2>
        <p>
          This site may display third-party advertising, including through
          Google AdSense. Advertisers do not influence our editorial content,
          and advertising is kept separate from our articles. See our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link> for how advertising
          cookies work.
        </p>
        <h2 id="corrections-and-updates" className="scroll-mt-24">Corrections and updates</h2>
        <p>
          Tools change quickly, so articles can become out of date. When we
          learn that something in an article is wrong or has changed, we
          correct it and update the article&apos;s updated date. Significant
          corrections are noted in the article itself. If you spot a mistake,
          please tell us through our <Link href="/contact">contact page</Link> — we
          read every message and correct verified errors.
        </p>
        <h2 id="corrections-policy" className="scroll-mt-24">Corrections policy</h2>
        <p>
          If you spot an error in an article, please report it through our{" "}
          <Link href="/contact">contact page</Link>, saying which article it is,
          what is wrong, and where the correct information can be checked.
          We read every report.
        </p>
        <ul>
          <li>We check the report against the tool&apos;s official documentation or another reliable source before changing anything.</li>
          <li>If the report is correct, we fix the article and update its updated date.</li>
          <li>Significant corrections — a wrong price, a feature that no longer exists, or advice that no longer works — are noted in the article itself, with the date of the correction.</li>
          <li>Small fixes, such as typos or broken links, are corrected without a note.</li>
          <li>If a report turns out to be wrong, we leave the article unchanged and do not publish the report.</li>
        </ul>
        <p>
          We do not silently rewrite an article to change what it concluded.
          If a conclusion no longer holds because a tool has changed, we
          update the article and say what changed.
        </p>
        <h2 id="lab-tools" className="scroll-mt-24">The Lab tools</h2>
        <p>
          The same honesty rules apply to the free tools in{" "}
          <Link href="/tools">The Lab</Link>. Each tool runs entirely in your
          browser and sends nothing to us. Where a tool shows a number, it
          shows how the number was worked out — the formula, the checklist,
          or the vendor&apos;s own published price and the date it was
          checked. Estimates are labelled as estimates, and no tool invents
          a price, statistic or claim to look cleverer than it is.
        </p>
        <h2 id="independence" className="scroll-mt-24">Independence</h2>
        <p>
          This is a publishing site only. We do not sell products, accounts or
          services, and we do not offer financial advice. Our editorial
          decisions are made by the editorial team alone. You can read more
          about the team on our <Link href="/author">author page</Link>.
        </p>
      </div>
      <div className="mt-8 rounded-2xl border border-[#E5E7EB] bg-[#F1F5F9] px-5 py-5 sm:px-6">
        <p className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-slate-600">More from Tech &amp; AI Tools Hub</p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/author" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#111827] hover:text-[#2563EB]">About the author</Link>
          <Link href="/about" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#111827] hover:text-[#2563EB]">About the site</Link>
          <Link href="/contact" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#111827] hover:text-[#2563EB]">Contact us</Link>
        </div>
      </div>
    </div>
  );
}
