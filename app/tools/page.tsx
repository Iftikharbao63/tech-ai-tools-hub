import type { Metadata } from "next";
import Link from "next/link";
import LabIndex from "@/components/tools/LabIndex";
import { SITE_NAME, SITE_URL } from "@/lib/articles";
import { LAB_TOOLS } from "@/lib/search";

export const metadata: Metadata = {
  title: "The Lab — Free Interactive Tools",
  description:
    "The Lab: 10 free hands-on experiments — AI costs, passwords, QR codes, JSON, tokens and more. No sign-up, no tracking; everything runs in your browser.",
  alternates: { canonical: `${SITE_URL}/tools` },
  openGraph: {
    title: `The Lab — Free Interactive Tools | ${SITE_NAME}`,
    description:
      "The Lab: 10 free experiments you run yourself — AI subscription costs, password strength, QR codes, JSON formatting, token counting and more. No sign-up, no tracking.",
    url: `${SITE_URL}/tools`,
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
    title: `The Lab — Free Interactive Tools | ${SITE_NAME}`,
    description: "The Lab: 10 free experiments you run yourself — AI subscription costs, password strength, QR codes, JSON formatting, token counting and more. No sign-up, no tracking.",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        alt: `${SITE_NAME} — Practical AI Tools, Tech Guides & Reviews`,
      },
    ],
  },
};


export default function ToolsIndexPage() {
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "The Lab — Free Interactive Tools",
    description:
      "10 free browser-only tools: AI costs, passwords, QR codes, JSON, tokens and more.",
    numberOfItems: LAB_TOOLS.length,
    itemListElement: LAB_TOOLS.map((tool, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: tool.title,
      url: `${SITE_URL}${tool.href}`,
    })),
  };
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(itemListJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <p className="animate-fade-up flex items-center gap-2.5 font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-700">
        <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-blue-600" />
        The Lab
        <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-blue-600 to-violet-400" />
        <span className="text-slate-500">10 experiments</span>
      </p>
      <h1 style={{ animationDelay: "60ms" }} className="font-display animate-fade-up mt-5 text-5xl font-black leading-[1.02] tracking-tight text-[#111827] sm:text-6xl">The Lab</h1>
      <p style={{ animationDelay: "120ms" }} className="animate-fade-up mt-5 text-lg leading-relaxed text-slate-600">
        Don&apos;t just read about AI tools — put them to the test. Each experiment below answers one honest
        question, and you run it yourself: no account, no sign-up, and nothing you type ever leaves your browser.
      </p>
      <p style={{ animationDelay: "180ms" }} className="animate-fade-up mt-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-slate-600 shadow-sm ring-1 ring-slate-200/80">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
        Last updated: 23 December 2026
      </p>

      <LabIndex />

      <div className="article-body animate-fade-up relative mt-10 overflow-hidden rounded-[1.75rem] bg-white px-5 py-7 pt-8 shadow-[0_18px_45px_-24px_rgba(17,24,39,0.35)] ring-1 ring-slate-200/80 sm:px-9 sm:py-9 sm:pt-10">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400" />
        <h2>How the Lab works</h2>
        <p>
          Every experiment in the Lab is a small calculator that runs in your own browser. There is no server, no
          database, and no tracking — when you close the tab, everything you typed is gone. That is a deliberate
          choice: a password checker you cannot trust with your password is useless, and a cost calculator does
          not need to know who you are.
        </p>
        <h2>What we will not do</h2>
        <p>
          We will not invent prices, statistics, or claims to make a tool look clever. The cost calculator uses
          the vendors&apos; own published prices and says when they were checked. The password checker explains
          its score with a visible checklist instead of a mysterious number. And the reading time calculator shows
          its formula — words divided by words per minute — so you can check it yourself.
        </p>
        <h2>Pair a tool with a guide</h2>
        <p>
          The tools answer one question each; the guides explain the thinking
          behind it. Test a password here, then read{" "}
          <Link href="/blog/best-free-password-managers-2026">how password managers work</Link>.
          Total your AI subscriptions, then compare the assistants in{" "}
          <Link href="/blog/chatgpt-vs-claude-vs-gemini-2026">ChatGPT vs Claude vs Gemini</Link>.
          Compress an image, then settle{" "}
          <Link href="/blog/jpg-vs-png-vs-webp-which-image-format">JPG vs PNG vs WebP</Link>{" "}
          for next time. Or count the words, then{" "}
          <Link href="/blog/how-to-summarize-long-documents-with-ai-2026">summarise the long document with AI</Link>.
        </p>
        <p>
          Want a tool we do not have yet? Tell us through the <Link href="/contact">contact page</Link> — we
          build the ones readers actually ask for.
        </p>
      </div>
    </div>
  );
}
