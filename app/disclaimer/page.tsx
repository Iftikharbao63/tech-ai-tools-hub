import type { Metadata } from "next";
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
  },
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">Disclaimer</h1>
      <p className="mt-3 text-sm text-slate-500">Last updated: 11 December 2026</p>
      <div className="article-body mt-6">
        <p>
          The content on Tech &amp; AI Tools Hub is provided for general
          information and education only. It is not professional advice of any
          kind — not legal, financial, medical or security advice.
        </p>
        <h2>Accuracy</h2>
        <p>
          We work hard to keep our articles accurate, but AI tools, software
          and online services change quickly. Features, free plans and prices
          may have changed since an article was written. Always check the
          official website of a tool before you rely on it or pay for it.
        </p>
        <h2>No guarantees</h2>
        <p>
          We make no guarantee that following a guide will produce a particular
          result, or that a tool will suit your needs. Your results may differ.
          Use your own judgement, and test tools with non-sensitive data first.
        </p>
        <h2>Security</h2>
        <p>
          Our cybersecurity articles describe general good practice. They do
          not replace advice from a qualified security professional, and they
          do not guarantee that your accounts or devices will be safe.
        </p>
        <h2>External links and advertising</h2>
        <p>
          We link to third-party websites and may display third-party
          advertising. We do not endorse, and are not responsible for, the
          content, products or services on those sites.
        </p>
        <h2>Limitation of liability</h2>
        <p>
          To the fullest extent allowed by law, Tech &amp; AI Tools Hub is not
          liable for any loss or damage arising from your use of this site or
          reliance on its content.
        </p>
      </div>
    </div>
  );
}
