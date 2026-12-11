import type { Metadata } from "next";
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
  },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">Terms of Service</h1>
      <p className="mt-3 text-sm text-slate-500">Last updated: 11 December 2026</p>
      <div className="article-body mt-6">
        <p>
          These Terms of Service govern your use of Tech &amp; AI Tools Hub.
          By using this website, you accept these terms. If you do not agree
          with them, please do not use the site.
        </p>
        <h2>Use of the site</h2>
        <p>
          You may read and share our articles for personal, non-commercial use.
          You agree not to use the site for any unlawful purpose, to attempt to
          disrupt it, or to copy large parts of it and republish them as your own.
        </p>
        <h2>Content</h2>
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
        <h2>Advertising</h2>
        <p>
          This site may display third-party advertising, including through
          Google AdSense. Advertisements are provided by third parties, and we
          are not responsible for their content or for any products or services
          they promote.
        </p>
        <h2>Newsletter</h2>
        <p>
          Our newsletter is not yet available. We do not currently collect
          email addresses for a newsletter, and no subscription is offered on
          this site. When a newsletter launches, these terms will be updated.
        </p>
        <h2>Links to other websites</h2>
        <p>
          Our articles link to third-party websites for reference. We do not
          control those websites and are not responsible for their content,
          availability or privacy practices.
        </p>
        <h2>Changes</h2>
        <p>
          We may update these terms at any time. The “last updated” date at the
          top of this page will change when we do, and continued use of the site
          after a change means you accept the new terms.
        </p>
        <h2>Contact</h2>
        <p>
          If you have questions about these terms, please contact us through our{" "}
          <a href="/contact">contact page</a>.
        </p>
      </div>
    </div>
  );
}
