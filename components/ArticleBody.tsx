"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LAB_TOOLS } from "@/lib/search";
import type { TocItem } from "@/lib/articles";

/**
 * Renders the pre-rendered article HTML, with a scroll-based reading
 * progress bar, text-size control, bookmark, and optional dark reading
 * mode.
 *
 * Dark mode is session-only (sessionStorage). Text size and bookmarks
 * persist in localStorage on this device only — no account, no server,
 * no cookies, no tracking. Defaults are always light mode, default size.
 */
type TextSize = "small" | "default" | "large";
const TEXT_SCALES: Record<TextSize, number> = {
  small: 0.92,
  default: 1,
  large: 1.13,
};
const SAVED_KEY = "saved-articles";

type SavedArticle = { slug: string; title: string; savedAt: string };

function readSaved(): SavedArticle[] {
  try {
    const raw = localStorage.getItem(SAVED_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed.filter(
          (a): a is SavedArticle =>
            typeof a === "object" && a !== null && "slug" in a && "title" in a,
        )
      : [];
  } catch {
    return [];
  }
}


/** Pick 3 Lab tools relevant to this article by slug/title keywords,
 *  falling back to popular tools. Honest, free, browser-only tools. */
const TOOL_KEYWORDS: Record<string, string[]> = {
  "/tools/password-strength": ["password", "security", "two-factor", "2fa", "passkey", "phishing", "privacy", "vpn", "encryption", "extension", "permissions", "breach", "mfa", "scam", "fake"],
  "/tools/ai-cost-calculator": ["chatgpt", "claude", "gemini", "subscription", "cost", "pricing", "plans"],
  "/tools/reading-time": ["reading", "summarize", "document", "writing", "student", "essay", "notion", "template", "transcript", "lesson", "teacher", "speaking"],
  "/tools/image-compressor": ["image", "photo", "jpg", "png", "webp", "screenshot", "compress"],
  "/tools/word-counter": ["word", "writing", "essay", "grammar", "character", "resume", "email", "notion", "template", "transcription", "transcript", "speech", "audio", "meeting", "interview", "teacher", "lesson"],
  "/tools/qr-code-generator": ["qr", "wifi", "wi-fi"],
  "/tools/json-formatter": ["json", "api", "developer", "csv", "spreadsheet"],
  "/tools/color-contrast-checker": ["color", "colour", "contrast", "accessibility", "design", "readable"],
  "/tools/percentage-calculator": ["percentage", "discount", "budget", "expenses", "spreadsheet", "review", "rating", "star", "shopping"],
  "/tools/ai-token-counter": ["token", "prompt", "llm", "ai-agent", "chatgpt", "claude", "hallucination", "context-window"],
};
const FALLBACK_TOOLS = ["/tools/word-counter", "/tools/password-strength", "/tools/qr-code-generator"];

function relevantTools(slug: string, title: string, context = "") {
  // Whole-token matching: "word" must not match "password", nor
  // "safe" match "safely". Hyphenated keywords ("two-factor") match
  // when every part is present as a token; a trailing plural "s"
  // on a token still counts ("passwords" matches "password").
  const tokens = new Set(
    `${slug} ${title} ${context}`.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean),
  );
  const hasToken = (t: string) => tokens.has(t) || tokens.has(`${t}s`);
  const scored = LAB_TOOLS.map((tool) => ({
    tool,
    score: (TOOL_KEYWORDS[tool.href] ?? []).filter((k) =>
      k.split("-").every(hasToken),
    ).length,
  })).sort((a, b) => b.score - a.score);
  const picked = scored.filter((x) => x.score > 0).map((x) => x.tool);
  // Only pad with generic tools when nothing matched at all; with 1-2
  // real matches, showing just those (plus "See all 10" below) is
  // more honest than filling the row with irrelevant cards.
  if (picked.length === 0) {
    for (const href of FALLBACK_TOOLS) {
      const t = LAB_TOOLS.find((x) => x.href === href);
      if (t) picked.push(t);
    }
  }
  return picked.slice(0, 3);
}

