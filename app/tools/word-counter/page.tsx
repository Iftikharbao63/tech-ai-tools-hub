import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/articles";
import WordCounter from "@/components/tools/WordCounter";

export const metadata: Metadata = {
  title: "Word Counter — Count Words, Characters & Keyword Density",
  description:
    "Count words, characters, sentences and keyword density instantly, with a word-limit helper for essays and posts. Free and private — runs in your browser.",
  alternates: { canonical: `${SITE_URL}/tools/word-counter` },
  openGraph: {
    title: `Word Counter | ${SITE_NAME}`,
    description:
      "Live word, character and sentence counts with keyword density and a word-limit helper. Free, private, and instant.",
    url: `${SITE_URL}/tools/word-counter`,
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
    title: `Word Counter | ${SITE_NAME}`,
    description:
      "Live word, character and sentence counts with keyword density and a word-limit helper. Free, private, and instant.",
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
    question: "What counts as a word?",
    answer:
      "Any run of characters separated by spaces or line breaks — the same way most word processors count. A hyphenated term like “well-known” counts as one word, and a number like “2026” counts as one too.",
  },
  {
    question: "Is my text uploaded anywhere?",
    answer:
      "No. The counter runs entirely in your browser tab: there is no upload, no storage, and no logging. Close the tab and your text is gone, which makes it safe for drafts, essays, and anything else you would rather keep to yourself.",
  },
  {
    question: "How is keyword density calculated?",
    answer:
      "Each meaningful word's occurrences are divided by your total word count and shown as a percentage. Common filler words such as “the”, “and”, and “of” are excluded, so the list shows the words your text is actually about — and any you may be repeating too often.",
  },
  {
    question: "Why do characters with and without spaces differ?",
    answer:
      "Some limits count every character including spaces, as social posts and meta descriptions do; others ignore spaces. The counter shows both so you can check against whichever rule applies to you. The word-limit helper can track either words or characters.",
  },
  {
    question: "How are reading and speaking times estimated?",
    answer:
      "Reading time divides your word count by 200 words per minute, the average adult reading speed this site uses for article reading times. Speaking time uses 130 words per minute, a typical presentation pace. Both are guides, not guarantees — for slow and fast ranges plus a readability estimate, use the Reading Time Calculator in the Lab.",
  },
];

export default function WordCounterPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "The Lab", item: `${SITE_URL}/tools` },
      { "@type": "ListItem", position: 3, name: "Word Counter", item: `${SITE_URL}/tools/word-counter` },
    ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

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
        <span className="text-slate-500">Experiment 05</span>
      </p>
      <h1 className="font-display mt-5 text-balance text-4xl font-black leading-[1.05] tracking-tight text-[#111827] sm:text-5xl">
        Word Counter
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-slate-600">
        Paste an essay, an email, or a social post and get live counts for words, characters, sentences, and
        paragraphs — plus keyword density and a helper for writing to a limit.
      </p>
      <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-slate-600 shadow-sm ring-1 ring-slate-200/80">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
        Last updated: 15 December 2026 · Private by design
      </p>

      <div className="relative mt-10 overflow-hidden rounded-[2rem] bg-white px-5 py-7 pt-8 shadow-[0_24px_55px_-26px_rgba(17,24,39,0.4)] ring-1 ring-slate-200/80 sm:px-9 sm:py-9 sm:pt-10">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400" />
        <WordCounter />
      </div>
      <p className="mt-4 flex items-center gap-2.5 px-1 text-[13px] font-medium text-slate-500">
        <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-blue-600 to-violet-500" />
        Runs entirely in your browser — nothing you type leaves this tab.
      </p>

      <div className="article-body relative mt-8 overflow-hidden rounded-[1.75rem] bg-white px-5 py-7 pt-8 shadow-[0_18px_45px_-24px_rgba(17,24,39,0.35)] ring-1 ring-slate-200/80 sm:px-9 sm:py-9 sm:pt-10">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400" />
        <h2>How this counter works</h2>
        <p>
          Words are counted by splitting your text on spaces and line breaks, the same approach most word
          processors use. Sentences are split on full stops, question marks, and exclamation marks; paragraphs
          are blocks separated by a blank line; lines are rows that contain text. Average word length divides
          the characters inside your words by the word count, and average sentence length divides words by
          sentences. Reading time assumes 200 words per minute and speaking time 130 — the same rates as our{" "}
          <Link href="/tools/reading-time">Reading Time Calculator</Link>, which adds slow and fast speeds and a
          readability estimate if you need them.
        </p>
        <p>
          Keyword density lists your most-used meaningful words after removing common filler words like “the”
          and “and”, with each word&apos;s share of the total. The repeated-phrases list flags two-word
          combinations you use more than once. Both are editing aids, not targets: there is no ideal density,
          only words worth noticing. Everything runs in your browser — your text is never sent, stored, or
          logged.
        </p>
        <p>
          Writing to a limit is easier when the count is visible while you draft. The same idea applies to
          email: our guide on{" "}
          <Link href="/blog/ai-tools-write-better-emails">using AI tools to write better emails</Link> covers
          keeping messages short and clear, and if a document is far too long to count by eye,{" "}
          <Link href="/blog/how-to-summarize-long-documents-with-ai-2026">
            summarising long documents with AI
          </Link>{" "}
          shows how to shrink it honestly.
        </p>
        <h2>Frequently Asked Questions</h2>
        {FAQ.map((item) => (
          <div key={item.question}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
