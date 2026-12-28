import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/articles";
import {
  FREE_PLAN_LIMITS,
  LIMITS_TRACKER_LAST_CHECKED,
} from "@/lib/limits-tracker";

export const metadata: Metadata = {
  title: "Free AI Tools Limits Tracker — Verified Free-Plan Limits",
  description:
    "What do free AI plans actually allow? Verified free-plan limits for ChatGPT, Claude, Gemini, Perplexity, Notion AI, Otter, Grammarly, Canva, CapCut and more — checked on official pricing and help pages, with reset periods and source links.",
  alternates: { canonical: `${SITE_URL}/free-ai-tools-limits-tracker` },
  openGraph: {
    title: `Free AI Tools Limits Tracker — Verified Free-Plan Limits | ${SITE_NAME}`,
    description:
      "Free-plan limits for 12 AI tools, checked on the vendors' own pricing and help pages: the limit, when it resets, watermark and credit catches, and a source link for every row.",
    url: `${SITE_URL}/free-ai-tools-limits-tracker`,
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
    title: `Free AI Tools Limits Tracker — Verified Free-Plan Limits | ${SITE_NAME}`,
    description:
      "Free-plan limits for 12 AI tools, checked on the vendors' own pricing and help pages: the limit, when it resets, watermark and credit catches, and a source link for every row.",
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
    question: "How were these free-plan limits verified?",
    answer:
      "Each row was checked on 23 December 2026 against the vendor's own pricing or help page, linked in the Source column. If the official page does not publish a number, the tracker says so instead of repeating a figure from a third-party site.",
  },
  {
    question: "Why do ChatGPT, Claude and Gemini not show a message count?",
    answer:
      "Because their official pages do not publish one. ChatGPT describes everyday text chats as unlimited subject to safeguards, with separate limits on tools such as image generation and uploads. Claude and Gemini both use usage allowances that reset every five hours with a weekly limit on top, and how much fits in an allowance depends on the model, chat length and features used.",
  },
  {
    question: "How often is this tracker updated?",
    answer:
      "We re-check every source link at least once a month, and sooner when a vendor announces a plan change. The Last checked date on each row shows when that row was last verified, so you can judge how fresh it is before you rely on it.",
  },
  {
    question: "Do free-plan limits differ by country or account?",
    answer:
      "They can. Vendors vary features, allowances and prices by region, platform and account age, and some limits tighten at busy times. Treat this tracker as the published position on the date shown, and check your own account for the limit that applies to you.",
  },
  {
    question: "Which free plan is the most generous?",
    answer:
      "It depends on the job. For everyday text chat, ChatGPT's free plan is the least metered. For meetings, Otter gives a clear monthly minute allowance while Fireflies trades storage for transcription volume. For writing, Grammarly's 100 AI prompts a month sit on top of its grammar checks. The honest answer is to match the limit to the task you actually repeat.",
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
    {
      "@type": "ListItem",
      position: 2,
      name: "Free AI Tools Limits Tracker",
      item: `${SITE_URL}/free-ai-tools-limits-tracker`,
    },
  ],
};

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Free AI Tools Limits Tracker",
  description:
    "Verified free-plan limits for 12 AI tools, checked on official pricing and help pages.",
  numberOfItems: FREE_PLAN_LIMITS.length,
  itemListElement: FREE_PLAN_LIMITS.map((row, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: `${row.tool} free plan limit`,
    url: row.sourceUrl,
  })),
};

export default function FreeAiToolsLimitsTrackerPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(itemListJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mx-auto max-w-3xl">
        <p className="animate-fade-up flex items-center gap-2.5 font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-700">
          <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-blue-600" />
          Flagship tracker
          <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-blue-600 to-violet-400" />
          <span className="text-slate-500">{FREE_PLAN_LIMITS.length} tools</span>
        </p>
        <h1
          style={{ animationDelay: "60ms" }}
          className="font-display animate-fade-up mt-5 text-balance text-5xl font-black leading-[1.02] tracking-tight text-[#111827] sm:text-6xl"
        >
          Free AI Tools Limits Tracker
        </h1>
        <p
          style={{ animationDelay: "120ms" }}
          className="animate-fade-up mt-5 text-lg leading-relaxed text-slate-600"
        >
          “Free” can mean unlimited chat, three deep searches a day, 300 meeting
          minutes a month, or a trial that never refills. This tracker records
          what each free plan actually allows — the limit, when it resets, and
          the watermark or credit catch — taken from the vendor&apos;s own
          pricing or help page, never from a round-up site.
        </p>
        <p
          style={{ animationDelay: "180ms" }}
          className="animate-fade-up mt-5 inline-flex flex-wrap items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-slate-600 shadow-sm ring-1 ring-slate-200/80"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
          Last checked: {LIMITS_TRACKER_LAST_CHECKED} · Official sources only
        </p>
      </div>

      <div className="animate-fade-up relative mt-10 overflow-hidden rounded-[1.75rem] bg-white shadow-[0_24px_55px_-26px_rgba(17,24,39,0.4)] ring-1 ring-slate-200/80">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400"
        />
        <p className="flex items-center gap-2.5 px-5 pt-4 text-[13px] font-medium text-slate-600 sm:hidden">
          <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-blue-600 to-violet-500" />
          Swipe the table sideways — the tool name stays pinned, and every column is kept.
        </p>
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Free-plan limits table, scrollable">
          <table className="w-full min-w-[62rem] border-collapse text-left text-[15px] leading-relaxed">
            <caption className="sr-only">
              Verified free-plan limits for {FREE_PLAN_LIMITS.length} AI tools,
              checked {LIMITS_TRACKER_LAST_CHECKED} on official pricing and
              help pages
            </caption>
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-slate-600">
                <th scope="col" className="sticky left-0 z-10 bg-slate-50 px-5 py-4 shadow-[8px_0_12px_-8px_rgba(17,24,39,0.25)]">Tool</th>
                <th scope="col" className="px-5 py-4">Free limit</th>
                <th scope="col" className="px-5 py-4">Reset period</th>
                <th scope="col" className="px-5 py-4">Watermark / credit notes</th>
                <th scope="col" className="px-5 py-4">Source</th>
                <th scope="col" className="px-5 py-4">Last checked</th>
              </tr>
            </thead>
            <tbody>
              {FREE_PLAN_LIMITS.map((row) => (
                <tr
                  key={row.tool}
                  className="group border-b border-slate-100 align-top transition-colors last:border-b-0 hover:bg-blue-50/40"
                >
                  {/* Sticky cell needs its own bg; match the row's
                      hover tint (blue-50/40 over white) on group-hover
                      so the pinned column doesn't stay white. */}
                  <th scope="row" className="sticky left-0 z-10 bg-white px-5 py-5 shadow-[8px_0_12px_-8px_rgba(17,24,39,0.25)] transition-colors group-hover:bg-[#f7fbff]">
                    <span className="font-display text-[17px] font-black tracking-tight text-[#111827]">
                      {row.tool}
                    </span>
                    <span className="mt-1 block text-[13px] font-semibold text-blue-700">
                      {row.category}
                    </span>
                  </th>
                  <td className="max-w-[22rem] px-5 py-5 text-slate-600">{row.freeLimit}</td>
                  <td className="max-w-[14rem] px-5 py-5 font-medium text-slate-700">
                    {row.resetPeriod}
                  </td>
                  <td className="max-w-[20rem] px-5 py-5 text-slate-600">{row.notes}</td>
                  <td className="px-5 py-5">
                    <a
                      href={row.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${row.tool}: ${row.sourceLabel} (opens in new tab)`}
                      className="inline-flex min-h-[44px] items-center font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 transition hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      {row.sourceLabel}
                    </a>
                  </td>
                  <td className="whitespace-nowrap px-5 py-5 text-slate-500">
                    {row.lastChecked}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="mt-4 hidden items-center gap-2.5 px-1 text-[13px] font-medium text-slate-500 sm:flex">
        <span
          aria-hidden="true"
          className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-blue-600 to-violet-500"
        />
        Scroll the table sideways if it does not fit — every column is kept, nothing is hidden.
      </p>

      <div className="article-body animate-fade-up relative mt-10 overflow-hidden rounded-[1.75rem] bg-white px-5 py-7 pt-8 shadow-[0_18px_45px_-24px_rgba(17,24,39,0.35)] ring-1 ring-slate-200/80 sm:px-9 sm:py-9 sm:pt-10">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400"
        />
        <h2>How we check each limit</h2>
        <p>
          Every row starts on the vendor&apos;s own pricing or help page — the
          exact page is linked in the Source column. We record the limit in
          the vendor&apos;s own terms, note when it resets, and flag the
          catches that only appear in the small print: lifetime allowances
          that look monthly, storage caps that never refill, and premium
          assets that watermark an otherwise free export.
        </p>
        <p>
          Where the official page does not publish a number, we say{" "}
          <strong>“not stated on official page”</strong> rather than filling
          the gap. That is deliberate: several large vendors now meter usage
          by compute rather than by messages, so any exact daily count you
          see elsewhere is either a test result from one account or a guess.
          A tracker that invents precision would be worse than one that admits
          the limit is unpublished.
        </p>
        <h2>How often this page is updated</h2>
        <p>
          We re-check every source link at least once a month, and sooner when
          a vendor announces a plan change. Each row carries its own Last
          checked date, so a row verified this week never borrows freshness
          from a row verified last month. If you spot a limit that has
          changed, tell us through the <Link href="/contact">contact page</Link>{" "}
          and we will re-verify it against the official page.
        </p>
        <h2>The honest limits of this tracker</h2>
        <ul>
          <li>
            <strong>Limits move without notice.</strong> Vendors can tighten
            free allowances at busy times or change them by region, platform
            and account age. The date on each row is part of the fact.
          </li>
          <li>
            <strong>“Unlimited” usually has an asterisk.</strong> Fair-use
            rules, abuse safeguards and storage caps sit behind most
            unlimited claims — the notes column points at the one that
            matters for each tool.
          </li>
          <li>
            <strong>Free is not always a plan.</strong> Notion AI on the free
            tier is a trial that does not refill, which is a different thing
            from a monthly allowance. We label trials as trials.
          </li>
          <li>
            <strong>We do not test every account type.</strong> Student,
            education, non-profit and team plans often carry different
            limits; this tracker covers the standard individual free plan.
          </li>
        </ul>
        <h2>Reading the table like an expert</h2>
        <p>
          The reset period matters as much as the headline number. A limit
          that refills every five hours (Claude, Gemini) suits short bursts
          through the day; a monthly allowance (Otter&apos;s minutes,
          Grammarly&apos;s prompts) suits planned work; and a standing cap
          (Fireflies storage, Todoist projects, Canva storage) never refills
          at all — you free up space by deleting or archiving. Before paying
          for any of these tools, total what you already spend with our{" "}
          <Link href="/tools/ai-cost-calculator">AI Subscription Cost Calculator</Link>,
          and check how much text you are really sending with the{" "}
          <Link href="/tools/ai-token-counter">AI Token Counter</Link> and{" "}
          <Link href="/tools/word-counter">Word Counter</Link> in{" "}
          <Link href="/tools">The Lab</Link>.
        </p>
        <h2>Pair the tracker with a guide</h2>
        <p>
          Choosing between the big assistants? Start with{" "}
          <Link href="/blog/chatgpt-vs-claude-vs-gemini-2026">
            ChatGPT vs Claude vs Gemini
          </Link>{" "}
          and our{" "}
          <Link href="/blog/how-to-use-google-gemini-everyday-tasks-beginners-guide">
            Gemini beginner&apos;s guide
          </Link>
          . For work, see{" "}
          <Link href="/blog/best-free-ai-tools-productivity-2026">
            the best free AI tools for productivity
          </Link>
          ,{" "}
          <Link href="/blog/free-ai-tools-for-office-work">
            free AI tools for office work
          </Link>{" "}
          and{" "}
          <Link href="/blog/how-to-use-notion-ai-productivity-2026">
            how to use Notion AI for productivity
          </Link>
          . Recording meetings? Compare{" "}
          <Link href="/blog/best-free-ai-meeting-assistants-2026">
            free AI meeting assistants
          </Link>{" "}
          and{" "}
          <Link href="/blog/best-free-ai-transcription-tools-2026">
            free AI transcription tools
          </Link>
          . Writing and editing? Read{" "}
          <Link href="/blog/free-grammar-checkers-compared-honest-limits">
            free grammar checkers compared, with honest limits
          </Link>{" "}
          and{" "}
          <Link href="/blog/best-free-video-editing-software-2026">
            the best free video editing software
          </Link>
          .
        </p>
        <h2>Frequently asked questions</h2>
        {FAQ.map((f) => (
          <p key={f.question}>
            <strong>{f.question}</strong> {f.answer}
          </p>
        ))}
      </div>
    </div>
  );
}
