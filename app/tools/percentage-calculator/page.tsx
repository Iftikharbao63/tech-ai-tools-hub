import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/articles";
import PercentageCalculator from "@/components/tools/PercentageCalculator";

const TITLE = "Percentage Calculator — Percent Of, Increase, Discount & Tip";
const DESCRIPTION =
  "Free percentage calculator: percent of a number, percentage increase and decrease, discounts and tips with bill splitting — formulas shown, in your browser.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/tools/percentage-calculator` },
  openGraph: {
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: `${SITE_URL}/tools/percentage-calculator`,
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

const FAQS: { question: string; answer: string }[] = [
  {
    question: "How do I calculate a percentage of a number?",
    answer:
      "Divide the percentage by 100, then multiply by the number. For example, 15% of 240 is 0.15 × 240 = 36. The Percent of mode above does this for you and shows the working.",
  },
  {
    question: "How do I work out a percentage increase or decrease?",
    answer:
      "Subtract the starting value from the new value, divide by the starting value, then multiply by 100. Going from 80 to 100 is (100 − 80) ÷ 80 × 100 = 25% increase. Note the return trip is different: 100 down to 80 is a 20% decrease, because the starting point changed.",
  },
  {
    question: "How do I calculate a discount?",
    answer:
      "Multiply the price by the discount percentage divided by 100 to find the saving, then subtract it from the price. 25% off 120 saves 0.25 × 120 = 30, so you pay 90. The Discount & tip mode shows both the saving and the final price.",
  },
  {
    question: "Can a percentage be more than 100%?",
    answer:
      "Yes. 150% of 80 is 120 — more than the whole amount. Percentages above 100% are normal when something grows, or when the part you are comparing is bigger than the whole.",
  },
  {
    question: "Does this calculator send my numbers anywhere?",
    answer:
      "No. Like every Lab experiment, the maths runs entirely in your browser. Nothing you type is uploaded, stored, or tracked.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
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
    { "@type": "ListItem", position: 3, name: "Percentage Calculator", item: `${SITE_URL}/tools/percentage-calculator` },
  ],
};

export default function PercentageCalculatorPage() {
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <p className="flex flex-wrap items-center gap-2.5 font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-700">
        <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-blue-600" />
        <Link href="/tools" className="inline-flex min-h-[44px] items-center rounded transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">The Lab</Link>
        <span aria-hidden="true" className="text-slate-500">/</span>
        <span className="text-slate-500">Experiment 09</span>
      </p>
      <h1 className="font-display mt-5 text-balance text-4xl font-black leading-[1.05] tracking-tight text-[#111827] sm:text-5xl">
        Percentage Calculator
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-slate-600">
        Percentages turn up everywhere — sale discounts, tips, price rises, exam scores. Pick the question
        you are asking, type your numbers, and get the answer with the formula shown underneath.
      </p>
      <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-slate-600 shadow-sm ring-1 ring-slate-200/80">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
        Last updated: 15 December 2026 · Free, no sign-up
      </p>

      <div className="relative mt-10 overflow-hidden rounded-[2rem] bg-white px-5 py-7 pt-8 shadow-[0_24px_55px_-26px_rgba(17,24,39,0.4)] ring-1 ring-slate-200/80 sm:px-9 sm:py-9 sm:pt-10">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400" />
        <PercentageCalculator />
      </div>
      <p className="mt-4 flex items-center gap-2.5 px-1 text-[13px] font-medium text-slate-500">
        <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-blue-600 to-violet-500" />
        Runs entirely in your browser — nothing you type leaves this tab.
      </p>

      <div className="article-body relative mt-8 overflow-hidden rounded-[1.75rem] bg-white px-5 py-7 pt-8 shadow-[0_18px_45px_-24px_rgba(17,24,39,0.35)] ring-1 ring-slate-200/80 sm:px-9 sm:py-9 sm:pt-10">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400" />
        <h2>How this calculator works</h2>
        <p>
          There are four modes, one for each way people usually ask a percentage question.{" "}
          <strong>Percent of</strong> answers &ldquo;what is 15% of 240?&rdquo; (0.15 × 240 = 36).{" "}
          <strong>What percent</strong> answers the reverse — &ldquo;36 is what percent of 240?&rdquo;
          ((36 ÷ 240) × 100 = 15%). <strong>Increase / decrease</strong> compares two values: going from 80
          to 100 is a 25% increase, while coming back from 100 to 80 is a 20% decrease, because the starting
          point is different. <strong>Discount &amp; tip</strong> adjusts a price or bill by a percentage —
          25% off 120 saves 30 and leaves 90 to pay; a 15% tip on a 60 bill adds 9 for a total of 69, which
          the calculator can split between any number of people.
        </p>
        <p>
          Every result shows its formula, so you can check the maths rather than trust a black box, and the
          copy button puts a plain-text version on your clipboard. Quick chips cover the percentages people
          reach for most — 10, 15, 20, 25, and 50%. Results are rounded to at most four decimal places for
          display; the calculation itself is carried at full precision, so individually rounded formula terms may appear not to sum exactly. If a question has no meaningful answer — like a
          percentage of zero — the calculator says so instead of showing an error code.
        </p>
        <p>
          Percentages are also how subscription prices creep up on you: a plan rising from 16 to 20 a month
          is a 25% increase, whatever the marketing email calls it. Our{" "}
          <Link href="/tools/ai-cost-calculator">AI Subscription Cost Calculator</Link> adds up what those
          plans really cost you each year, and{" "}
          <Link href="/blog/best-free-ai-tools-small-business-2026">our guide to free AI tools for small
          business</Link> shows where you can avoid paying at all. Working out how much of your phone storage
          is actually used? <Link href="/blog/how-to-free-up-storage-android-iphone-2026">This guide</Link>{" "}
          walks through freeing it up.
        </p>
        <h2>Frequently Asked Questions</h2>
        {FAQS.map((f) => (
          <div key={f.question}>
            <h3>{f.question}</h3>
            <p>{f.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
