import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/articles";
import ReadingTimeCalculator from "@/components/tools/ReadingTimeCalculator";

export const metadata: Metadata = {
  title: "Reading Time Calculator",
  description:
    "Paste any text and see its word count and reading time at 200 words per minute, plus slower and faster reading speeds. Free, private, and instant.",
  alternates: { canonical: `${SITE_URL}/tools/reading-time` },
  openGraph: {
    title: `Reading Time Calculator | ${SITE_NAME}`,
    description:
      "Paste text and get its word count and reading time at 200 words per minute. Free, private, and instant.",
    url: `${SITE_URL}/tools/reading-time`,
    type: "website",
  },
};

export default function ReadingTimePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2563EB]">
        <Link href="/tools" className="hover:underline">The Lab</Link> · Experiment 03
      </p>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
        Reading Time Calculator
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-600">
        Paste any text — an article, an essay, an email — and find out how long it takes to read. The calculator
        counts your words and converts them at 200 words per minute, the average adult reading speed.
      </p>
      <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-xs font-semibold text-slate-600 shadow-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
        Last updated: 11 December 2026
      </p>

      <div className="mt-8 rounded-2xl border border-[#E5E7EB] bg-white px-5 py-6 shadow-sm sm:px-8 sm:py-8">
        <ReadingTimeCalculator />
      </div>

      <div className="article-body mt-8 rounded-2xl border border-[#E5E7EB] bg-white px-5 py-6 shadow-sm sm:px-8 sm:py-8">
        <h2>How this calculator works</h2>
        <p>
          The calculator splits your text into words and divides by the reading speed: reading time = words ÷
          words per minute. At 200 words per minute, 1,000 words takes 5 minutes. It also shows the time for a
          slow reader (150 words per minute) and a fast reader (250 words per minute), plus character, sentence,
          and paragraph counts. Everything runs in your browser — your text is never sent, stored, or logged.
        </p>
        <h2>Frequently asked questions</h2>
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
