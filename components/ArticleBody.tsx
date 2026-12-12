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
      {/* Reading progress: a fine signal-gradient bar at the viewport top. */}
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-50 h-[3px] w-full bg-slate-200/60"
      >
        <div
          className="h-full bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-500 shadow-[0_0_8px_rgb(37_99_235/0.45)] transition-[width] duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>

      <style>{`
        /* Reading system — synced with app/globals.css; this layer adds
           the drop cap, opening paragraph and dark reading mode. */
        .article-body { font-size: 1.075rem; max-width: 70ch; margin-inline: auto; }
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
        .article-body h2 {
          position: relative;
          font-size: 1.75rem;
          line-height: 1.25;
          font-weight: 800;
          letter-spacing: -0.02em;
          margin: 3.25rem 0 1rem;
          padding-top: 2rem;
          color: #111827;
          scroll-margin-top: 6.5rem;
        }
        .article-body h2::before {
          content: "";
          position: absolute;
          top: 0; left: 0;
          width: 3rem; height: 3px;
          border-radius: 999px;
          background: linear-gradient(90deg, #2563eb, #8b5cf6);
        }
        .article-body h2:first-child { padding-top: 0; margin-top: 0; }
        .article-body h2:first-child::before { content: none; }
        .article-body h3 {
          font-size: 1.3rem;
          line-height: 1.35;
          font-weight: 700;
          letter-spacing: -0.01em;
          margin: 2.5rem 0 0.75rem;
          padding-left: 0.9rem;
          border-left: 3px solid #dbeafe;
          color: #111827;
          scroll-margin-top: 6.5rem;
        }
        .article-body p { margin: 0 0 1.35rem; line-height: 1.85; color: #334155; }
        .article-body ul, .article-body ol { margin: 0 0 1.35rem 1.35rem; line-height: 1.8; color: #334155; }
        .article-body li { margin-bottom: 0.5rem; padding-left: 0.2rem; }
        .article-body li::marker { color: #2563eb; font-weight: 700; }
        .article-body strong { color: #111827; font-weight: 700; }
        .article-body a {
          color: #2563eb;
          text-decoration: underline;
          text-decoration-color: #93c5fd;
          text-decoration-thickness: 1px;
          text-underline-offset: 3px;
          transition: color 0.15s ease, text-decoration-color 0.15s ease;
        }
        .article-body a:hover { color: #1d4ed8; text-decoration-color: #2563eb; }
        .article-body a:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; border-radius: 2px; }
        .article-body code {
          font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
          background-color: #f1f5f9;
          border: 1px solid #e2e8f0;
          border-radius: 0.375rem;
          padding: 0.1em 0.35em;
          font-size: 0.875em;
          color: #111827;
          overflow-wrap: break-word;
        }
        .article-body pre {
          margin: 1.75rem 0; padding: 1.15rem 1.25rem;
          overflow-x: auto; border-radius: 1rem;
          background: #111827; color: #e2e8f0;
          font-size: 0.9rem; line-height: 1.7;
        }
        .article-body pre code { background: transparent; border: 0; padding: 0; color: inherit; font-size: inherit; }
        .article-body img { max-width: 100%; height: auto; border-radius: 1rem; border: 1px solid #e2e8f0; }
        .article-body figure { margin: 2rem 0; }
        .article-body figcaption { margin-top: 0.75rem; font-size: 0.85rem; line-height: 1.6; color: #64748b; text-align: center; }
        .article-body blockquote {
          margin: 2rem 0;
          padding: 1.25rem 1.5rem;
          border-left: 3px solid #2563eb;
          border-radius: 0 1rem 1rem 0;
          background: linear-gradient(90deg, rgb(37 99 235 / 0.07), rgb(139 92 246 / 0.04) 60%, transparent);
          color: #334155;
          font-family: Georgia, "Iowan Old Style", "Palatino Linotype", serif;
          font-size: 1.12em; font-style: italic; line-height: 1.7;
        }
        .article-body blockquote p { margin-bottom: 0; color: inherit; }
        .article-body hr {
          position: relative; height: 1px; margin: 2.75rem auto; border: 0;
          background: linear-gradient(90deg, transparent, #cbd5e1 25%, #cbd5e1 75%, transparent);
          overflow: visible;
        }
        .article-body hr::after {
          content: ""; position: absolute; top: 50%; left: 50%;
          width: 7px; height: 7px; background: #2563eb;
          transform: translate(-50%, -50%) rotate(45deg);
        }
        .article-body .table-wrap { margin: 1.75rem 0; border-radius: 1rem; box-shadow: 0 1px 2px rgb(17 24 39 / 0.05), 0 10px 30px -18px rgb(17 24 39 / 0.22); }
        .article-body table { font-size: 0.925rem; line-height: 1.55; }
        .article-body thead th {
          position: sticky; top: 0; z-index: 1;
          font-size: 0.78rem; font-weight: 800;
          letter-spacing: 0.06em; text-transform: uppercase;
        }
        .article-body tbody tr { transition: background-color 0.15s ease; }
        .article-body tbody tr:hover td { background-color: #f8fafc; }
        .article-body tbody tr:last-child td { border-bottom: 0; }

        /* Dark reading mode (scoped to the article body only). */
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
      `}</style>

      <div className="mt-8 flex items-center justify-end">
        <button
          type="button"
          onClick={toggleDark}
          aria-pressed={dark}
          className="inline-flex min-h-9 items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3.5 py-1.5 text-xs font-bold text-slate-700 shadow-sm backdrop-blur transition hover:-translate-y-px hover:border-blue-300 hover:text-blue-700 hover:shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 motion-reduce:transform-none"
        >
          {dark ? (
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5 text-amber-500" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          ) : (
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5 text-blue-600" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
            </svg>
          )}
          {dark ? "Light reading" : "Dark reading"}
        </button>
      </div>

      <div
        className={
          dark
            ? "reading-dark -mx-4 rounded-[1.75rem] px-4 py-3 shadow-[0_24px_48px_-24px_rgb(17_24_39/0.55)] ring-1 ring-slate-800 transition-colors duration-300 sm:-mx-6 sm:px-6"
            : "transition-colors duration-300"
        }
      >
        <article
          className={`article-body mt-4 border-t pt-6 ${dark ? "border-slate-800" : "border-slate-200"}`}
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
      className="mt-10 overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50/70 shadow-card"
    >
      <span aria-hidden="true" className="signal-stripe block h-[3px]" />
      <details open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between px-5 py-4 transition hover:bg-blue-50/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 [&::-webkit-details-marker]:hidden">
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
        <ul className="space-y-0.5 px-3 pb-4 text-sm">
          {items.map((item, index) => (
            <li
              key={item.id}
              className={item.level === 3 ? "ml-9 border-l border-slate-200 pl-2" : ""}
            >
              <a
                href={`#${item.id}`}
                className="group/toc flex items-baseline gap-3 rounded-xl px-3 py-2 text-slate-600 transition hover:bg-blue-50 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {item.level !== 3 ? (
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-mono text-[11px] font-bold tracking-wider text-blue-600/80 transition group-hover/toc:text-blue-700"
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
    "inline-flex min-h-10 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-px hover:border-blue-300 hover:text-blue-700 hover:shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 motion-reduce:transform-none";

  return (
    <div className="mt-12 border-t border-slate-200 pt-8">
      <p className="flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#111827]">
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
          X (Twitter) <span aria-hidden="true" className="text-xs text-slate-400">↗</span>
        </a>
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on Facebook"
          className={linkClass}
        >
          Facebook <span aria-hidden="true" className="text-xs text-slate-400">↗</span>
        </a>
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on LinkedIn"
          className={linkClass}
        >
          LinkedIn <span aria-hidden="true" className="text-xs text-slate-400">↗</span>
        </a>
        <button
          type="button"
          onClick={copyLink}
          className={copied ? linkClass + " border-blue-300 bg-blue-50 text-blue-700" : linkClass}
          aria-live="polite"
        >
          {copied ? "Link copied ✓" : "Copy link"}
        </button>
      </div>
    </div>
  );
}
