import type { Metadata } from "next";
import Link from "next/link";
import LabIndex from "@/components/tools/LabIndex";
import { SITE_NAME, SITE_URL } from "@/lib/articles";
import { LAB_TOOLS } from "@/lib/search";

export const metadata: Metadata = {
  title: "The Lab — Free Interactive Tools",
  description:
    "The Lab: 10 free hands-on experiments — AI costs, passwords, QR codes, JSON, tokens and more — plus a free AI tools limits tracker. No sign-up; Lab tools run in your browser.",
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


/** Tool → guide pairings: run the experiment, then read the thinking
 * behind it. Every guide slug below exists in content/. */
const PAIRINGS: { tool: string; toolHref: string; guide: string; guideHref: string }[] = [
  { tool: "Password Strength Checker", toolHref: "/tools/password-strength", guide: "Best free password managers", guideHref: "/blog/best-free-password-managers-2026" },
  { tool: "AI Subscription Cost Calculator", toolHref: "/tools/ai-cost-calculator", guide: "ChatGPT vs Claude vs Gemini", guideHref: "/blog/chatgpt-vs-claude-vs-gemini-2026" },
  { tool: "Free AI tools limits tracker", toolHref: "/free-ai-tools-limits-tracker", guide: "ChatGPT vs Claude vs Gemini", guideHref: "/blog/chatgpt-vs-claude-vs-gemini-2026" },
  { tool: "AI Token Counter", toolHref: "/tools/ai-token-counter", guide: "What is a token in AI?", guideHref: "/blog/what-is-a-token-in-ai-explained" },
  { tool: "Image Compressor", toolHref: "/tools/image-compressor", guide: "JPG vs PNG vs WebP", guideHref: "/blog/jpg-vs-png-vs-webp-which-image-format" },
  { tool: "Word Counter", toolHref: "/tools/word-counter", guide: "Word count vs character count", guideHref: "/blog/word-count-vs-character-count-explained" },
  { tool: "Reading Time Calculator", toolHref: "/tools/reading-time", guide: "Reading speed and reading time explained", guideHref: "/blog/reading-speed-and-reading-time-explained" },
  { tool: "QR Code Generator", toolHref: "/tools/qr-code-generator", guide: "What is a QR code, and how to use one safely", guideHref: "/blog/what-is-a-qr-code-how-to-use-safely" },
  { tool: "JSON Formatter & Validator", toolHref: "/tools/json-formatter", guide: "What is JSON? A beginner's guide", guideHref: "/blog/what-is-json-beginners-guide" },
  { tool: "Colour Contrast Checker", toolHref: "/tools/color-contrast-checker", guide: "What is colour contrast? Readable text guide", guideHref: "/blog/what-is-colour-contrast-readable-text-guide" },
  { tool: "Percentage Calculator", toolHref: "/tools/percentage-calculator", guide: "Percentage change explained, with examples", guideHref: "/blog/percentage-change-explained-with-examples" },
];

export default function ToolsIndexPage() {
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "The Lab — Free Interactive Tools",
    description:
      "10 free browser-only tools: AI costs, passwords, QR codes, JSON, tokens and more.",
    numberOfItems: LAB_TOOLS.length + 1,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Free AI Tools Limits Tracker",
        url: `${SITE_URL}/free-ai-tools-limits-tracker`,
      },
      ...LAB_TOOLS.map((tool, i) => ({
        "@type": "ListItem",
        position: i + 2,
        name: tool.title,
        url: `${SITE_URL}${tool.href}`,
      })),
    ],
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

      <nav aria-label="Start here" className="animate-fade-up mt-7 flex flex-wrap items-center gap-2">
        <Link href="/free-ai-tools-limits-tracker" className="inline-flex min-h-[44px] items-center rounded-full bg-[#111827] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">
          Check free-plan limits first →
        </Link>
        <a href="#pair-a-tool-with-a-guide" className="inline-flex min-h-[44px] items-center rounded-full bg-white px-5 py-2.5 text-sm font-bold text-blue-700 ring-1 ring-slate-200 transition hover:ring-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">
          Pair a tool with a guide
        </a>
        <a href="/feed.xml" className="inline-flex min-h-[44px] items-center rounded-full bg-white px-5 py-2.5 text-sm font-bold text-blue-700 ring-1 ring-slate-200 transition hover:ring-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">
          Follow new guides by RSS
        </a>
      </nav>

      <section aria-labelledby="limits-tracker-heading" className="animate-fade-up relative mt-10 overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#111827] via-[#13233f] to-[#2a1e4f] p-6 shadow-[0_24px_50px_-24px_rgba(17,24,39,0.55)] ring-1 ring-white/10 sm:p-8">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-500 via-violet-400 to-transparent" />
        <p className="relative font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-300">
          Featured reference
        </p>
        <h2 id="limits-tracker-heading" className="font-display relative mt-2.5 text-3xl font-black tracking-tight text-white">
          Free AI tools limits tracker
        </h2>
        <p className="relative mt-2.5 max-w-xl text-sm leading-relaxed text-slate-300">
          Free plans are only free until a limit bites. Use the tracker to
          check what a free tier includes before you rely on it — then
          confirm the current limit on the provider&apos;s own page before
          paying, because free-plan limits change.
        </p>
        <div className="relative mt-5 flex flex-wrap gap-2">
          <Link href="/free-ai-tools-limits-tracker" className="inline-flex min-h-[44px] items-center rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#111827] transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827]">
            Open the limits tracker →
          </Link>
          <Link href="/tools/ai-cost-calculator" className="inline-flex min-h-[44px] items-center rounded-full bg-white/10 px-5 py-2.5 text-sm font-bold text-white ring-1 ring-white/25 transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827]">
            Then total your subscriptions
          </Link>
        </div>
      </section>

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
        <h2 id="pair-a-tool-with-a-guide" className="scroll-mt-24">Pair a tool with a guide</h2>
        <p>
          The tools answer one question each; the guides explain the thinking
          behind it. Run the experiment, then read its paired guide — or read
          first and test what you have learnt.
        </p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {PAIRINGS.map((pair) => (
            <li key={`${pair.toolHref}-${pair.guideHref}`} className="flex flex-col rounded-2xl bg-[#fafbfd] p-4 ring-1 ring-slate-200">
              <Link href={pair.toolHref} className="inline-flex min-h-[44px] items-center font-bold leading-snug text-blue-700 underline decoration-blue-300 decoration-2 underline-offset-4 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
                {pair.tool} →
              </Link>
              <span className="mt-1 text-sm text-slate-600">Then read:</span>
              <Link href={pair.guideHref} className="inline-flex min-h-[44px] items-center font-bold leading-snug text-[#111827] underline decoration-slate-300 decoration-2 underline-offset-4 transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
                {pair.guide}
              </Link>
            </li>
          ))}
        </ul>
        <p>
          Want a tool we do not have yet? Tell us through the <Link href="/contact">contact page</Link> — we
          tell us what would help and we will consider it for The Lab.
        </p>
        <h2>Your next step</h2>
        <p>
          New here? Start with the{" "}
          <Link href="/free-ai-tools-limits-tracker">free AI tools limits tracker</Link>,
          browse the <Link href="/blog">latest guides</Link>, or follow new
          guides by <a href="/feed.xml">RSS</a> — our newsletter has not
          launched yet, so we are not collecting email addresses. Guides you
          save for later live on your <Link href="/saved">saved articles</Link>{" "}
          page, in this browser only.
        </p>
      </div>
    </div>
  );
}
