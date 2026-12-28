import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Disclaimer for Tech & AI Tools Hub: our articles are general information, not professional advice, and tool features and prices change over time.",
  alternates: { canonical: `${SITE_URL}/disclaimer` },
  openGraph: {
    title: `Disclaimer | ${SITE_NAME}`,
    description:
      "Disclaimer for Tech & AI Tools Hub: our articles are general information, not professional advice, and tool features and prices change over time.",
    url: `${SITE_URL}/disclaimer`,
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
    title: `Disclaimer | ${SITE_NAME}`,
    description: "Disclaimer for Tech & AI Tools Hub: our articles are general information, not professional advice, and tool features and prices change over time.",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        alt: `${SITE_NAME} — Practical AI Tools, Tech Guides & Reviews`,
      },
    ],
  },
};

export default function DisclaimerPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Disclaimer", item: `${SITE_URL}/disclaimer` },
    ],
  };
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <p className="font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-700">Legal · Disclaimer</p>
      <h1 className="font-display mt-5 text-balance text-4xl font-black leading-[1.05] tracking-tight text-[#111827] sm:text-5xl">Disclaimer</h1>
      <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-slate-600 ring-1 ring-slate-200/80 shadow-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
        Last updated: 11 December 2026
      </p>
      <nav aria-label="On this page" className="mt-6 rounded-2xl border border-[#E5E7EB] bg-white px-5 py-4 shadow-sm sm:px-6">
        <p className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-slate-600">On this page</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          <li><a href="#accuracy" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Accuracy</a></li>
          <li><a href="#no-guarantees" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">No guarantees</a></li>
          <li><a href="#security" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Security</a></li>
          <li><a href="#external-links-and-advertising" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">External links and advertising</a></li>
          <li><a href="#limitation-of-liability" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Limitation of liability</a></li>
        </ul>
      </nav>
      <div className="article-body mt-6 rounded-2xl border border-[#E5E7EB] bg-white px-5 py-6 shadow-sm sm:px-8 sm:py-8">
        <p>
          The content on Tech &amp; AI Tools Hub is provided for general
          information and education only. It is not professional advice of any
          kind — not legal, financial, medical or security advice.
        </p>
        <h2 id="accuracy" className="scroll-mt-24">Accuracy</h2>
        <p>
          We work hard to keep our articles accurate, but AI tools, software
          and online services change quickly. Features, free plans and prices
          may have changed since an article was written. Always check the
          official website of a tool before you rely on it or pay for it.
        </p>
        <h2 id="no-guarantees" className="scroll-mt-24">No guarantees</h2>
        <p>
          We make no guarantee that following a guide will produce a particular
          result, or that a tool will suit your needs. Your results may differ.
          Use your own judgement, and test tools with non-sensitive data first.
        </p>
        <h2 id="security" className="scroll-mt-24">Security</h2>
        <p>
          Our cybersecurity articles describe general good practice. They do
          not replace advice from a qualified security professional, and they
          do not guarantee that your accounts or devices will be safe.
        </p>
        <h2 id="external-links-and-advertising" className="scroll-mt-24">External links and advertising</h2>
        <p>
          We link to third-party websites and may display third-party
          advertising. We do not endorse, and are not responsible for, the
          content, products or services on those sites.
        </p>
        <h2 id="limitation-of-liability" className="scroll-mt-24">Limitation of liability</h2>
        <p>
          To the fullest extent allowed by law, Tech &amp; AI Tools Hub is not
          liable for any loss or damage arising from your use of this site or
          reliance on its content.
        </p>
      </div>
      <div className="mt-8 rounded-2xl border border-[#E5E7EB] bg-[#F1F5F9] px-5 py-5 sm:px-6">
        <p className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-slate-600">More from Tech &amp; AI Tools Hub</p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/terms" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#111827] hover:text-[#2563EB]">Terms of Service</Link>
          <Link href="/privacy-policy" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#111827] hover:text-[#2563EB]">Privacy Policy</Link>
          <Link href="/editorial-policy" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#111827] hover:text-[#2563EB]">Editorial Policy</Link>
        </div>
      </div>
    </div>
  );
}
