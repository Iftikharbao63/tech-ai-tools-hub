import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/articles";
import AiTokenCounter from "@/components/tools/AiTokenCounter";

const DESCRIPTION =
  "Estimate how many tokens any text uses, check it against common context windows, and work out API input cost at your own per-million rate. Free, in-browser.";

export const metadata: Metadata = {
  title: "AI Token Counter — Estimate Tokens & API Cost for Any Text",
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/tools/ai-token-counter` },
  openGraph: {
    title: `AI Token Counter — Estimate Tokens & API Cost for Any Text | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: `${SITE_URL}/tools/ai-token-counter`,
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
    title: `AI Token Counter — Estimate Tokens & API Cost for Any Text | ${SITE_NAME}`,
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
    question: "How accurate is this token counter?",
    answer:
      "It is an estimate, not an exact count. Exact token counts require each model's own tokenizer, which differs between providers. This tool assumes roughly 4 characters per token and 0.75 words per token for English and takes the larger of the two estimates, then shows a likely range. For plain English prose that is usually close; code, numbers, URLs, and non-English text split into more tokens, so real counts there can be higher.",
  },
  {
    question: "What is a token, in simple terms?",
    answer:
      "A token is a chunk of text an AI model reads at a time — on average about four characters, or roughly three-quarters of an English word. Short common words are often a single token, while long or unusual words are split into several. Models never see letters or whole words directly; tokens are their unit of reading and writing.",
  },
  {
    question: "Why do tokens affect what I pay?",
    answer:
      "Most AI APIs charge per million tokens, separately for input (what you send) and output (what the model writes back). A long document pasted into every request is billed every time, so estimating tokens before you build helps you predict costs. Enter your provider's current input price in the tool — prices change often, so always check the provider's pricing page.",
  },
  {
    question: "What is a context window, and why does my text need to fit?",
    answer:
      "The context window is the maximum number of tokens a model can consider at once. Your prompt, any pasted documents, the conversation history, and the model's reply all share that space. If the total exceeds the window, the request fails or older content is dropped. The bars in this tool show how much of common context sizes (8K to 1M tokens) your text alone would fill.",
  },
  {
    question: "Does this tool send my text anywhere?",
    answer:
      "No. The estimate runs entirely in your browser — nothing you paste is uploaded, stored, or shared. That makes it safe for drafts and documents you would not want to send to a third-party website, though you should still think before pasting sensitive material into any AI service itself.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "The Lab", item: `${SITE_URL}/tools` },
    { "@type": "ListItem", position: 3, name: "AI Token Counter", item: `${SITE_URL}/tools/ai-token-counter` },
  ],
};

export default function AiTokenCounterPage() {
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
        <span className="text-slate-500">Experiment 10</span>
      </p>
      <h1 className="font-display mt-5 text-balance text-4xl font-black leading-[1.05] tracking-tight text-[#111827] sm:text-5xl">
        AI Token Counter
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-slate-600">
        Paste a prompt or document and estimate how many tokens it uses, how much of a context window it
        fills, and what it would cost to send — before you spend anything.
      </p>
      <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-slate-600 shadow-sm ring-1 ring-slate-200/80">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
        Last updated: 15 December 2026 · Estimates only — exact counts need each model&apos;s tokenizer
      </p>

      <div className="relative mt-10 overflow-hidden rounded-[2rem] bg-white px-5 py-7 pt-8 shadow-[0_24px_55px_-26px_rgba(17,24,39,0.4)] ring-1 ring-slate-200/80 sm:px-9 sm:py-9 sm:pt-10">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400" />
        <AiTokenCounter />
      </div>
      <p className="mt-4 flex items-center gap-2.5 px-1 text-[13px] font-medium text-slate-500">
        <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-blue-600 to-violet-500" />
        Runs entirely in your browser — nothing you type leaves this tab.
      </p>

      <div className="article-body relative mt-8 overflow-hidden rounded-[1.75rem] bg-white px-5 py-7 pt-8 shadow-[0_18px_45px_-24px_rgba(17,24,39,0.35)] ring-1 ring-slate-200/80 sm:px-9 sm:py-9 sm:pt-10">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400" />
        <h2>How this token counter works</h2>
        <p>
          AI models read text in tokens — chunks averaging about four characters, or roughly three-quarters
          of an English word. Exact counts depend on each model&apos;s own tokenizer, so this tool estimates:
          it divides your character count by four, multiplies your word count by 1.33, takes the larger
          figure, and shows a likely range around it. Code, numbers, URLs, and non-English text usually
          tokenize into more pieces than plain English, so treat those estimates as a floor, not a ceiling.
        </p>
        <p>
          The context bars compare your estimate with common context-window sizes, from 8K to 1M tokens,
          shown generically rather than tied to any one model. The cost estimator uses a price per million
          input tokens that you type in — the pre-filled figure is only an example — because provider prices
          change often and we would rather show honest maths than stale price claims. New to prompting? Start
          with our <Link href="/blog/what-is-a-prompt-ai-beginners-guide-2026">beginner&apos;s guide to prompts</Link>,
          compare the big assistants in <Link href="/blog/chatgpt-vs-claude-vs-gemini-2026">ChatGPT vs Claude vs Gemini</Link>,
          and total your subscriptions with the <Link href="/tools/ai-cost-calculator">AI Subscription Cost Calculator</Link>.
        </p>
        <h2>Frequently Asked Questions</h2>
        {FAQS.map((faq) => (
          <div key={faq.question}>
            <h3>{faq.question}</h3>
            <p>{faq.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
