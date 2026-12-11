import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/articles";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Tech & AI Tools Hub: who we are, what we write about, and how we research and explain AI tools and technology in plain English.",
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: `About | ${SITE_NAME}`,
    description:
      "About Tech & AI Tools Hub: who we are, what we write about, and how we research and explain AI tools and technology in plain English.",
    url: `${SITE_URL}/about`,
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">About Tech &amp; AI Tools Hub</h1>
      <p className="mt-3 text-sm text-slate-500">Last updated: 11 December 2026</p>
      <div className="article-body mt-6">
        <p>
          Tech &amp; AI Tools Hub is an independent blog about practical technology.
          We write clear, honest guides about AI tools, software, and everyday
          tech — for beginners and busy professionals, not just experts.
        </p>
        <h2>What we write about</h2>
        <ul>
          <li><strong>AI Tools:</strong> what the most useful AI assistants and apps can actually do, and how to use them well.</li>
          <li><strong>Tech Guides:</strong> simple explanations of technology, from artificial intelligence to online safety.</li>
          <li><strong>Software &amp; Apps:</strong> free and affordable tools for editing photos and videos, writing, and getting organised.</li>
          <li><strong>How-To:</strong> step-by-step tutorials you can follow in a few minutes.</li>
          <li><strong>Reviews:</strong> honest comparisons that focus on real use, not hype.</li>
          <li><strong>Tech News:</strong> what is changing in technology, and what it means for everyday work.</li>
        </ul>
        <h2>How we work</h2>
        <p>
          Every article is written to be genuinely useful. We explain things in
          plain English, show practical steps, and say clearly when a tool has
          limits. Where a tool offers a free plan, we say so. We do not publish
          copied content, and we update articles when tools and features change.
        </p>
        <h2>Editorial standards</h2>
        <p>
          Articles are written by the{" "}
          <a href="/author">Tech &amp; AI Tools Hub Editorial Team</a> and
          reviewed by a human editor before publication. AI tools may help
          with drafting, but nothing is published on AI output alone. Our
          full standards — how we choose topics, check facts, and correct
          mistakes — are set out in our{" "}
          <a href="/editorial-policy">Editorial Policy</a>.
        </p>
        <h2>What we do not do</h2>
        <p>
          This is a publishing site only. We do not sell products, accounts or
          services, and we do not offer financial advice. Any mention of a tool
          is editorial, not a recommendation to buy it.
        </p>
        <h2>Contact us</h2>
        <p>
          Questions, corrections or suggestions for a future guide? Please use
          our <a href="/contact">contact page</a>. We read every message.
        </p>
      </div>
    </div>
  );
}
