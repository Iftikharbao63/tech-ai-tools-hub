import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/articles";
import AiCostCalculator from "@/components/tools/AiCostCalculator";

export const metadata: Metadata = {
  title: "AI Subscription Cost Calculator",
  description:
    "Work out what your AI subscriptions really cost. Pick ChatGPT Plus, Claude Pro, Google AI Pro, Perplexity Pro or Midjourney Basic and see your monthly and yearly total, with the maths shown.",
  alternates: { canonical: `${SITE_URL}/tools/ai-cost-calculator` },
  openGraph: {
    title: `AI Subscription Cost Calculator | ${SITE_NAME}`,
    description:
      "Pick your AI subscriptions and see your monthly and yearly total, with the maths shown. Prices are the vendors' own published prices, checked 11 December 2026.",
    url: `${SITE_URL}/tools/ai-cost-calculator`,
    type: "website",
  },
};

export default function AiCostCalculatorPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2563EB]">
        <Link href="/tools" className="hover:underline">The Lab</Link> · Experiment 01
      </p>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
        AI Subscription Cost Calculator
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-600">
        AI subscriptions are cheap one at a time — and surprisingly expensive together. Pick the ones you use
        and see what they really add up to each month and each year.
      </p>
      <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-xs font-semibold text-slate-600 shadow-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
        Last updated: 11 December 2026 · Prices checked 11 December 2026
      </p>

      <div className="mt-8 rounded-2xl border border-[#E5E7EB] bg-white px-5 py-6 shadow-sm sm:px-8 sm:py-8">
        <AiCostCalculator />
      </div>

      <div className="article-body mt-8 rounded-2xl border border-[#E5E7EB] bg-white px-5 py-6 shadow-sm sm:px-8 sm:py-8">
        <h2>How this calculator works</h2>
        <p>
          Tick the subscriptions you pay for, choose monthly or annual billing, and drag the slider to the number
          of months. The calculator adds up the published list price of each plan — before tax — and shows the
          formula it used, so you can check the arithmetic. Annual billing charges whole years up front, so for
          18 months it counts two annual payments, not one and a half.
        </p>
        <p>
          The prices are the vendors&apos; own published US list prices, checked on 11 December 2026. They do
          change, and introductory offers, student discounts, and local taxes can change what you actually pay —
          always check the vendor&apos;s pricing page before you subscribe. This calculator does not send anything
          anywhere: the maths runs entirely in your browser.
        </p>
        <h2>Frequently asked questions</h2>
        <p>
          <strong>Does annual billing always save money?</strong> Not always. ChatGPT Plus has no annual option,
          so a year costs the same either way. Claude Pro, Google AI Pro, Perplexity Pro, and Midjourney Basic all
          discount annual billing — the calculator shows the saving for the period you chose.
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
