import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for Tech & AI Tools Hub: the rules for using this blog, its content and its contact form.",
  alternates: { canonical: `${SITE_URL}/terms` },
  openGraph: {
    title: `Terms of Service | ${SITE_NAME}`,
    description:
      "Terms of Service for Tech & AI Tools Hub: the rules for using this blog, its content and its contact form.",
    url: `${SITE_URL}/terms`,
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
    title: `Terms of Service | ${SITE_NAME}`,
    description: "Terms of Service for Tech & AI Tools Hub: the rules for using this blog, its content and its contact form.",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        alt: `${SITE_NAME} — Practical AI Tools, Tech Guides & Reviews`,
      },
    ],
  },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-700">Legal · Terms</p>
      <h1 className="font-display mt-5 text-balance text-4xl font-black leading-[1.05] tracking-tight text-[#111827] sm:text-5xl">Terms of Service</h1>
      <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-slate-600 ring-1 ring-slate-200/80 shadow-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
        Last updated: 11 December 2026
      </p>
      <nav aria-label="On this page" className="mt-6 rounded-2xl border border-[#E5E7EB] bg-white px-5 py-4 shadow-sm sm:px-6">
        <p className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-slate-600">On this page</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          <li><a href="#use-of-the-site" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Use of the site</a></li>
          <li><a href="#content" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Content</a></li>
          <li><a href="#advertising" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Advertising</a></li>
          <li><a href="#newsletter" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Newsletter</a></li>
          <li><a href="#links-to-other-websites" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Links to other websites</a></li>
          <li><a href="#changes" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Changes</a></li>
          <li><a href="#contact" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Contact</a></li>
        </ul>
      </nav>
      <div className="article-body mt-6 rounded-2xl border border-[#E5E7EB] bg-white px-5 py-6 shadow-sm sm:px-8 sm:py-8">
        <p>
          These Terms of Service govern your use of Tech &amp; AI Tools Hub.
          By using this website, you accept these terms. If you do not agree
          with them, please do not use the site.
        </p>
        <h2 id="use-of-the-site" className="scroll-mt-24">Use of the site</h2>
        <p>
          You may read and share our articles for personal, non-commercial use.
          You agree not to use the site for any unlawful purpose, to attempt to
          disrupt it, or to copy large parts of it and republish them as your own.
        </p>
        <h2 id="content" className="scroll-mt-24">Content</h2>
        <p>
          All articles and other content on this site are the property of Tech
          &amp; AI Tools Hub unless stated otherwise. You may quote short
          extracts with a clear link back to the original article. You may not
          reproduce full articles without our written permission.
        </p>
        <p>
          We aim to keep our content accurate and up to date, but tools, prices
          and features change frequently. We do not guarantee that every detail
          is correct at the moment you read it, and we are not liable for
          decisions you make based on it. Please see our Disclaimer for more detail.
        </p>
        <h2 id="advertising" className="scroll-mt-24">Advertising</h2>
        <p>
          This site may display third-party advertising, including through
          Google AdSense. Advertisements are provided by third parties, and we
          are not responsible for their content or for any products or services
          they promote.
        </p>
        <h2 id="newsletter" className="scroll-mt-24">Newsletter</h2>
        <p>
          Our newsletter is not yet available. We do not currently collect
          email addresses for a newsletter, and no subscription is offered on
          this site. When a newsletter launches, these terms will be updated.
        </p>
        <h2 id="links-to-other-websites" className="scroll-mt-24">Links to other websites</h2>
        <p>
          Our articles link to third-party websites for reference. We do not
          control those websites and are not responsible for their content,
          availability or privacy practices.
        </p>
        <h2 id="changes" className="scroll-mt-24">Changes</h2>
        <p>
          We may update these terms at any time. The “last updated” date at the
          top of this page will change when we do, and continued use of the site
          after a change means you accept the new terms.
        </p>
        <h2 id="contact" className="scroll-mt-24">Contact</h2>
        <p>
          If you have questions about these terms, please contact us through our{" "}
          <Link href="/contact">contact page</Link>.
        </p>
      </div>
      <div className="mt-8 rounded-2xl border border-[#E5E7EB] bg-[#F1F5F9] px-5 py-5 sm:px-6">
        <p className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-slate-600">More from Tech &amp; AI Tools Hub</p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/privacy-policy" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#111827] hover:text-[#2563EB]">Privacy Policy</Link>
          <Link href="/disclaimer" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#111827] hover:text-[#2563EB]">Disclaimer</Link>
          <Link href="/contact" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#111827] hover:text-[#2563EB]">Contact us</Link>
        </div>
      </div>
    </div>
  );
}
