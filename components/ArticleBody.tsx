"use client";

import { useState } from "react";

/** Renders the pre-rendered article HTML. Kept client-side only so it can
 *  live alongside the interactive share bar in the same file. */
export function ArticleBody({ html }: { html: string }) {
  return (
    <article
      className="article-body mt-8 border-t border-slate-200 pt-6"
      dangerouslySetInnerHTML={{ __html: html }}
    />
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