export function ArticleBody({
  html,
  slug,
  title,
  readingTime,
  context = "",
}: {
  html: string;
  slug: string;
  title: string;
  readingTime: number;
  /** Category + tags + excerpt, for relevant-tool matching. */
  context?: string;
}) {
  const [progress, setProgress] = useState(0);
  const [dark, setDark] = useState(false);
  const [textSize, setTextSize] = useState<TextSize>("default");
  const [saved, setSaved] = useState(false);
  const [saveStatus, setSaveStatus] = useState("");
  const toolbarRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const prefetchedRef = useRef<Set<string>>(new Set());

  /* In-article links come from markdown HTML (dangerouslySetInnerHTML),
     so plain anchors would full-reload the page. Intercept clicks on
     same-origin path links and route them client-side instead; external
     links, modified clicks (new tab/window), downloads and same-page
     hash jumps keep their native behaviour. */
  const internalHref = (target: EventTarget | null): string | null => {
    if (!(target instanceof Element)) return null;
    const anchor = target.closest("a");
    if (!anchor) return null;
    const href = anchor.getAttribute("href");
    if (!href || !href.startsWith("/") || href.startsWith("//") || href.includes("\\")) return null;
    if (anchor.target === "_blank" || anchor.hasAttribute("download")) {
      return null;
    }
    return href;
  };

  const onArticleClick = (event: ReactMouseEvent<HTMLElement>) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    const href = internalHref(event.target);
    if (!href) return;
    /* Pure hash jump within the current page: let the browser scroll. */
    const [pathAndQuery, hash] = href.split("#");
    if (
      hash &&
      !pathAndQuery.includes("?") &&
      pathAndQuery === window.location.pathname
    ) {
      return;
    }
    event.preventDefault();
    router.push(href);
  };

  /* Warm the route cache on hover/focus so the click itself is instant,
     mirroring what <Link> prefetching does elsewhere on the site. */
  const onArticlePrefetch = (event: { target: EventTarget | null }) => {
    const href = internalHref(event.target);
    if (!href || prefetchedRef.current.has(href)) return;
    prefetchedRef.current.add(href);
    router.prefetch(href);
  };

  /* Extend dark reading mode to the panels around the article body
     (contents, key takeaways, share, prev/next, related) by scoping a
     class on the article container; styles live in globals.css. */
  useEffect(() => {
    const container =
      toolbarRef.current?.closest("main")?.querySelector(":scope > div") ??
      null;
    container?.classList.toggle("reading-dark-scope", dark);
    return () => container?.classList.remove("reading-dark-scope");
  }, [dark]);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("reading-dark") === "1") setDark(true);
      const size = localStorage.getItem("reading-text-size");
      if (size === "small" || size === "default" || size === "large") {
        setTextSize(size);
      }
      setSaved(readSaved().some((a) => a.slug === slug));
    } catch {
      // Storage unavailable — defaults apply.
    }
  }, [slug]);

  const chooseTextSize = (size: TextSize) => {
    setTextSize(size);
    try {
      localStorage.setItem("reading-text-size", size);
    } catch {
      // Storage unavailable — the in-memory choice still applies.
    }
  };

  const toggleSaved = () => {
    const list = readSaved();
    const isSaved = list.some((a) => a.slug === slug);
    const next = isSaved
      ? list.filter((a) => a.slug !== slug)
      : [{ slug, title, savedAt: new Date().toISOString() }, ...list];
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify(next));
    } catch {
      // Do not claim "Saved" if the write failed — the article would
      // not be on /saved.
      setSaveStatus(
        "Saving is unavailable in this browser session, so this article was not saved.",
      );
      return;
    }
    setSaveStatus("");
    setSaved(!isSaved);
  };

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      // Measure against the article body itself, not the whole page,
      // so 100% means the end of the article — not the footer.
      const article = document.querySelector(".article-body");
      const el = document.documentElement;
      if (!article) {
        const total = el.scrollHeight - el.clientHeight;
        setProgress(total > 0 ? Math.min(100, (el.scrollTop / total) * 100) : 0);
        return;
      }
      const rect = article.getBoundingClientRect();
      const start = rect.top + el.scrollTop;
      const total = rect.height - el.clientHeight;
      const done = el.scrollTop - start;
      setProgress(
        total > 0
          ? Math.min(100, Math.max(0, (done / total) * 100))
          : done > 0
            ? 100
            : 0,
      );
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    try {
      sessionStorage.setItem("reading-dark", next ? "1" : "0");
    } catch {
      // Storage unavailable — the in-memory choice still applies.
    }
  };

  return (
    <>
      {/* Reading progress: a fine signal-gradient bar at the viewport top. */}
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-50 h-[3px] w-full bg-slate-200/60 print:hidden"
      >
        <div
          className="h-full bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-500 shadow-[0_0_8px_rgb(37_99_235/0.45)] transition-[width] duration-150 ease-out will-change-[width] motion-reduce:transition-none"
          style={{ width: `${progress}%` }}
        />
      </div>
      {/* Progress pill: percentage + honest time-left estimate from the
          article's real reading time and scroll position. */}
      {progress > 2 && progress < 98 && (
        <p
          aria-hidden="true"
          className="animate-dialog-in fixed bottom-5 left-5 z-50 rounded-full bg-[#111827]/90 px-3.5 py-1.5 font-mono text-[13px] font-bold tracking-wide text-white shadow-[0_12px_28px_-10px_rgb(17_24_39/0.6)] ring-1 ring-white/15 backdrop-blur print:hidden"
        >
          {Math.round(progress)}% · about{" "}
          {Math.max(1, Math.ceil(readingTime * (1 - progress / 100)))} min
          left
        </p>
      )}

      <style>{`
        /* Reading-system deltas only. Base article typography lives in
           app/globals.css (single source of truth); this layer adds the
           text-size scale, drop cap, opening paragraph and dark mode. */
        .article-body { font-size: calc(1.075rem * var(--reading-scale, 1)); }
        .article-body h2 { font-size: calc(1.75rem * var(--reading-scale, 1)); }
        .article-body h3 { font-size: calc(1.3rem * var(--reading-scale, 1)); }
        /* The opening paragraph carries a little more presence. */
        .article-body > p:first-child {
          font-size: 1.12em;
          line-height: 1.8;
          color: #1e293b;
        }
        /* Serif drop cap in the signal gradient. */
        .article-body > p:first-child::first-letter {
          float: left;
          font-family: Georgia, "Iowan Old Style", "Palatino Linotype", serif;
          font-size: 3.55em;
          line-height: 0.78;
          padding: 0.1em 0.16em 0 0;
          font-weight: 800;
          background: linear-gradient(135deg, #2563eb, #8b5cf6);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        /* Dark reading mode (article body; surrounding panels are
           restyled via .reading-dark-scope in globals.css). */
        .reading-dark {
          background:
            radial-gradient(36rem 16rem at 15% 0%, rgb(37 99 235 / 0.14), transparent 65%),
            radial-gradient(30rem 14rem at 90% 0%, rgb(139 92 246 / 0.12), transparent 65%),
            #111827;
        }
        .reading-dark .article-body > p:first-child { color: #e2e8f0; }
        .reading-dark .article-body > p:first-child::first-letter {
          background: linear-gradient(135deg, #93c5fd, #c4b5fd);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .reading-dark .article-body h2,
        .reading-dark .article-body h3 { color: #f1f5f9; }
        .reading-dark .article-body h3 { border-left-color: #1e3a5f; }
        .reading-dark .article-body p,
        .reading-dark .article-body li { color: #cbd5e1; }
        .reading-dark .article-body li::marker { color: #93c5fd; }
        .reading-dark .article-body strong { color: #f8fafc; }
        .reading-dark .article-body a { color: #93c5fd; text-decoration-color: #1d4ed8; }
        .reading-dark .article-body a:hover { color: #bfdbfe; text-decoration-color: #93c5fd; }
        .reading-dark .article-body code { background-color: #1e293b; color: #f1f5f9; border-color: #334155; }
        .reading-dark .article-body pre { background: #0b1220; border: 1px solid #1e293b; }
        .reading-dark .article-body th { background-color: #1e293b; color: #f1f5f9; border-color: #334155; }
        .reading-dark .article-body td { border-color: #334155; color: #cbd5e1; }
        .reading-dark .article-body tbody tr:hover td { background-color: #1e293b; }
        .reading-dark .article-body blockquote {
          background: linear-gradient(90deg, rgb(37 99 235 / 0.16), rgb(139 92 246 / 0.1) 60%, transparent);
          border-left-color: #60a5fa; color: #e2e8f0;
        }
        .reading-dark .article-body hr { background: linear-gradient(90deg, transparent, #334155 25%, #334155 75%, transparent); }
        .reading-dark .article-body img { border-color: #334155; }
        .reading-dark .article-body figcaption { color: #94a3b8; }
        .reading-dark .table-wrap { border-color: #334155; }
        .reading-dark ::selection { background: #1d4ed8; color: #eff6ff; }

        /* Print: dark mode prints as plain ink on white. (Site chrome
           and interactive controls are hidden globally in globals.css.) */
        @media print {
          .reading-dark { background: #fff !important; box-shadow: none !important; }
          .reading-dark .article-body p, .reading-dark .article-body li,
          .reading-dark .article-body strong,
          .reading-dark .article-body h2, .reading-dark .article-body h3,
          .reading-dark .article-body > p:first-child { color: #111827 !important; }
          .reading-dark .article-body a { color: #1d4ed8 !important; }
          .reading-dark .article-body pre { background: #f1f5f9 !important; color: #111827 !important; }
          .reading-dark .article-body th, .reading-dark .article-body td {
            background: #fff !important; color: #111827 !important; border-color: #cbd5e1 !important;
          }
        }
      `}</style>

      {saveStatus && (
        <p role="alert" className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-[13px] font-medium text-amber-900 ring-1 ring-amber-200 print:hidden">
          {saveStatus}
        </p>
      )}
      {/* Reading toolbar: text size, bookmark, dark mode. */}
      <div ref={toolbarRef} className="reading-toolbar mt-8 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div
          role="group"
          aria-label="Text size"
          className={`inline-flex items-center overflow-hidden rounded-full border shadow-sm backdrop-blur ${dark ? "border-slate-700 bg-[#111827]" : "border-slate-200 bg-white/90"}`}
        >
          {(
            [
              ["small", "A−", "Smaller text"],
              ["default", "A", "Default text size"],
              ["large", "A+", "Larger text"],
            ] as const
          ).map(([size, label, aria]) => (
            <button
              key={size}
              type="button"
              onClick={() => chooseTextSize(size)}
              aria-pressed={textSize === size}
              aria-label={aria}
              className={`min-h-10 px-3.5 py-1.5 font-bold transition duration-200 active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 motion-reduce:transition-none ${
                size === "small"
                  ? "text-[13px]"
                  : size === "large"
                    ? "text-base"
                    : "text-sm"
              } ${
                textSize === size
                  ? dark
                    ? "bg-blue-600 text-white"
                    : "bg-[#111827] text-white"
                  : dark
                    ? "text-slate-300 hover:bg-slate-800 hover:text-white"
                    : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={toggleSaved}
            aria-pressed={saved}
            aria-label={
              saved
                ? "Remove this article from your saved list on this device"
                : "Save this article on this device to read later"
            }
            className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13px] font-bold shadow-sm backdrop-blur transition duration-200 hover:-translate-y-px hover:shadow active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 motion-reduce:transform-none ${
              saved
                ? "border-blue-600 bg-blue-600 text-white hover:bg-blue-700"
                : dark
                  ? "border-slate-700 bg-[#111827] text-slate-200 hover:border-blue-400 hover:text-blue-200"
                  : "border-slate-200 bg-white/90 text-slate-700 hover:border-blue-300 hover:text-blue-700"
            }`}
          >
            <svg
              key={String(saved)}
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="animate-scale-in h-3.5 w-3.5"
              fill={saved ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.2L5 21V4a1 1 0 0 1 1-1Z" />
            </svg>
            {saved ? "Saved" : "Save for later"}
          </button>
        <button
          type="button"
          onClick={toggleDark}
          aria-pressed={dark}
          className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13px] font-bold shadow-sm backdrop-blur transition duration-200 hover:-translate-y-px hover:shadow active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 motion-reduce:transform-none ${dark ? "border-slate-700 bg-[#111827] text-slate-200 hover:border-blue-400 hover:text-blue-200" : "border-slate-200 bg-white/90 text-slate-700 hover:border-blue-300 hover:text-blue-700"}`}
        >
          {dark ? (
            <svg aria-hidden="true" viewBox="0 0 24 24" className="animate-scale-in h-3.5 w-3.5 text-amber-600" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          ) : (
            <svg aria-hidden="true" viewBox="0 0 24 24" className="animate-scale-in h-3.5 w-3.5 text-blue-600" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
            </svg>
          )}
          {dark ? "Light reading" : "Dark reading"}
        </button>
        </div>
      </div>

      <div
        style={
          { "--reading-scale": TEXT_SCALES[textSize] } as CSSProperties
        }
        className={
          dark
            ? "reading-dark -mx-4 rounded-[1.75rem] px-4 py-3 shadow-[0_24px_48px_-24px_rgb(17_24_39/0.55)] ring-1 ring-slate-800 transition-[background-color,box-shadow] duration-500 ease-out motion-reduce:transition-none print:mx-0 print:rounded-none print:px-0 print:shadow-none print:ring-0 sm:-mx-6 sm:px-6"
            : "transition-[background-color,box-shadow] duration-500 ease-out motion-reduce:transition-none"
        }
      >
        <article
          className={`article-body mt-4 border-t pt-6 ${dark ? "border-slate-800" : "border-slate-200"}`}
          onClick={onArticleClick}
          onMouseOver={onArticlePrefetch}
          onFocus={onArticlePrefetch}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>

      {/* Free Lab tools strip: relevant, honest, browser-only tools. */}
      <section
        aria-label="Free tools from The Lab"
        className={`animate-fade-up mt-12 rounded-3xl border p-5 print:hidden sm:p-6 ${dark ? "border-slate-700 bg-[#111827]" : "border-slate-200 bg-gradient-to-b from-white to-blue-50/60 shadow-card"}`}
      >
        <p className={`flex items-center gap-2.5 font-mono text-[13px] font-bold uppercase tracking-[0.2em] ${dark ? "text-slate-100" : "text-[#111827]"}`}>
          <span aria-hidden="true" className="inline-block h-2 w-2 bg-blue-600" />
          Free tools from The Lab
        </p>
        <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-slate-300" : "text-slate-600"}`}>
          No sign-up, nothing uploaded — these run entirely in your browser.
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {relevantTools(slug, title, context).map((tool, i) => (
            <li key={tool.href} className="animate-fade-up" style={{ animationDelay: `${i * 70}ms` }}>
              <Link
                href={tool.href}
                className={`group flex min-h-10 h-full flex-col rounded-2xl border p-4 transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_-16px_rgb(37_99_235/0.45)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 motion-reduce:transform-none ${dark ? "border-slate-700 bg-slate-900 hover:border-blue-400" : "border-slate-200 bg-white hover:border-blue-300"}`}
              >
                <span className={`text-sm font-bold ${dark ? "text-slate-100 group-hover:text-blue-200" : "text-[#111827] group-hover:text-blue-700"}`}>
                  {tool.title}
                </span>
                <span className={`mt-1 text-[13px] leading-relaxed ${dark ? "text-slate-300" : "text-slate-600"}`}>
                  {tool.excerpt}
                </span>
                <span className={`mt-2 text-[13px] font-bold ${dark ? "text-blue-300" : "text-blue-700"}`}>
                  Try it free <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/tools"
          className={`mt-4 inline-flex min-h-10 items-center text-sm font-bold underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${dark ? "text-blue-300" : "text-blue-700"}`}
        >
          See all 10 Lab experiments
        </Link>
      </section>
    </>
  );
}

/**
 * Table of contents. On desktop it starts open; on small screens it
 * starts collapsed so it does not push the article down, and the reader
 * can expand it. `open` is set after mount to avoid a hydration mismatch.
 */
export function TableOfContents({ items }: { items: TocItem[] }) {
  const [open, setOpen] = useState(true);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    setOpen(window.matchMedia("(min-width: 640px)").matches);
  }, []);

  // Scroll spy: highlight the section currently being read.
  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (headings.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-15% 0px -70% 0px" },
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <nav
      aria-label="Table of contents"
      className="article-toc animate-fade-up mt-10 overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50/70 shadow-card print:hidden"
    >
      <span aria-hidden="true" className="signal-stripe block h-[3px]" />
      <details open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between px-5 py-4 transition hover:bg-blue-50/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 [&::-webkit-details-marker]:hidden">
          <span className="flex items-center gap-2.5 font-mono text-[13px] font-bold uppercase tracking-[0.2em] text-[#111827]">
            <span aria-hidden="true" className="inline-block h-2 w-2 bg-blue-600" />
            Contents
            <span className="rounded-full bg-blue-50 px-2 py-0.5 font-sans text-[13px] font-bold normal-case tracking-normal text-blue-700">
              {items.length} sections
            </span>
          </span>
          <span
            aria-hidden="true"
            className={`text-slate-500 transition-transform duration-300 ease-out motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
          >
            ⌄
          </span>
        </summary>
        <ul className="space-y-0.5 px-3 pb-4 text-sm">
          {items.map((item, index) => (
            <li
              key={item.id}
              className={item.level === 3 ? "ml-9 border-l border-slate-200 pl-2" : ""}
            >
              <a
                href={`#${item.id}`}
                aria-current={activeId === item.id ? "location" : undefined}
                className={`group/toc flex min-h-10 items-center gap-3 rounded-xl px-3 py-2 transition duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 motion-reduce:transition-none ${
                  activeId === item.id
                    ? "translate-x-0.5 bg-blue-50 font-bold text-blue-800 ring-1 ring-inset ring-blue-100 motion-reduce:translate-x-0"
                    : "text-slate-600 hover:bg-blue-50 hover:text-blue-800"
                }`}
              >
                {item.level !== 3 ? (
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-mono text-[13px] font-bold tracking-wider text-blue-700 transition group-hover/toc:text-blue-700"
                  >
                    {String(
                      items.slice(0, index + 1).filter((i) => i.level !== 3)
                        .length
                    ).padStart(2, "0")}
                  </span>
                ) : null}
                <span className="min-w-0 transition-transform duration-200 group-hover/toc:translate-x-0.5 motion-reduce:transform-none">
                  {item.text}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </details>
    </nav>
  );
}

/** Share links: X, Facebook, LinkedIn (plain share URLs, no counts) plus a
 *  copy-link button. */
export function ShareBar({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const copyLink = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(url);
      ok = true;
    } catch {
      // Clipboard API unavailable (e.g. non-secure context): fall back to
      // a temporary textarea + execCommand.
      try {
        const ta = document.createElement("textarea");
        ta.value = url;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopied(true);
      setCopyFailed(false);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } else {
      setCopyFailed(true);
    }
  };

  const linkClass =
    "inline-flex min-h-10 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition duration-200 hover:-translate-y-px active:scale-95 hover:border-blue-300 hover:text-blue-700 hover:shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 motion-reduce:transform-none";

  return (
    <div className="share-bar mt-12 border-t border-slate-200 pt-8 print:hidden">
      <p className="flex items-center gap-2.5 font-mono text-[13px] font-bold uppercase tracking-[0.2em] text-[#111827]">
        <span aria-hidden="true" className="inline-block h-2 w-2 bg-blue-600" />
        Share this article
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <a
          href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on X (Twitter)"
          className={linkClass}
        >
          X (Twitter) <span aria-hidden="true" className="text-[13px] text-slate-500">↗</span>
        </a>
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on Facebook"
          className={linkClass}
        >
          Facebook <span aria-hidden="true" className="text-[13px] text-slate-500">↗</span>
        </a>
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on LinkedIn"
          className={linkClass}
        >
          LinkedIn <span aria-hidden="true" className="text-[13px] text-slate-500">↗</span>
        </a>
        <button
          type="button"
          onClick={copyLink}
          aria-label="Copy link to this article"
          className={copied ? linkClass + " border-blue-300 bg-blue-50 text-blue-700" : linkClass}
        >
          <span key={String(copied)} aria-live="polite" className="animate-scale-in inline-block">{copied ? "Copied ✓" : "Copy link"}</span>
        </button>
      </div>
      {copyFailed && (
        <p role="alert" className="mt-3 text-[13px] font-medium text-red-700">
          Copying did not work in this browser — copy the address from your
          browser&apos;s address bar instead.
        </p>
      )}
    </div>
  );
}
