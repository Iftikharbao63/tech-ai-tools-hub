import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/articles";

export const metadata: Metadata = {
  title: "The Lab — Free Interactive Tools",
  description:
    "The Lab at Tech & AI Tools Hub: hands-on experiments you can run yourself — work out what your AI subscriptions really cost, test a password's strength, and count reading time. No sign-up, no tracking — everything runs in your browser.",
  alternates: { canonical: `${SITE_URL}/tools` },
  openGraph: {
    title: `The Lab — Free Interactive Tools | ${SITE_NAME}`,
    description:
      "The Lab: hands-on experiments — an AI subscription cost calculator, a password strength checker, and a reading time calculator. No sign-up, no tracking.",
    url: `${SITE_URL}/tools`,
    type: "website",
  },
};

const TOOLS = [
  {
    href: "/tools/ai-cost-calculator",
    name: "AI Subscription Cost Calculator",
    experiment: "Experiment 01",
    question: "What do my AI subscriptions really add up to?",
    blurb:
      "Pick the AI subscriptions you use — ChatGPT Plus, Claude Pro, Google AI Pro, Perplexity Pro, Midjourney — and see your monthly and yearly total, with the maths shown.",
  },
  {
    href: "/tools/password-strength",
    name: "Password Strength Checker",
    experiment: "Experiment 02",
    question: "Would my password survive a real attack?",
    blurb:
      "Type a password and get an honest strength score with a clear checklist of what to fix. It is checked only in your browser — nothing is sent or stored.",
  },
  {
    href: "/tools/reading-time",
    name: "Reading Time Calculator",
    experiment: "Experiment 03",
    question: "How long will this actually take to read?",
    blurb:
      "Paste any text and see its word count and reading time at 200 words per minute, plus slower and faster reading speeds.",
  },
];

export default function ToolsIndexPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2563EB]">The Lab</p>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">The Lab</h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-600">
        Don&apos;t just read about AI tools — put them to the test. Each experiment below answers one honest
        question, and you run it yourself: no account, no sign-up, and nothing you type ever leaves your browser.
      </p>
      <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-xs font-semibold text-slate-600 shadow-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
        Last updated: 11 December 2026
      </p>

      <div className="mt-8 space-y-5">
        {TOOLS.map((tool) => (
          <article
            key={tool.href}
            className="group rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-[0_1px_2px_rgba(17,24,39,0.05),0_10px_28px_-14px_rgba(17,24,39,0.18)] transition duration-300 hover:-translate-y-0.5 hover:border-blue-200"
          >
            <p className="flex items-baseline justify-between gap-3">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">{tool.experiment}</span>
              <span className="text-right text-xs font-semibold italic text-slate-500">{tool.question}</span>
            </p>
            <h2 className="mt-2 text-xl font-extrabold tracking-tight text-[#111827]">
              <Link href={tool.href} className="group-hover:text-blue-700">
                {tool.name}
              </Link>
            </h2>
            <p className="mt-2 text-base leading-relaxed text-slate-600">{tool.blurb}</p>
            <Link
              href={tool.href}
              className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-800 hover:underline hover:underline-offset-4"
            >
              Run the experiment
              <span aria-hidden="true">→</span>
            </Link>
          </article>
        ))}
      </div>

      <div className="article-body mt-8 rounded-2xl border border-[#E5E7EB] bg-white px-5 py-6 shadow-sm sm:px-8 sm:py-8">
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
