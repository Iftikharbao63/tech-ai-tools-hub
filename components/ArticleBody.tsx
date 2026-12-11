"use client";

import { useEffect, useState } from "react";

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
        .reading-dark { background-color: #111827; }
        .reading-dark .article-body h2,
        .reading-dark .article-body h3 { color: #f1f5f9; }
        .reading-dark .article-body p,
        .reading-dark .article-body li { color: #cbd5e1; }
        .reading-dark .article-body strong { color: #f8fafc; }
        .reading-dark .article-body a { color: #93c5fd; }
        .reading-dark .article-body code { background-color: #1e293b; color: #f1f5f9; }
        .reading-dark .article-body th { background-color: #1e293b; color: #f1f5f9; border-color: #334155; }
        .reading-dark .article-body td { border-color: #334155; color: #cbd5e1; }
        .reading-dark .table-wrap { border-color: #334155; }
      `}</style>

      <div className="mt-8 flex items-center justify-end">
        <button
          type="button"
          onClick={toggleDark}
          aria-pressed={dark}
          className="rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 transition hover:border-blue-600 hover:text-blue-700"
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
    "rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-700";

  return (
    <div className="mt-10 flex flex-wrap items-center gap-2 border-y border-slate-200 py-4">
      <span className="mr-1 text-sm font-bold text-slate-900">Share this article:</span>
      <a
        href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        X (Twitter)
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        Facebook
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        LinkedIn
      </a>
      <button type="button" onClick={copyLink} className={linkClass} aria-live="polite">
        {copied ? "Link copied ✓" : "Copy link"}
      </button>
    </div>
  );
}
