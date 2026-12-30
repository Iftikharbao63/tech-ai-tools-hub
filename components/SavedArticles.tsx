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

/**
 * Strict shape check for one stored entry: slug and title must be
 * non-empty strings and the slug must look like a slug (no spaces,
 * slashes or markup). A missing/invalid savedAt does not discard the
 * entry — it is normalised to "" below so the reader can still see
 * and remove it, rather than it vanishing (or sticking) silently.
 */
function isSavedEntry(value: unknown): value is SavedEntry {
  if (typeof value !== "object" || value === null) return false;
  const { slug, title } = value as Record<string, unknown>;
  return (
    typeof slug === "string" &&
    /^[A-Za-z0-9][A-Za-z0-9_-]*$/.test(slug.trim()) &&
    typeof title === "string" &&
    title.trim().length > 0
  );
}

function readSaved(): SavedEntry[] {
  try {
    const raw = localStorage.getItem(SAVED_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    const seen = new Set<string>();
    const entries: SavedEntry[] = [];
    for (const value of parsed) {
      if (!isSavedEntry(value)) continue;
      const slug = value.slug.trim();
      if (seen.has(slug)) continue; // duplicates would share a React key
      seen.add(slug);
      entries.push({
        slug,
        title: value.title.trim(),
        savedAt:
          typeof value.savedAt === "string" &&
          !Number.isNaN(Date.parse(value.savedAt))
            ? value.savedAt
            : "",
      });
      if (entries.length >= 500) break;
    }
    return entries;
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
  const emptyHeadingRef = useRef<HTMLHeadingElement>(null);
  /* Where focus should land after the next list change. Removing the
     last item (or clearing all) unmounts both the clicked button and
     the status line, so focus must be moved explicitly once the new
     state has rendered — otherwise keyboard focus drops to <body>. */
  const pendingFocusRef = useRef<"status" | "empty" | null>(null);

  useEffect(() => {
    setSaved(readSaved());
    // Keep an open /saved tab in sync when articles are saved or
    // removed in another tab (storage events fire only cross-tab).
    const onStorage = (e: StorageEvent) => {
      if (e.key === SAVED_KEY || e.key === null) setSaved(readSaved());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (saved === null || pendingFocusRef.current === null) return;
    const target =
      pendingFocusRef.current === "empty"
        ? emptyHeadingRef.current
        : statusRef.current;
    pendingFocusRef.current = null;
    target?.focus();
  }, [saved]);

  if (saved === null) {
    return (
      <p className="mt-10 animate-pulse text-sm font-medium text-slate-600 motion-reduce:animate-none" role="status" aria-live="polite">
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
  /* Entries whose article no longer exists (renamed/removed guide).
     They stay listed below with their own Remove button — filtering
     them out would leave them in localStorage for ever, unclearable
     and silently miscounted. */
  const stale = saved.filter((entry) => !bySlug.has(entry.slug));

  const remove = (slug: string) => {
    const next = saved.filter((a) => a.slug !== slug);
    writeSaved(next);
    setUndo(saved);
    // The clicked button unmounts. Land focus on the status line, or
    // on the empty-state heading when that was the last entry.
    pendingFocusRef.current = next.length === 0 ? "empty" : "status";
    setSaved(next);
  };

  const clearAll = () => {
    writeSaved([]);
    setUndo(saved);
    pendingFocusRef.current = "empty";
    setSaved([]);
  };

  const restore = () => {
    if (!undo) return;
    writeSaved(undo);
    // The Undo button unmounts; return focus to the status line.
    pendingFocusRef.current = undo.length === 0 ? "empty" : "status";
    setSaved(undo);
    setUndo(null);
  };

  if (saved.length === 0) {
    return (
      <>
        {undo && undo.length > 0 && (
          <p className="mt-4 flex flex-wrap items-center gap-3 rounded-xl bg-blue-50 px-4 py-3 text-sm font-medium text-blue-900 ring-1 ring-blue-100" role="status">
            Your saved list is now empty.
            <button type="button" onClick={restore} className="inline-flex min-h-10 items-center rounded-full bg-blue-600 px-4 py-1.5 font-bold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">
              Undo
            </button>
          </p>
        )}
      <div className="animate-scale-in mt-10 overflow-hidden rounded-[1.75rem] bg-white shadow-card ring-1 ring-slate-200/80">
        <span aria-hidden="true" className="signal-stripe block h-[3px]" />
        <div className="p-6 sm:p-10">
        <h2 ref={emptyHeadingRef} tabIndex={-1} className="font-display rounded-md text-[1.4rem] font-black leading-tight text-[#111827] outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 [text-wrap:balance]">Nothing saved yet</h2>
        <p className="mt-2.5 max-w-prose text-[0.95rem] leading-[1.7] text-slate-600 [text-wrap:pretty]">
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
      </div>
      </>
    );
  }

  const totalMinutes = items.reduce((sum, x) => sum + x.article.readingTime, 0);

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p ref={statusRef} tabIndex={-1} className="rounded-md px-1 py-0.5 text-sm font-medium text-slate-600 outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2" aria-live="polite">
          {saved.length} saved {saved.length === 1 ? "article" : "articles"}
          {items.length > 0 && <> · {totalMinutes} min of reading</>}
          {stale.length > 0 && (
            <> · {stale.length} no longer available</>
          )}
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
            <button type="button" onClick={restore} className="inline-flex min-h-10 items-center rounded-full bg-blue-600 px-4 py-1.5 font-bold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">
              Undo
            </button>
          </p>
        )}
      {items.length > 0 && (
      <ul className="mt-6 grid gap-5 sm:grid-cols-2 sm:gap-6">
        {items.map(({ entry, article }, i) => (
          <li
            key={article.slug}
            style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}
            className="animate-fade-up group relative flex flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-card ring-1 ring-slate-200/80 transition duration-300 ease-out hover:-translate-y-1.5 hover:shadow-card-hover hover:ring-blue-200 focus-within:-translate-y-1.5 focus-within:ring-2 focus-within:ring-blue-600 motion-reduce:translate-y-0 motion-reduce:hover:translate-y-0 motion-reduce:focus-within:translate-y-0"
          >
            <span aria-hidden="true" className="signal-stripe block h-[3px] shrink-0" />
            {article.image ? (
              <div className="relative block overflow-hidden bg-slate-100">
                <Image
                  src={article.image}
                  alt=""
                  width={1200}
                  height={675}
                  sizes="(max-width: 640px) 100vw, 480px"
                  quality={75}
                  unoptimized={article.image.endsWith(".svg")}
                  className="aspect-[16/9] w-full object-cover transition duration-700 ease-out group-hover:scale-[1.06] motion-reduce:scale-100 motion-reduce:group-hover:scale-100"
                />
                <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#111827]/25 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            ) : null}
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                <span className="inline-flex min-h-10 items-center rounded-full bg-blue-50 px-3.5 py-1.5 text-[13px] font-extrabold uppercase tracking-[0.08em] text-blue-700 ring-1 ring-inset ring-blue-100">
                  {article.category}
                </span>
                <span className="text-[13px] font-semibold text-slate-600">
                  {article.readingTime} min read
                </span>
              </div>
              <h2 className="font-display mt-3.5 break-words text-[1.3rem] font-black leading-[1.22] text-[#111827] [text-wrap:balance]">
                <Link href={`/blog/${article.slug}`} className="-my-2 inline-flex min-h-[44px] items-center rounded decoration-blue-300 decoration-2 underline-offset-4 transition-colors duration-300 group-hover:text-blue-800 group-hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">
                  {article.title}
                </Link>
              </h2>
              <p className="mt-2.5 line-clamp-3 flex-1 text-[0.95rem] leading-[1.65] text-slate-600 [text-wrap:pretty]">
                {article.description}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-slate-100 pt-4">
                <span className="text-[13px] font-medium text-slate-600">
                  {Number.isNaN(Date.parse(entry.savedAt))
                    ? "Saved on this device"
                    : `Saved ${new Date(entry.savedAt).toLocaleDateString(
                        "en-GB",
                        { day: "numeric", month: "short", year: "numeric" },
                      )}`}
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
      )}
      {stale.length > 0 && (
        <section aria-labelledby="saved-unavailable-heading" className="mt-10">
          <h2 id="saved-unavailable-heading" className="font-display text-[1.25rem] font-black leading-tight text-[#111827]">
            No longer available
          </h2>
          <p className="mt-2 max-w-prose text-sm leading-[1.7] text-slate-600 [text-wrap:pretty]">
            {stale.length === 1 ? "This guide has" : "These guides have"} been
            renamed or removed since you saved{" "}
            {stale.length === 1 ? "it" : "them"}, so{" "}
            {stale.length === 1 ? "it" : "they"} cannot be opened. You can
            remove {stale.length === 1 ? "it" : "them"} from your list here.
          </p>
          <ul className="mt-4 grid gap-3">
            {stale.map((entry) => (
              <li
                key={entry.slug}
                className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-2xl bg-white px-5 py-4 shadow-card ring-1 ring-slate-200/80"
              >
                <span className="min-w-0">
                  <span className="block break-words font-semibold leading-snug text-slate-800">
                    {entry.title}
                  </span>
                  <span className="mt-0.5 block text-[13px] font-medium text-slate-600">
                    {entry.savedAt
                      ? `Saved ${new Date(entry.savedAt).toLocaleDateString(
                          "en-GB",
                          { day: "numeric", month: "short", year: "numeric" },
                        )} · `
                      : ""}
                    No longer available
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => remove(entry.slug)}
                  aria-label={`Remove ${entry.title} from saved articles`}
                  className="inline-flex min-h-10 shrink-0 items-center rounded-full border border-[#E5E7EB] px-4 py-2 text-sm font-semibold text-slate-600 transition duration-300 hover:-translate-y-px hover:border-red-200 hover:text-red-600 active:scale-95 motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
      <p className="mt-8 max-w-prose text-sm leading-[1.7] text-slate-600 [text-wrap:pretty]">
        Saved articles are stored only in this browser on this device — they
        are not synced to an account and disappear if you clear site data.
      </p>
    </>
  );
}
