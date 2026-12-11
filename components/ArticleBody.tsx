"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/articles";

/**
 * Renders the pre-rendered article HTML, with a scroll-based reading
 * progress bar and an optional dark reading mode.
 *
 * Dark mode is session-only: the choice is kept in React state and
 * sessionStorage (cleared when the tab closes). No cookies, no tracking,
 * and the default is always light mode.
 */
export function ArticleBody({ html }: { html: string }) {
  const [progress, setProgress] = useState(0);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("reading-dark") === "1") setDark(true);
    } catch {
      // Storage unavailable — stay in light mode.
    }
  }, []);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const el = document.documentElement;
      const total = el.scrollHeight - el.clientHeight;
      setProgress(total > 0 ? Math.min(100, (el.scrollTop / total) * 100) : 0);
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
    setDark((prev) => {
      const next = !prev;
      try {
        sessionStorage.setItem("reading-dark", next ? "1" : "0");
      } catch {
        // Storage unavailable — the in-memory choice still applies.
      }
      return next;
    });
  };

  return (
    <>
      {/* Reading progress: thin bar fixed to the top of the viewport. */}
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-50 h-1 w-full bg-slate-200/70"
      >
        <div
          className="h-full bg-blue-600 transition-[width] duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>

      <style>{`
        /* Refined article-body typography (light mode). */
        .article-body { font-size: 1.075rem; }
        /* Drop cap on the opening paragraph. */
        .article-body > p:first-child::first-letter {
          float: left;
          font-size: 3.6em;
          line-height: 0.8;
          padding: 0.08em 0.14em 0 0;
          font-weight: 800;
          color: #2563eb;
        }
        .article-body h2 {
          font-size: 1.75rem;
          line-height: 1.25;
          font-weight: 800;
          letter-spacing: -0.02em;
          margin: 3.25rem 0 1rem;
          padding-top: 2rem;
          border-top: 1px solid #f1f5f9;
          color: #111827;
          scroll-margin-top: 5rem;
        }
        .article-body h2:first-child { border-top: 0; padding-top: 0; margin-top: 0; }
        .article-body h3 {
          font-size: 1.3rem;
          line-height: 1.35;
          font-weight: 700;
          letter-spacing: -0.01em;
          margin: 2.5rem 0 0.75rem;
          color: #111827;
          scroll-margin-top: 5rem;
        }
        .article-body p { margin: 0 0 1.35rem; line-height: 1.85; color: #334155; }
        .article-body ul, .article-body ol { margin: 0 0 1.35rem 1.25rem; line-height: 1.8; color: #334155; }
        .article-body li { margin-bottom: 0.5rem; }
        .article-body li::marker { color: #2563eb; font-weight: 700; }
        .article-body strong { color: #111827; font-weight: 700; }
        .article-body a {
          color: #2563eb;
          text-decoration: underline;
          text-decoration-color: #93c5fd;
          text-underline-offset: 3px;
          transition: text-decoration-color 0.15s ease;
        }
        .article-body a:hover { text-decoration-color: #2563eb; }
        .article-body a:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; border-radius: 2px; }
        .article-body code {
          background-color: #f1f5f9;
          border: 1px solid #e2e8f0;
          border-radius: 0.375rem;
          padding: 0.1em 0.35em;
          font-size: 0.875em;
          color: #111827;
        }
        .article-body img { border-radius: 1rem; border: 1px solid #e2e8f0; }
        .article-body blockquote {
          margin: 1.5rem 0;
          padding: 1rem 1.25rem;
          border-left: 4px solid #2563eb;
          border-radius: 0 0.75rem 0.75rem 0;
          background-color: #f1f5f9;
          color: #334155;
          font-style: italic;
        }
        .article-body blockquote p { margin-bottom: 0; }
        .article-body .table-wrap { margin: 1.5rem 0; box-shadow: 0 1px 2px rgb(15 23 42 / 0.05); }
        .article-body table { font-size: 0.925rem; }
        .article-body tbody tr:hover td { background-color: #f8fafc; }
        .article-body tbody tr:last-child td { border-bottom: 0; }
        /* Dark reading mode (scoped to the article body only). */
        .reading-dark { background-color: #111827; }
        .reading-dark .article-body > p:first-child::first-letter { color: #93c5fd; }
        .reading-dark .article-body h2,
        .reading-dark .article-body h3 { color: #f1f5f9; border-top-color: #1e293b; }
        .reading-dark .article-body p,
        .reading-dark .article-body li { color: #cbd5e1; }
        .reading-dark .article-body strong { color: #f8fafc; }
        .reading-dark .article-body a { color: #93c5fd; text-decoration-color: #1d4ed8; }
        .reading-dark .article-body a:hover { text-decoration-color: #93c5fd; }
        .reading-dark .article-body code { background-color: #1e293b; color: #f1f5f9; border-color: #334155; }
        .reading-dark .article-body th { background-color: #1e293b; color: #f1f5f9; border-color: #334155; }
        .reading-dark .article-body td { border-color: #334155; color: #cbd5e1; }
        .reading-dark .article-body tbody tr:hover td { background-color: #1e293b; }
        .reading-dark .article-body blockquote { background-color: #1e293b; color: #cbd5e1; }
        .reading-dark .table-wrap { border-color: #334155; }
      `}</style>

      <div className="mt-8 flex items-center justify-end">
        <button
          type="button"
          onClick={toggleDark}
          aria-pressed={dark}
          className="rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 shadow-sm transition hover:border-blue-600 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          {dark ? "☀ Light reading" : "☾ Dark reading"}
        </button>
      </div>

      <div className={dark ? "reading-dark -mx-4 rounded-2xl px-4 py-2 sm:-mx-6 sm:px-6" : ""}>
        <article
          className="article-body mt-4 border-t border-slate-200 pt-6"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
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

  useEffect(() => {
    setOpen(window.matchMedia("(min-width: 640px)").matches);
  }, []);

  if (items.length === 0) return null;

  return (
    <nav
      aria-label="Table of contents"
      className="mt-10 border-y border-slate-200"
    >
      <details open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
        <summary className="flex cursor-pointer list-none items-center justify-between py-4 transition hover:bg-slate-50/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 [&::-webkit-details-marker]:hidden">
          <span className="flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#111827]">
            <span aria-hidden="true" className="inline-block h-2 w-2 bg-blue-600" />
            Contents
            <span className="rounded-full bg-blue-50 px-2 py-0.5 font-sans text-xs font-bold normal-case tracking-normal text-blue-700">
              {items.length} sections
            </span>
          </span>
          <span
            aria-hidden="true"
            className={`text-slate-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          >
            ⌄
          </span>
        </summary>
        <ul className="space-y-1 pb-4 text-sm">
          {items.map((item) => (
            <li key={item.id} className={item.level === 3 ? "pl-6" : ""}>
              <a
                href={`#${item.id}`}
                className="block rounded-lg px-3 py-1.5 text-slate-600 transition hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {item.text}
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
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (e.g. non-secure context): do nothing.
    }
  };

  const linkClass =
    "rounded-full border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue-600 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2";

  return (
    <div className="mt-12 border-t border-slate-200 pt-8">
      <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-slate-400">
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
          X (Twitter)
        </a>
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on Facebook"
          className={linkClass}
        >
          Facebook
        </a>
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on LinkedIn"
          className={linkClass}
        >
          LinkedIn
        </a>
        <button
          type="button"
          onClick={copyLink}
          className={copied ? linkClass + " border-blue-600 text-blue-700" : linkClass}
          aria-live="polite"
        >
          {copied ? "Link copied ✓" : "Copy link"}
        </button>
      </div>
    </div>
  );
}
