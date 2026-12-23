import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/articles";
import ReadingTimeCalculator from "@/components/tools/ReadingTimeCalculator";

export const metadata: Metadata = {
  title: "Reading Time Calculator — Reading, Speaking & Skimming",
  description:
    "Paste any text and see reading, speaking, and skimming times, a Flesch readability estimate, and most-repeated words. Free, private, and instant.",
  alternates: { canonical: `${SITE_URL}/tools/reading-time` },
  openGraph: {
    title: `Reading Time Calculator — Reading, Speaking & Skimming | ${SITE_NAME}`,
    description:
      "Paste text and get reading, speaking, and skimming times plus readability. Free, private, and instant.",
    url: `${SITE_URL}/tools/reading-time`,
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
    title: `Reading Time Calculator — Reading, Speaking & Skimming | ${SITE_NAME}`,
    description: "Paste text and get reading, speaking, and skimming times plus readability. Free, private, and instant.",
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
    question: "Why 200 words per minute?",
    answer:
      "It is the commonly used average adult reading speed for ordinary prose, and it is the same rate this site uses for the reading time shown on every article. It is an average, not a rule — dense or technical writing takes longer.",
  },
  {
    question: "How accurate is the result?",
    answer:
      "It is a guide. Real reading time depends on the person, the subject, and how carefully you read. Skimming a familiar topic is faster; studying a manual is slower. Use the slow and fast speeds on the page to get a realistic range.",
  },
  {
    question: "How long does a text take to speak aloud?",
    answer:
      "Speaking is slower than silent reading. This calculator uses 130 words per minute for speaking, so a 650-word script takes about 5 minutes to say. Pause for emphasis or questions and it will take longer — treat the figure as a floor, not a promise.",
  },
  {
    question: "What does the readability score mean?",
    answer:
      "It is a Flesch Reading Ease estimate worked out from sentence length and syllables per word, with the formula shown on the page. Higher means plainer, easier text. It measures surface features only — it cannot tell whether the writing is clear, accurate or interesting.",
  },
  {
    question: "What counts as a word?",
    answer:
      "Any run of characters separated by spaces or line breaks. The calculator counts words the same way most word processors do.",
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
    { "@type": "ListItem", position: 3, name: "Reading Time Calculator", item: `${SITE_URL}/tools/reading-time` },
  ],
};

export default function ReadingTimePage() {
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
        <span className="text-slate-500">Experiment 03</span>
      </p>
      <h1 className="font-display mt-5 text-balance text-4xl font-black leading-[1.05] tracking-tight text-[#111827] sm:text-5xl">
        Reading Time Calculator
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-slate-600">
        Paste any text — an article, an essay, an email — and find out how long it takes to read, speak aloud, or
        skim. You also get a transparent readability estimate and the meaningful words you repeat most.
      </p>
      <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-slate-600 shadow-sm ring-1 ring-slate-200/80">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
        Last updated: 12 December 2026
      </p>

      <div className="relative mt-10 overflow-hidden rounded-[2rem] bg-white px-5 py-7 pt-8 shadow-[0_24px_55px_-26px_rgba(17,24,39,0.4)] ring-1 ring-slate-200/80 sm:px-9 sm:py-9 sm:pt-10">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400" />
        <ReadingTimeCalculator />
      </div>
      <p className="mt-4 flex items-center gap-2.5 px-1 text-[13px] font-medium text-slate-500">
        <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-blue-600 to-violet-500" />
        Runs entirely in your browser — nothing you type leaves this tab.
      </p>

      <div className="article-body relative mt-8 overflow-hidden rounded-[1.75rem] bg-white px-5 py-7 pt-8 shadow-[0_18px_45px_-24px_rgba(17,24,39,0.35)] ring-1 ring-slate-200/80 sm:px-9 sm:py-9 sm:pt-10">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400" />
        <h2>How this calculator works</h2>
        <p>
          The calculator splits your text into words and divides by the chosen speed: time = words ÷ words per
          minute. At 200 words per minute, 1,000 words takes 5 minutes to read; speaking uses 130 words per minute
          and skimming about 400. It also estimates Flesch Reading Ease from sentence length and syllables per word,
          showing the formula and inputs, and lists repeated meaningful words after excluding common filler words.
          Everything runs in your browser — your text is never sent, stored, or logged.
        </p>
        <p>
          Need the raw counts first? The{" "}
          <Link href="/tools/word-counter">Word Counter</Link> adds keyword
          density and a word-limit helper. Writing the text itself? Our guides
          to{" "}
          <Link href="/blog/ai-tools-write-better-emails">using AI tools to write better emails</Link>{" "}
          and{" "}
          <Link href="/blog/how-to-summarize-long-documents-with-ai-2026">summarising long documents with AI</Link>{" "}
          cover the drafting side.
        </p>
        <h2>Frequently asked questions</h2>
        <p>
          <strong>How long does a text take to speak aloud?</strong> Speaking is
          slower than silent reading. This calculator uses 130 words per
          minute for speaking, so a 650-word script takes about 5 minutes to
          say. Pause for emphasis or questions and it will take longer — treat
          the figure as a floor, not a promise.
        </p>
        <p>
          <strong>What does the readability score mean?</strong> It is a Flesch
          Reading Ease estimate worked out from sentence length and syllables
          per word, with the formula shown on the page. Higher means plainer,
          easier text. It measures surface features only — it cannot tell
          whether the writing is clear, accurate or interesting.
        </p>
        <p>
          <strong>Why 200 words per minute?</strong> It is the commonly used average adult reading speed for
          ordinary prose, and it is the same rate this site uses for the reading time shown on every article. It
          is an average, not a rule — dense or technical writing takes longer.
        </p>
        <p>
          <strong>How accurate is the result?</strong> It is a guide. Real reading time depends on the person,
          the subject, and how carefully you read. Skimming a familiar topic is faster; studying a manual is
          slower. Use the slow and fast speeds on the page to get a realistic range.
        </p>
        <p>
          <strong>What counts as a word?</strong> Any run of characters separated by spaces or line breaks. The
          calculator counts words the same way most word processors do.
        </p>
      </div>
    </div>
  );
}
