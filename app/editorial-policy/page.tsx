import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/articles";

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
  },
};

export default function EditorialPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">Editorial Policy</h1>
      <p className="mt-3 text-sm text-slate-500">Last updated: 11 December 2026</p>
      <div className="article-body mt-6">
        <p>
          Tech &amp; AI Tools Hub is an independent technology publication.
          This policy explains how we choose what to write about, how our
          articles are researched and checked, and how we handle mistakes.
        </p>
        <h2>What we publish</h2>
        <p>
          We publish practical guides, explainers, comparisons and news about
          AI tools, software and everyday technology — written for beginners
          and busy professionals, not just experts. We choose topics because
          readers ask about them or because a tool or feature has changed in a
          way that affects everyday use. We do not publish articles to promote
          a product, and no one pays us to write about a tool.
        </p>
        <h2>How articles are researched</h2>
        <p>
          Before writing, we read the tool&apos;s official documentation and
          website, check its current free and paid plans, and look for
          reliable independent sources where they exist. We link to official
          sources so readers can verify key facts for themselves. Where a
          feature or price is unclear or may have changed, we say so rather
          than guessing.
        </p>
        <h2>AI assistance and human review</h2>
        <p>
          AI tools may assist with drafting and organising an article, but
          every article is reviewed by a human editor before publication. The
          editor checks the facts against official sources, removes anything
          that cannot be verified, and makes sure the advice is practical and
          in plain English. Nothing is published on AI output alone.
        </p>
        <h2>What we never do</h2>
        <ul>
          <li>We never invent product tests, personal experiences, or results we did not observe.</li>
          <li>We never invent expert credentials, degrees, statistics, or research.</li>
          <li>We never publish copied or scraped content. Our articles are written originally for this site.</li>
          <li>We never present a sponsored mention as an independent opinion.</li>
        </ul>
        <h2>Reviews and comparisons</h2>
        <p>
          When we compare tools, we compare what they actually offer — their
          features, free plans, limits and pricing as stated by the provider
          — and we say clearly where a tool falls short. A comparison is our
          honest editorial judgement based on publicly available information;
          it is not a recommendation to buy anything, and readers should check
          the official website before paying for a tool.
        </p>
        <h2>Review methodology</h2>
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
        <h2>Affiliate relationships</h2>
        <p>
          This site currently has no affiliate relationships and earns no
          commission from links in our articles. If that changes, we will
          disclose it on this page and in any affected article, and a link
          will never change what we write about a tool.
        </p>
        <h2>Advertising</h2>
        <p>
          This site may display third-party advertising, including through
          Google AdSense. Advertisers do not influence our editorial content,
          and advertising is kept separate from our articles. See our{" "}
          <a href="/privacy-policy">Privacy Policy</a> for how advertising
          cookies work.
        </p>
        <h2>Corrections and updates</h2>
        <p>
          Tools change quickly, so articles can become out of date. When we
          learn that something in an article is wrong or has changed, we
          correct it and update the article&apos;s updated date. Significant
          corrections are noted in the article itself. If you spot a mistake,
          please tell us through our <a href="/contact">contact page</a> — we
          read every message and correct verified errors.
        </p>
        <h2>Corrections policy</h2>
        <p>
          If you spot an error in an article, please report it through our{" "}
          <a href="/contact">contact page</a>, saying which article it is,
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
        <h2>Independence</h2>
        <p>
          This is a publishing site only. We do not sell products, accounts or
          services, and we do not offer financial advice. Our editorial
          decisions are made by the editorial team alone. You can read more
          about the team on our <a href="/author">author page</a>.
        </p>
      </div>
    </div>
  );
}
