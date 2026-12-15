import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/articles";

export const metadata: Metadata = {
  title: "The Lab — Free Interactive Tools",
  description:
    "The Lab at Tech & AI Tools Hub: hands-on experiments — AI subscription costs, password strength, reading time. No sign-up, no tracking.",
  alternates: { canonical: `${SITE_URL}/tools` },
  openGraph: {
    title: `The Lab — Free Interactive Tools | ${SITE_NAME}`,
    description:
      "The Lab: hands-on experiments — an AI subscription cost calculator, a password strength checker, a reading time calculator. No sign-up, no tracking.",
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
    description: "The Lab: hands-on experiments — an AI subscription cost calculator, a password strength checker, a reading time calculator. No sign-up, no tracking.",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        alt: `${SITE_NAME} — Practical AI Tools, Tech Guides & Reviews`,
      },
    ],
  },
};

const TOOLS = [
  {
    href: "/tools/ai-cost-calculator",
    name: "AI Subscription Cost Calculator",
    experiment: "Experiment 01",
    question: "What do my AI subscriptions really add up to?",
    blurb:
      "Pick the AI subscriptions you use — ChatGPT Plus, Claude Pro, Google AI Pro, Perplexity Pro, Midjourney — compare monthly vs annual billing, see each tool's share, and copy a summary.",
    does: "Adds up verified subscription prices and finds the cheapest billing choice",
    time: "About 1 minute",
  },
  {
    href: "/tools/password-strength",
    name: "Password Strength Checker",
    experiment: "Experiment 02",
    question: "Would my password survive a real attack?",
    blurb:
      "Type a password for an honest score, entropy estimate, and checklist — or generate a strong random passphrase locally.",
    does: "Scores a password, explains entropy, and generates random passphrases",
    time: "About 1 minute",
  },
  {
    href: "/tools/reading-time",
    name: "Reading Time Calculator",
    experiment: "Experiment 03",
    question: "How long will this actually take to read?",
    blurb:
      "Paste any text for reading, speaking, and skimming times, a readability estimate, and its most-repeated meaningful words.",
    does: "Counts words and estimates reading time, readability, and repetition",
    time: "Under 1 minute",
  },
];

export default function ToolsIndexPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="flex items-center gap-2.5 font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-700">
        <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-blue-600" />
        The Lab
        <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-blue-600 to-violet-400" />
        <span className="text-slate-500">3 experiments</span>
      </p>
      <h1 className="font-display mt-5 text-5xl font-black leading-[1.02] tracking-tight text-[#111827] sm:text-6xl">The Lab</h1>
      <p className="mt-5 text-lg leading-relaxed text-slate-600">
        Don&apos;t just read about AI tools — put them to the test. Each experiment below answers one honest
        question, and you run it yourself: no account, no sign-up, and nothing you type ever leaves your browser.
      </p>
      <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-slate-600 shadow-sm ring-1 ring-slate-200/80">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
        Last updated: 12 December 2026
      </p>

      <div className="mt-10 space-y-5">
        {TOOLS.map((tool) => (
          <article
            key={tool.href}
            className="group relative overflow-hidden rounded-[1.75rem] bg-white p-6 pt-7 shadow-[0_18px_45px_-24px_rgba(17,24,39,0.35)] ring-1 ring-slate-200/80 transition duration-300 hover:-translate-y-1 hover:shadow-[0_26px_55px_-24px_rgba(17,24,39,0.4)] hover:ring-blue-200 sm:p-8 sm:pt-9"
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400" />
            <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5">
              <span className="font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-700">{tool.experiment}</span>
              <span className="font-display text-right text-[15px] font-bold italic text-slate-500">{tool.question}</span>
            </p>
            <h2 className="font-display mt-3 text-2xl font-black leading-snug tracking-tight text-[#111827] sm:text-[1.7rem]">
              <Link href={tool.href} className="transition group-hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">
                {tool.name}
              </Link>
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-slate-600">{tool.blurb}</p>
            <dl className="mt-5 grid gap-2.5 text-sm sm:grid-cols-3">
              <div className="rounded-2xl bg-[#FAFBFD] px-3.5 py-3 ring-1 ring-slate-200/80">
                <dt className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-blue-700">What it does</dt>
                <dd className="mt-1 font-semibold leading-snug text-slate-700">{tool.does}</dd>
              </div>
              <div className="rounded-2xl bg-[#FAFBFD] px-3.5 py-3 ring-1 ring-slate-200/80">
                <dt className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-blue-700">Privacy</dt>
                <dd className="mt-1 font-semibold leading-snug text-slate-700">Runs in your browser; nothing typed leaves this tab</dd>
              </div>
              <div className="rounded-2xl bg-[#FAFBFD] px-3.5 py-3 ring-1 ring-slate-200/80">
                <dt className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-blue-700">Time to use</dt>
                <dd className="mt-1 font-semibold leading-snug text-slate-700">{tool.time}</dd>
              </div>
            </dl>
            <Link
              href={tool.href}
              className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#111827] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-slate-900/15 transition group-hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Run the experiment
              <span aria-hidden="true" className="transition group-hover:translate-x-0.5">→</span>
            </Link>
          </article>
        ))}
      </div>

      <div className="article-body relative mt-10 overflow-hidden rounded-[1.75rem] bg-white px-5 py-7 pt-8 shadow-[0_18px_45px_-24px_rgba(17,24,39,0.35)] ring-1 ring-slate-200/80 sm:px-9 sm:py-9 sm:pt-10">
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
        <p>
          Want a tool we do not have yet? Tell us through the <Link href="/contact">contact page</Link> — we
          build the ones readers actually ask for.
        </p>
      </div>
    </div>
  );
}
