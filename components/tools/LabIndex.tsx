"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { LAB_TOOLS, highlightParts } from "@/lib/search";

type LabTool = {
  href: string;
  name: string;
  experiment: string;
  category: string;
  question: string;
  blurb: string;
  does: string;
  time: string;
};

const CATEGORIES = [
  "All",
  "AI & Writing",
  "Developer",
  "Design",
  "Everyday maths",
  "Security & Privacy",
] as const;

const TOOLS: LabTool[] = [
  {
    href: "/tools/ai-cost-calculator",
    name: "AI Subscription Cost Calculator",
    experiment: "Experiment 01",
    category: "AI & Writing",
    question: "What do my AI subscriptions really add up to?",
    blurb:
      "Pick the AI subscriptions you use — ChatGPT Plus, Claude Pro, Google AI Pro, Perplexity Pro, Midjourney — compare monthly vs annual billing, see each tool's share, and copy a summary.",
    does: "Adds up verified subscription prices and finds the cheapest billing choice",
    time: "About 1 minute",
  },
  {
    href: "/tools/password-strength",
    name: "Password Strength Checker",
    experiment: "Experiment 02",
    category: "Security & Privacy",
    question: "Would my password survive a real attack?",
    blurb:
      "Type a password for an honest score, entropy estimate, and checklist — or generate a strong random passphrase locally.",
    does: "Scores a password, explains entropy, and generates random passphrases",
    time: "About 1 minute",
  },
  {
    href: "/tools/reading-time",
    name: "Reading Time Calculator",
    experiment: "Experiment 03",
    category: "AI & Writing",
    question: "How long will this actually take to read?",
    blurb:
      "Paste any text for reading, speaking, and skimming times, a readability estimate, and its most-repeated meaningful words.",
    does: "Counts words and estimates reading time, readability, and repetition",
    time: "Under 1 minute",
  },
  {
    href: "/tools/image-compressor",
    name: "Image Compressor",
    experiment: "Experiment 04",
    category: "Design",
    question: "How small can this image get?",
    blurb:
      "Drop in a photo or screenshot, choose quality, max width, and format (JPEG, WebP, or PNG), compare before/after sizes, and download — no upload, ever.",
    does: "Compresses and resizes images locally with the Canvas API",
    time: "Under 1 minute",
  },
  {
    href: "/tools/word-counter",
    name: "Word Counter",
    experiment: "Experiment 05",
    category: "AI & Writing",
    question: "How long is this, really — and what do I keep repeating?",
    blurb:
      "Count words, characters, and sentences as you type, check keyword density, and measure your text against a word limit for essays and posts.",
    does: "Counts words and characters, finds repeated keywords, checks word limits",
    time: "Under 1 minute",
  },
  {
    href: "/tools/qr-code-generator",
    name: "QR Code Generator",
    experiment: "Experiment 06",
    category: "Security & Privacy",
    question: "Can I share this with one scan — without a tracking service?",
    blurb:
      "Make QR codes for links, Wi-Fi networks, email, and phone numbers. No sign-up, no expiry, and nothing is uploaded — the code is drawn in your browser.",
    does: "Generates downloadable QR codes for links, Wi-Fi, email, and phone",
    time: "Under 1 minute",
  },
  {
    href: "/tools/json-formatter",
    name: "JSON Formatter & Validator",
    experiment: "Experiment 07",
    category: "Developer",
    question: "Where exactly is this JSON broken?",
    blurb:
      "Format, minify, validate, and sort JSON with live error line and column, syntax highlighting, and copy or download — nothing is uploaded.",
    does: "Formats and validates JSON, pinpointing errors by line and column",
    time: "Under 1 minute",
  },
  {
    href: "/tools/color-contrast-checker",
    name: "Color Contrast Checker",
    experiment: "Experiment 08",
    category: "Design",
    question: "Can everyone actually read this colour pairing?",
    blurb:
      "Check text and background colours against WCAG AA and AAA contrast ratios, preview them live, and get the nearest shade that passes.",
    does: "Measures WCAG contrast ratios and suggests the nearest passing shade",
    time: "Under 1 minute",
  },
  {
    href: "/tools/percentage-calculator",
    name: "Percentage Calculator",
    experiment: "Experiment 09",
    category: "Everyday maths",
    question: "What is that discount, tip, or change in plain numbers?",
    blurb:
      "Percent of a number, percentage increase and decrease, discounts, and tips with bill splitting — every formula shown, all in your browser.",
    does: "Works out percentages, discounts, and tips with the formulas shown",
    time: "Under 1 minute",
  },
  {
    href: "/tools/ai-token-counter",
    name: "AI Token Counter",
    experiment: "Experiment 10",
    category: "AI & Writing",
    question: "How many tokens is this — and what would it cost?",
    blurb:
      "Estimate how many tokens any text uses, check it against common context windows, and work out API input cost at your own per-million rate.",
    does: "Estimates token counts, context-window fit, and API input cost",
    time: "Under 1 minute",
  },
];

