import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/articles";
import JsonFormatter from "@/components/tools/JsonFormatter";

const TITLE = "JSON Formatter & Validator — Format, Minify and Check JSON Free";
const DESCRIPTION =
  "Format, minify, validate, and sort JSON in your browser. Live error line and column, syntax highlighting, copy and download — nothing is uploaded.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/tools/json-formatter` },
  openGraph: {
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: `${SITE_URL}/tools/json-formatter`,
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
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        alt: `${SITE_NAME} — Practical AI Tools, Tech Guides & Reviews`,
      },
    ],
  },
};

const FAQS = [
  {
    q: "Is it safe to paste JSON with API keys or tokens here?",
    a: "Yes — formatting and validation happen only in your browser tab. This page makes no network request with your input, stores nothing, and logs nothing; close the tab and the JSON is gone. That is exactly why the tool is built this way: JSON so often contains secrets. As a general habit, still avoid pasting production secrets into any website you do not trust.",
  },
  {
    q: "What does the validator check?",
    a: "It parses your input with the browser's standard JSON parser and reports whether it is valid JSON. If it is not, you get the parser's error message plus the line and column where parsing failed, so you can jump straight to the problem — usually a missing comma, an unquoted key, a trailing comma, or single quotes instead of double quotes.",
  },
  {
    q: "What is the difference between formatting and minifying?",
    a: "Formatting (pretty-printing) adds line breaks and indentation so people can read the structure. Minifying removes all unnecessary whitespace so the file is as small as possible for sending over a network or storing. Both produce exactly the same data; only the whitespace changes.",
  },
  {
    q: "Can it sort keys or fix my JSON automatically?",
    a: "It can sort object keys A–Z at every level, which makes two JSON files easy to compare. It deliberately does not auto-fix invalid JSON, because guessing what you meant could silently change your data — instead it shows you the exact error location so you can fix it yourself.",
  },
  {
    q: "Is there a size limit?",
    a: "Yes — input is capped at 500,000 characters so a huge paste cannot freeze your tab; anything beyond that is not kept, and the tool tells you. Within the cap, formatting runs locally. Above about 50,000 characters of output, syntax highlighting pauses (with a note on the page) to keep scrolling smooth, and very long output is shown truncated on screen while copy and download still give you the complete result.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "The Lab", item: `${SITE_URL}/tools` },
    { "@type": "ListItem", position: 3, name: "JSON Formatter & Validator", item: `${SITE_URL}/tools/json-formatter` },
  ],
};

export default function JsonFormatterPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <p className="flex flex-wrap items-center gap-2.5 font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-700">
        <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-blue-600" />
        <Link href="/tools" className="inline-flex min-h-[44px] items-center rounded transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">The Lab</Link>
        <span aria-hidden="true" className="text-slate-500">/</span>
        <span className="text-slate-500">Experiment 07</span>
      </p>
      <h1 className="font-display mt-5 text-balance text-4xl font-black leading-[1.05] tracking-tight text-[#111827] sm:text-5xl">
        JSON Formatter &amp; Validator
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-slate-600">
        Paste messy JSON and get it back readable — or minified, sorted, and
        checked. Validation is live, and when something is wrong you get the
        exact line and column, not just “invalid”.
      </p>
      <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-slate-600 shadow-sm ring-1 ring-slate-200/80">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
        Last updated: 15 December 2026 · Private by design
      </p>

      <div className="relative mt-10 overflow-hidden rounded-[2rem] bg-white px-5 py-7 pt-8 shadow-[0_24px_55px_-26px_rgba(17,24,39,0.4)] ring-1 ring-slate-200/80 sm:px-9 sm:py-9 sm:pt-10">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400" />
        <JsonFormatter />
      </div>
      <p className="mt-4 flex items-center gap-2.5 px-1 text-[13px] font-medium text-slate-500">
        <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-blue-600 to-violet-500" />
        Runs entirely in your browser — JSON with API keys never leaves this tab.
      </p>

      <div className="article-body relative mt-8 overflow-hidden rounded-[1.75rem] bg-white px-5 py-7 pt-8 shadow-[0_18px_45px_-24px_rgba(17,24,39,0.35)] ring-1 ring-slate-200/80 sm:px-9 sm:py-9 sm:pt-10">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400" />
        <h2>How this formatter works</h2>
        <p>
          Your JSON is parsed, formatted, and highlighted only in your browser
          tab. There is no upload, no storage, and no log — close the tab and
          it is gone. That privacy matters here more than in most tools,
          because JSON payloads routinely contain API keys, tokens, and
          personal data. The validator uses your browser&apos;s standard JSON
          parser; when parsing fails, the error position is converted into a
          line and column so you can find the stray comma or unquoted key
          immediately. The stats line counts keys and arrays, measures nesting
          depth, and shows the input size.
        </p>
        <p>
          New to the format itself? Our guide to{" "}
          <Link href="/blog/what-is-json-beginners-guide">
            what JSON is, in plain English
          </Link>{" "}
          explains objects, arrays, and the mistakes that break a file.
          Working with structured data and AI? Our guide to{" "}
          <Link href="/blog/what-is-a-prompt-ai-beginners-guide-2026">
            what a prompt is
          </Link>{" "}
          explains how clear structure improves AI answers, and the{" "}
          <Link href="/blog/best-free-ai-tools-productivity-2026">
            best free AI tools for productivity
          </Link>{" "}
          roundup covers tools that generate and consume JSON every day. For
          another hands-on experiment, try the{" "}
          <Link href="/tools/password-strength">Password Strength Checker</Link>.
        </p>
        <h2>Frequently Asked Questions</h2>
        {FAQS.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
