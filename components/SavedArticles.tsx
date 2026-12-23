"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

/**
 * Saved articles list. Bookmarks live only in this browser's
 * localStorage under "saved-articles" (written by the bookmark button
 * in ArticleBody) — no account, no server, no cookies, no tracking.
 * The server passes lightweight metadata for every article; this
 * component intersects it with the saved slugs, newest saved first.
 */
const SAVED_KEY = "saved-articles";

export type SavedArticleMeta = {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  readingTime: number;
  image: string | null;
};

type SavedEntry = { slug: string; title: string; savedAt: string };

function readSaved(): SavedEntry[] {
  try {
    const raw = localStorage.getItem(SAVED_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed.filter(
          (a): a is SavedEntry =>
            typeof a === "object" && a !== null && "slug" in a && "title" in a,
        )
      : [];
  } catch {
    return [];
  }
}

function writeSaved(entries: SavedEntry[]) {
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(entries));
  } catch {
    // Storage unavailable — the in-memory list still updates.
  }
}

export function SavedArticles({ articles }: { articles: SavedArticleMeta[] }) {
  const [saved, setSaved] = useState<SavedEntry[] | null>(null);
  const [undo, setUndo] = useState<SavedEntry[] | null>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    setSaved(readSaved());
  }, []);

  if (saved === null) {
    return (
      <p className="mt-10 text-sm text-slate-600" aria-live="polite">
        Loading your saved articles…
      </p>
    );
  }

  const bySlug = new Map(articles.map((a) => [a.slug, a]));
  const items = saved
    .map((entry) => ({ entry, article: bySlug.get(entry.slug) }))
    .filter((x): x is { entry: SavedEntry; article: SavedArticleMeta } =>
      Boolean(x.article),
    );

  const remove = (slug: string) => {
    const next = saved.filter((a) => a.slug !== slug);
    writeSaved(next);
    setSaved(next);
    setUndo(saved);
    // The clicked button unmounts; move focus to the status line so
    // keyboard users are not dropped back to the top of the page.
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  const clearAll = () => {
    writeSaved([]);
    setSaved([]);
    setUndo(saved);
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  const restore = () => {
    if (!undo) return;
    writeSaved(undo);
    setSaved(undo);
    setUndo(null);
  };

  if (items.length === 0) {
    return (
      <>
        {undo && undo.length > 0 && (
          <p className="mt-4 flex flex-wrap items-center gap-3 rounded-xl bg-blue-50 px-4 py-3 text-sm font-medium text-blue-900 ring-1 ring-blue-100" role="status">
            Removed from your saved list.
            <button type="button" onClick={restore} className="inline-flex min-h-10 items-center rounded-full bg-blue-600 px-4 py-1.5 font-bold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
              Undo
            </button>
          </p>
        )}
      <div className="animate-scale-in mt-10 rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-lg font-bold text-[#111827]">Nothing saved yet</h2>
        <p className="mt-2 leading-relaxed text-slate-600">
          Open any guide and tap <strong>Save for later</strong> — it will
          appear here, stored only in this browser on this device. No
          account needed, and nothing is sent anywhere.
        </p>
        <Link
          href="/blog"
          className="mt-5 inline-flex min-h-11 items-center rounded-full bg-[#2563EB] px-5 py-2.5 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-[0_14px_28px_-12px_rgba(37,99,235,0.65)] active:scale-95 motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
        >
          Browse all articles
        </Link>
      </div>
      </>
    );
  }

  const totalMinutes = items.reduce((sum, x) => sum + x.article.readingTime, 0);

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p ref={statusRef} tabIndex={-1} className="text-sm font-medium text-slate-600 outline-none" aria-live="polite">
          {items.length} saved {items.length === 1 ? "article" : "articles"} ·{" "}
          {totalMinutes} min of reading
        </p>
        <button
          type="button"
          onClick={clearAll}
          className="inline-flex min-h-10 items-center rounded-full border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition duration-300 hover:-translate-y-px hover:border-red-200 hover:text-red-600 active:scale-95 motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          Clear all
        </button>
      </div>
        {undo && undo.length > 0 && (
          <p className="mt-4 flex flex-wrap items-center gap-3 rounded-xl bg-blue-50 px-4 py-3 text-sm font-medium text-blue-900 ring-1 ring-blue-100" role="status">
            Removed from your saved list.
            <button type="button" onClick={restore} className="inline-flex min-h-10 items-center rounded-full bg-blue-600 px-4 py-1.5 font-bold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
              Undo
            </button>
          </p>
        )}
      <ul className="mt-6 grid gap-5 sm:grid-cols-2">
        {items.map(({ entry, article }, i) => (
          <li
            key={article.slug}
            style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}
            className="animate-fade-up group relative flex flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-card ring-1 ring-slate-200/80 transition duration-300 ease-out hover:-translate-y-1.5 hover:shadow-card-hover hover:ring-blue-200 focus-within:-translate-y-1.5 focus-within:ring-2 focus-within:ring-blue-600 motion-reduce:transform-none"
          >
            <span aria-hidden="true" className="signal-stripe block h-[3px] shrink-0" />
            {article.image ? (
              <div aria-hidden="true" className="relative block overflow-hidden">
                <Image
                  src={article.image}
                  alt=""
                  width={1200}
                  height={675}
                  sizes="(max-width: 640px) 100vw, 480px"
                  quality={75}
                  unoptimized={article.image.endsWith(".svg")}
                  className="aspect-[16/9] w-full object-cover transition duration-700 ease-out group-hover:scale-[1.06] motion-reduce:transform-none"
                />
              </div>
            ) : null}
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                <span className="inline-flex min-h-9 items-center rounded-full bg-blue-50 px-3 py-1.5 text-[13px] font-extrabold uppercase tracking-[0.08em] text-blue-700 ring-1 ring-inset ring-blue-100">
                  {article.category}
                </span>
                <span className="text-[13px] font-semibold text-slate-600">
                  {article.readingTime} min read
                </span>
              </div>
              <h2 className="mt-3 text-lg font-bold leading-snug text-[#111827]">
                <Link href={`/blog/${article.slug}`} className="rounded transition-colors duration-300 group-hover:text-blue-700 hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">
                  {article.title}
                </Link>
              </h2>
              <p className="mt-2 line-clamp-3 text-[0.95rem] leading-[1.65] text-slate-600">
                {article.description}
              </p>
              <div className="mt-4 flex items-center justify-between gap-3 pt-1">
                <span className="text-[13px] font-medium text-slate-600">
                  Saved{" "}
                  {new Date(entry.savedAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
                <button
                  type="button"
                  onClick={() => remove(article.slug)}
                  aria-label={`Remove ${article.title} from saved articles`}
                  className="inline-flex min-h-10 items-center rounded-full border border-[#E5E7EB] px-4 py-2 text-sm font-semibold text-slate-600 transition duration-300 hover:-translate-y-px hover:border-red-200 hover:text-red-600 active:scale-95 motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm leading-relaxed text-slate-600">
        Saved articles are stored only in this browser on this device — they
        are not synced to an account and disappear if you clear site data.
      </p>
    </>
  );
}