export default function LabIndex() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [recent, setRecent] = useState<LabTool[]>([]);
  const searchRef = useRef<HTMLInputElement>(null);

  // "/" focuses the Lab search (unless already typing somewhere).
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const typing =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        target?.isContentEditable;
      if (typing) return;
      e.preventDefault();
      searchRef.current?.focus();
      searchRef.current?.select();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("recent-tools");
      if (!raw) return;
      const hrefs = JSON.parse(raw) as unknown;
      if (!Array.isArray(hrefs)) return;
      const tools = hrefs
        .filter((h): h is string => typeof h === "string")
        .map((h) => TOOLS.find((t) => t.href === h))
        .filter((t): t is LabTool => Boolean(t))
        .slice(0, 3);
      setRecent(tools);
    } catch {
      /* localStorage unavailable — recently-used strip simply stays hidden */
    }
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      if (category !== "All" && tool.category !== category) return false;
      if (!q) return true;
      const tags =
        LAB_TOOLS.find((t) => t.href === tool.href)?.tags.join(" ") ?? "";
      const haystack =
        `${tool.name} ${tool.question} ${tool.blurb} ${tool.does} ${tool.category} ${tags}`.toLowerCase();
      return q.split(/\s+/).every((term) => haystack.includes(term));
    });
  }, [query, category]);

  return (
    <div>
      {recent.length > 0 && (
        <div className="animate-fade-up mt-8 rounded-[1.5rem] bg-[#111827] p-5 ring-1 ring-slate-900/10 sm:p-6">
          <p className="font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-300">
            Recently used
          </p>
          <ul className="mt-3 flex flex-wrap gap-2.5">
            {recent.map((tool) => (
              <li key={tool.href}>
                <Link
                  href={tool.href}
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white ring-1 ring-white/15 transition duration-200 hover:-translate-y-px hover:bg-white/20 active:scale-95 motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  {tool.name}
                  <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-8">
        <label htmlFor="lab-search" className="sr-only">
          Search the Lab experiments
        </label>
        <div className="relative">
          <input
            id="lab-search"
            ref={searchRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setQuery("");
                e.currentTarget.blur();
              }
            }}
            placeholder="Search experiments — try “password”, “QR”, “tokens”…"
            className="min-h-[48px] w-full rounded-full bg-white py-3 pl-5 pr-14 [&::-webkit-search-cancel-button]:hidden text-base text-slate-800 shadow-sm ring-1 ring-slate-200/80 transition duration-300 ease-out focus:scale-[1.01] focus:shadow-[0_14px_36px_-16px_rgb(37_99_235/0.45)] focus:outline-none focus:ring-2 focus:ring-blue-600 motion-reduce:transform-none"
          />
          {query ? (
            <button
              type="button"
              aria-label="Clear Lab search"
              title="Clear search"
              onClick={() => {
                setQuery("");
                searchRef.current?.focus();
              }}
              className="animate-scale-in absolute right-1.5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-lg leading-none text-slate-600 transition duration-200 hover:bg-blue-50 active:scale-90 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <span aria-hidden="true">×</span>
            </button>
          ) : (
            <kbd
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 rounded-md bg-slate-100 px-2 py-1 font-mono text-[13px] font-bold text-slate-600 ring-1 ring-slate-200 sm:block"
            >
              /
            </kbd>
          )}
        </div>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter experiments by category">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            const count =
              cat === "All" ? TOOLS.length : TOOLS.filter((t) => t.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(cat)}
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold transition duration-200 hover:-translate-y-px active:scale-95 motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
                  active
                    ? "bg-[#111827] text-white shadow-md shadow-slate-900/15"
                    : "bg-white text-slate-700 ring-1 ring-slate-200/80 hover:ring-blue-300"
                }`}
              >
                {cat}
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[13px] font-bold ${
                    active ? "bg-white/15 text-blue-200" : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
        <p aria-live="polite" className="mt-4 text-sm font-semibold text-slate-600">
          {visible.length === TOOLS.length
            ? `Showing all ${TOOLS.length} experiments`
            : `Showing ${visible.length} of ${TOOLS.length} experiments`}
        </p>
      </div>

      {visible.length === 0 ? (
        <div className="animate-scale-in mt-6 rounded-[1.75rem] bg-white p-8 text-center shadow-[0_18px_45px_-24px_rgba(17,24,39,0.35)] ring-1 ring-slate-200/80">
          <p className="font-display text-xl font-black text-[#111827]">No experiment matches that yet</p>
          <p className="mx-auto mt-2 max-w-md text-base leading-relaxed text-slate-600">
            Try a shorter search, or clear the filter to see all {TOOLS.length} experiments.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
              // This empty-state button unmounts once results return;
              // move focus to the search input instead of <body>.
              searchRef.current?.focus();
            }}
            className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-[#111827] px-5 py-2.5 text-sm font-bold text-white transition duration-200 hover:-translate-y-px hover:bg-blue-700 active:scale-95 motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Show all experiments
          </button>
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          {visible.map((tool, i) => (
            <article
              key={tool.href}
              style={{ animationDelay: `${Math.min(i, 6) * 60}ms` }}
              className="group animate-fade-up relative overflow-hidden rounded-[1.75rem] bg-white p-6 pt-7 shadow-[0_18px_45px_-24px_rgba(17,24,39,0.35)] ring-1 ring-slate-200/80 transition duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_28px_60px_-24px_rgba(37,99,235,0.45)] hover:ring-blue-200 motion-reduce:transform-none sm:p-8 sm:pt-9"
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-75 bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400 transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transform-none" />
              <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5">
                <span className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-700">{tool.experiment}</span>
                  <span className="rounded-full bg-blue-50 px-2.5 py-1 font-mono text-[13px] font-bold uppercase tracking-[0.12em] text-blue-700 ring-1 ring-blue-100">
                    {tool.category}
                  </span>
                </span>
                <span className="font-display text-right text-[15px] font-bold italic text-slate-500">{tool.question}</span>
              </p>
              <h2 className="font-display mt-3 text-2xl font-black leading-snug tracking-tight text-[#111827] sm:text-[1.7rem]">
                <Link href={tool.href} className="-my-2 inline-flex min-h-[44px] items-center rounded transition group-hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">
                  <span>{query.trim()
                    ? highlightParts(tool.name, query).map((part, i) =>
                        part.match ? (
                          <mark key={i} className="rounded bg-blue-100 px-0.5 text-inherit">
                            {part.text}
                          </mark>
                        ) : (
                          <span key={i}>{part.text}</span>
                        ),
                      )
                    : tool.name}</span>
                </Link>
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-slate-600">{tool.blurb}</p>
              <dl className="mt-5 grid gap-2.5 text-sm sm:grid-cols-3">
                <div className="rounded-2xl bg-[#FAFBFD] px-3.5 py-3 ring-1 ring-slate-200/80">
                  <dt className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-blue-700">What it does</dt>
                  <dd className="mt-1 font-semibold leading-snug text-slate-700">{tool.does}</dd>
                </div>
                <div className="rounded-2xl bg-[#FAFBFD] px-3.5 py-3 ring-1 ring-slate-200/80">
                  <dt className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-blue-700">Privacy</dt>
                  <dd className="mt-1 font-semibold leading-snug text-slate-700">Runs in your browser; nothing typed leaves this tab</dd>
                </div>
                <div className="rounded-2xl bg-[#FAFBFD] px-3.5 py-3 ring-1 ring-slate-200/80">
                  <dt className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-blue-700">Time to use</dt>
                  <dd className="mt-1 font-semibold leading-snug text-slate-700">{tool.time}</dd>
                </div>
              </dl>
              <Link
                href={tool.href}
                className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#111827] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-slate-900/15 transition duration-200 group-hover:bg-blue-700 active:scale-95 motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Run the experiment
                <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none">→</span>
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
