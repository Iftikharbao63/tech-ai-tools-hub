import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/articles";
import AiCostCalculator from "@/components/tools/AiCostCalculator";

export const metadata: Metadata = {
  title: "AI Subscription Cost Calculator — Monthly & Yearly Totals",
  description:
    "Work out what your AI subscriptions really cost: pick ChatGPT Plus, Claude Pro, Google AI Pro, Perplexity Pro or Midjourney and see monthly and yearly totals.",
  alternates: { canonical: `${SITE_URL}/tools/ai-cost-calculator` },
  openGraph: {
    title: `AI Subscription Cost Calculator — Monthly & Yearly Totals | ${SITE_NAME}`,
    description:
      "Pick your AI subscriptions and see your monthly and yearly total, with the maths shown. Prices are the vendors' own published prices, checked 11 December 2026.",
    url: `${SITE_URL}/tools/ai-cost-calculator`,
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
    title: `AI Subscription Cost Calculator — Monthly & Yearly Totals | ${SITE_NAME}`,
    description: "Pick your AI subscriptions and see your monthly and yearly total, with the maths shown. Prices are the vendors' own published prices, checked 11 December 2026.",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        alt: `${SITE_NAME} — Practical AI Tools, Tech Guides & Reviews`,
      },
    ],
  },
};

const FAQ = [
  {
    question: "Does annual billing always save money?",
    answer:
      "Not always. ChatGPT Plus has no annual option, so a year costs the same either way. Claude Pro, Google AI Pro, Perplexity Pro, and Midjourney Basic all discount annual billing over a full year — for just a few months, paying monthly can still be cheaper, and the calculator compares both for the period you chose.",
  },
  {
    question: "Why is the total higher than I expected?",
    answer:
      "That is the point of the tool. Five subscriptions at around $20 a month each is $100 a month — $1,200 a year. Many people pay for two or three tools that do the same job.",
  },
  {
    question: "Are taxes and discounts included?",
    answer:
      "No. The calculator uses each vendor's published US list price before tax, so introductory offers, student discounts and local taxes can change what you actually pay. Always check the vendor's own pricing page before you subscribe.",
  },
  {
    question: "Do you include free plans?",
    answer:
      "No — free plans cost nothing, so they would not change the total. If a paid plan is not listed here, it is because we could not verify its price from the vendor's own pricing page. Use our ChatGPT vs Claude vs Gemini comparison if you are choosing between the big three first.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "The Lab", item: `${SITE_URL}/tools` },
    { "@type": "ListItem", position: 3, name: "AI Subscription Cost Calculator", item: `${SITE_URL}/tools/ai-cost-calculator` },
  ],
};

export default function AiCostCalculatorPage() {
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
        <span className="text-slate-500">Experiment 01</span>
      </p>
      <h1 className="font-display mt-5 text-balance text-4xl font-black leading-[1.05] tracking-tight text-[#111827] sm:text-5xl">
        AI Subscription Cost Calculator
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-slate-600">
        AI subscriptions are cheap one at a time — and surprisingly expensive together. Pick the ones you use
        and see what they really add up to each month and each year.
      </p>
      <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-slate-600 shadow-sm ring-1 ring-slate-200/80">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
        Last updated: 12 December 2026 · Prices checked 11 December 2026
      </p>

      <div className="relative mt-10 overflow-hidden rounded-[2rem] bg-white px-5 py-7 pt-8 shadow-[0_24px_55px_-26px_rgba(17,24,39,0.4)] ring-1 ring-slate-200/80 sm:px-9 sm:py-9 sm:pt-10">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400" />
        <AiCostCalculator />
      </div>
      <p className="mt-4 flex items-center gap-2.5 px-1 text-[13px] font-medium text-slate-500">
        <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-blue-600 to-violet-500" />
        Runs entirely in your browser — nothing you type leaves this tab.
      </p>

      <div className="article-body relative mt-8 overflow-hidden rounded-[1.75rem] bg-white px-5 py-7 pt-8 shadow-[0_18px_45px_-24px_rgba(17,24,39,0.35)] ring-1 ring-slate-200/80 sm:px-9 sm:py-9 sm:pt-10">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400" />
        <h2>How this calculator works</h2>
        <p>
          Tick the subscriptions you pay for, choose monthly or annual billing, and drag the slider to the number
          of months. The calculator adds up the published list price of each plan — before tax — compares both
          billing choices with visual bars, shows each subscription&apos;s percentage share, and can copy a plain-text
          summary. Annual billing charges whole years up front, so for 18 months it counts two annual payments,
          not one and a half.
        </p>
        <p>
          The prices are the vendors&apos; own published US list prices, checked on 11 December 2026. They do
          change, and introductory offers, student discounts, and local taxes can change what you actually pay —
          always check the vendor&apos;s pricing page before you subscribe. This calculator does not send anything
          anywhere: the maths runs entirely in your browser.
        </p>
        <p>
          Paying per token instead of per month? Our{" "}
          <Link href="/tools/ai-token-counter">AI Token Counter</Link> estimates
          how many tokens a piece of text uses and what that input would cost
          at a rate you set.
        </p>
        <h2>Frequently asked questions</h2>
        <p>
          <strong>Are taxes and discounts included?</strong> No. The calculator
          uses each vendor&apos;s published US list price before tax, so
          introductory offers, student discounts and local taxes can change
          what you actually pay. Always check the vendor&apos;s own pricing
          page before you subscribe.
        </p>
        <p>
          <strong>Does annual billing always save money?</strong> Not always. ChatGPT Plus has no annual option,
          so a year costs the same either way. Claude Pro, Google AI Pro, Perplexity Pro, and Midjourney Basic all
          discount annual billing over a full year — for just a few months, paying monthly can still be cheaper, and the calculator compares both for the period you chose.
        </p>
        <p>
          <strong>Why is the total higher than I expected?</strong> That is the point of the tool. Five
          subscriptions at around $20 a month each is $100 a month — $1,200 a year. Many people pay for two or
          three tools that do the same job.
        </p>
        <p>
          <strong>Do you include free plans?</strong> No — free plans cost nothing, so they would not change the
          total. If a paid plan is not listed here, it is because we could not verify its price from the
          vendor&apos;s own pricing page. Use our <Link href="/blog/chatgpt-vs-claude-vs-gemini-2026">ChatGPT vs Claude vs Gemini comparison</Link> if
          you are choosing between the big three first.
        </p>
      </div>
    </div>
  );
}
