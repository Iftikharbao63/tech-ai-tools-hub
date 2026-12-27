"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  POPULAR_SEARCHES,
  clearRecentSearches,
  highlightParts,
  loadSearchIndex,
  readRecentSearches,
  saveRecentSearch,
  searchItems,
  type SearchItem,
} from "@/lib/search";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#fafbfd]";

function SearchIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.8" />
      <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function Highlighted({ text, query }: { text: string; query: string }) {
  return (
    <>
      {highlightParts(text, query).map((part, i) =>
        part.match ? (
          <mark key={i} className="rounded-[3px] bg-blue-100 px-px text-blue-900">
            {part.text}
          </mark>
        ) : (
          <span key={i}>{part.text}</span>
        ),
      )}
    </>
  );
}

export type SearchBoxProps = {
  variant: "header" | "home";
  /** Stable id for the input (header uses it for the "/" shortcut). */
  inputId?: string;
  autoFocus?: boolean;
  /** Called after a result/footer link is chosen (header closes its panel). */
  onNavigate?: () => void;
  /** Called on Escape when the dropdown is already closed. */
  onRequestClose?: () => void;
};

/**
 * Live site search over articles + Lab tools (lib/search.ts index).
 * Keyboard: ↑/↓ cycle results, Enter opens the active result (or goes to
 * the full /blog search), Esc closes. Recent searches are localStorage-only.
 * Without JS the form still submits to /blog?q= like a plain search form.
 */
export function SearchBox({
  variant,
  inputId,
  autoFocus = false,
  onNavigate,
  onRequestClose,
}: SearchBoxProps) {
  const router = useRouter();
  const pathname = usePathname();
  const reactId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const listboxId = `search-results-${reactId}`;
  const inputDomId = inputId ?? `search-input-${reactId}`;
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [recent, setRecent] = useState<string[]>([]);
  /* Search index is fetched lazily on first open/focus (shared module-level
     cache in lib/search.ts) instead of shipping in every page's HTML. */
  const [index, setIndex] = useState<SearchItem[] | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const trimmed = query.trim();
  const results = useMemo(
    () => (trimmed && index ? searchItems(index, trimmed, 9) : []),
    [index, trimmed],
  );
  /* Tools first, then articles — rank order kept within each group.
     This flat order is also the keyboard navigation order. */
  const ordered = useMemo(() => {
    const tools = results.filter((r) => r.item.kind === "tool");
    const articles = results.filter((r) => r.item.kind === "article");
    return [...tools, ...articles];
  }, [results]);
  const toolCount = ordered.filter((r) => r.item.kind === "tool").length;

  const close = useCallback(() => {
    setOpen(false);
    setActive(-1);
  }, []);

  /* Close on route change. */
  useEffect(() => {
    close();
  }, [pathname, close]);

  /* Close on outside click. */
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) close();
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open, close]);

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  const openDropdown = useCallback(() => {
    setRecent(readRecentSearches());
    setOpen(true);
    loadSearchIndex().then(setIndex);
  }, []);

  const runSearch = useCallback(
    (q: string) => {
      const value = q.trim();
      if (!value) return;
      saveRecentSearch(value);
      close();
      onNavigate?.();
      router.push(`/blog?q=${encodeURIComponent(value)}`);
    },
    [close, onNavigate, router],
  );

  const openResult = useCallback(
    (item: SearchItem) => {
      if (trimmed) saveRecentSearch(trimmed);
      close();
      onNavigate?.();
      router.push(item.href);
    },
    [close, onNavigate, router, trimmed],
  );

  const pickSuggestion = useCallback((value: string) => {
    setQuery(value);
    setActive(-1);
    setOpen(true);
    inputRef.current?.focus();
  }, []);

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (!open) {
        openDropdown();
        return;
      }
      if (ordered.length === 0) return;
      e.preventDefault();
      const delta = e.key === "ArrowDown" ? 1 : -1;
      setActive((prev) => {
        const next =
          prev === -1
            ? delta === 1
              ? 0
              : ordered.length - 1
            : (prev + delta + ordered.length) % ordered.length;
        requestAnimationFrame(() => {
          listRef.current
            ?.querySelector(`[data-search-index="${next}"]`)
            ?.scrollIntoView({ block: "nearest" });
        });
        return next;
      });
    } else if (e.key === "Escape") {
      if (open) {
        e.preventDefault();
        close();
      } else if (onRequestClose) {
        e.preventDefault();
        onRequestClose();
      } else {
        inputRef.current?.blur();
      }
    }
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (open && active >= 0 && ordered[active]) {
      openResult(ordered[active].item);
    } else {
      runSearch(query);
    }
  };

  const showEmptyState = open && !trimmed;
  const showResults = open && trimmed.length > 0;
  /* The listbox only exists when there are results to list; the
     combobox attributes below must describe that same state, not
     merely "dropdown open" (suggestions/empty states have no listbox). */
  const listboxVisible = showResults && ordered.length > 0;
  const liveMessage = !open
    ? ""
    : trimmed
      ? !index
        ? "Loading search"
        : ordered.length > 0
        ? `${ordered.length} result${ordered.length === 1 ? "" : "s"} for ${trimmed}`
        : `No results for ${trimmed}`
      : "Recent and suggested searches";

  const suggestionChips = (values: string[], label: string) => (
    <div className="flex flex-wrap gap-1.5 px-3 pb-1">
      {values.map((value, i) => (
        <button
          key={`${label}-${value}`}
          type="button"
          onClick={() => pickSuggestion(value)}
          style={{ animationDelay: `${i * 30}ms` }}
          className={`animate-fade-up inline-flex min-h-10 items-center rounded-full bg-[#f8fafc] px-3 py-1.5 text-sm font-semibold text-slate-700 ring-1 ring-inset ring-slate-200 transition-all duration-300 hover:-translate-y-px hover:bg-blue-50 hover:text-blue-700 hover:ring-blue-300 active:translate-y-0 active:scale-[0.98] motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 ${FOCUS_RING}`}
        >
          {value}
        </button>
      ))}
    </div>
  );

  const dropdownBody = !open ? null : (
    <>
      <p aria-live="polite" className="sr-only">
        {liveMessage}
      </p>

      {showEmptyState && (
        <div className="animate-fade-up py-2">
          {recent.length > 0 && (
            <>
              <div className="flex items-center justify-between px-4 pb-1.5 pt-2">
                <p className="font-mono text-[13px] font-bold uppercase tracking-[0.16em] text-slate-600">
                  Recent searches
                </p>
                <button
                  type="button"
                  onClick={() => {
                    clearRecentSearches();
                    setRecent([]);
                    // This button unmounts with the recent list; keep
                    // keyboard focus in the search input, not on <body>.
                    inputRef.current?.focus();
                  }}
                  className={`inline-flex min-h-10 items-center rounded-md px-2.5 py-1 text-[13px] font-bold text-blue-700 transition hover:bg-blue-50 ${FOCUS_RING}`}
                >
                  Clear all
                </button>
              </div>
              {suggestionChips(recent, "recent")}
            </>
          )}
          <p className="px-4 pb-1.5 pt-2.5 font-mono text-[13px] font-bold uppercase tracking-[0.16em] text-slate-600">
            Suggested searches
          </p>
          {suggestionChips(POPULAR_SEARCHES, "suggested")}
          <Link
            href="/blog"
            onClick={() => {
              close();
              onNavigate?.();
            }}
            className={`group mt-2 flex min-h-10 items-center justify-between border-t border-[#f1f5f9] px-4 py-2.5 text-sm font-bold text-blue-700 transition-colors duration-300 hover:bg-blue-50 ${FOCUS_RING}`}
          >
            Browse all articles
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0">→</span>
          </Link>
        </div>
      )}

      {showResults && !index && (
        <p className="px-4 py-4 text-sm font-semibold text-slate-600" role="status">
          Loading search…
        </p>
      )}

      {showResults && index && ordered.length === 0 && (
        <div className="animate-fade-up py-2">
          <p className="px-4 pb-1 pt-2.5 text-[15px] font-semibold text-slate-800">
            No matches for “{trimmed}”
          </p>
          <p className="px-4 pb-2 text-sm leading-relaxed text-slate-600">
            Try fewer words, or one of these suggested searches:
          </p>
          {suggestionChips(POPULAR_SEARCHES.slice(0, 4), "noresult")}
          <Link
            href={`/blog?q=${encodeURIComponent(trimmed)}`}
            onClick={() => {
              saveRecentSearch(trimmed);
              close();
              onNavigate?.();
            }}
            className={`group mt-2 flex min-h-10 items-center justify-between border-t border-[#f1f5f9] px-4 py-2.5 text-sm font-bold text-blue-700 transition-colors duration-300 hover:bg-blue-50 ${FOCUS_RING}`}
          >
            Search all guides for “{trimmed}”
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0">→</span>
          </Link>
        </div>
      )}

      {showResults && ordered.length > 0 && (
        <>
          <ul
            ref={listRef}
            id={listboxId}
            role="listbox"
            aria-label="Search results"
            className="max-h-[min(24rem,60dvh)] overflow-y-auto overscroll-contain p-1.5"
          >
            {ordered.map(({ item }, i) => (
              <li
                key={item.href}
                role="presentation"
                className="animate-fade-up"
                style={{ animationDelay: `${Math.min(i, 8) * 35}ms` }}
              >
                {i === 0 && toolCount > 0 && (
                  <p
                    aria-hidden="true"
                    className="px-3 pb-1 pt-2 font-mono text-[13px] font-bold uppercase tracking-[0.16em] text-slate-600"
                  >
                    Lab tools
                  </p>
                )}
                {i === toolCount && toolCount < ordered.length && (
                  <p
                    aria-hidden="true"
                    className="px-3 pb-1 pt-2 font-mono text-[13px] font-bold uppercase tracking-[0.16em] text-slate-600"
                  >
                    Articles
                  </p>
                )}
                <button
                  type="button"
                  tabIndex={-1}
                  id={`${listboxId}-option-${i}`}
                  data-search-index={i}
                  role="option"
                  aria-selected={i === active}
                  aria-label={`${item.title} — ${item.group}`}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => openResult(item)}
                  className={`flex min-h-10 w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-all duration-200 active:scale-[0.99] motion-reduce:active:scale-100 ${
                    i === active ? "translate-x-0.5 bg-blue-50 motion-reduce:translate-x-0" : "bg-transparent"
                  } ${FOCUS_RING}`}
                >
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 shrink-0 transition-transform duration-200 ${
                      i === active ? "scale-110 motion-reduce:scale-100" : ""
                    } ${item.kind === "tool" ? "text-violet-600" : "text-slate-600"}`}
                  >
                    {item.kind === "tool" ? (
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="none">
                        <path
                          d="M11.5 2.5a4 4 0 0 0-5.3 5.3L2.5 11.5a2.12 2.12 0 1 0 3 3l3.7-3.7a4 4 0 0 0 5.3-5.3l-2.6 2.6-2.1-.7-.7-2.1 2.4-2.9Z"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinejoin="round"
                        />
                      </svg>
                    ) : (
                      <SearchIcon size={15} />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] font-semibold leading-snug text-slate-800">
                      <Highlighted text={item.title} query={trimmed} />
                    </span>
                    <span className="mt-0.5 block truncate text-sm leading-snug text-slate-600">
                      <span className="font-mono text-[13px] font-bold uppercase tracking-[0.1em] text-blue-700">
                        {item.group}
                      </span>
                      {" · "}
                      {item.excerpt}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`mt-1 shrink-0 transition ${
                      i === active ? "translate-x-0.5 text-blue-700" : "text-slate-600"
                    }`}
                  >
                    →
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <Link
            href={`/blog?q=${encodeURIComponent(trimmed)}`}
            onClick={() => {
              saveRecentSearch(trimmed);
              close();
              onNavigate?.();
            }}
            className={`group flex min-h-10 items-center justify-between border-t border-[#f1f5f9] px-4 py-2.5 text-sm font-bold text-blue-700 transition-colors duration-300 hover:bg-blue-50 ${FOCUS_RING}`}
          >
            See all results for “{trimmed}”
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0">→</span>
          </Link>
        </>
      )}
    </>
  );

  const input = (
    <input
      ref={inputRef}
      id={inputDomId}
      name="q"
      type="search"
      role="combobox"
      aria-expanded={listboxVisible}
      aria-haspopup="listbox"
      aria-controls={listboxVisible ? listboxId : undefined}
      aria-activedescendant={
        listboxVisible && active >= 0 ? `${listboxId}-option-${active}` : undefined
      }
      aria-autocomplete="list"
      autoComplete="off"
      autoCapitalize="none"
      autoCorrect="off"
      spellCheck={false}
      enterKeyHint="search"
      value={query}
      onChange={(e) => {
        setQuery(e.target.value);
        setActive(-1);
        if (!open) openDropdown();
      }}
      onFocus={openDropdown}
      onKeyDown={onKeyDown}
      placeholder={
        variant === "home"
          ? "Search guides, tools and reviews…"
          : "Search guides and tools…"
      }
      className={
        variant === "home"
          ? "min-w-0 flex-1 rounded-full bg-transparent py-2.5 pl-4 pr-12 text-base text-slate-900 outline-none placeholder:text-slate-600 [&::-webkit-search-cancel-button]:hidden sm:px-1 sm:pr-1"
          : "min-w-0 flex-1 bg-transparent px-1 py-2.5 text-base text-slate-900 outline-none placeholder:text-slate-600 [&::-webkit-search-cancel-button]:hidden"
      }
    />
  );

  const clearButton = query ? (
    <button
      type="button"
      aria-label="Clear search"
      onClick={() => {
        setQuery("");
        setActive(-1);
        inputRef.current?.focus();
      }}
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-600 transition-all duration-300 hover:rotate-90 hover:bg-slate-100 hover:text-slate-800 active:scale-95 motion-reduce:hover:rotate-0 motion-reduce:active:scale-100 ${FOCUS_RING}`}
    >
      <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </button>
  ) : null;

  if (variant === "home") {
    return (
      <div ref={rootRef} className="relative mt-9 max-w-xl print:hidden">
        <form
          action="/blog"
          method="get"
          role="search"
          onSubmit={onSubmit}
          className="group relative flex flex-col gap-2 rounded-[1.4rem] bg-white p-2 shadow-[0_1px_3px_rgba(17,24,39,0.05),0_24px_48px_-24px_rgba(17,24,39,0.35)] ring-1 ring-slate-300 transition duration-300 focus-within:ring-2 focus-within:ring-blue-600 sm:flex-row sm:items-center sm:rounded-full"
        >
          <label htmlFor={inputDomId} className="sr-only">
            Search guides and tools
          </label>
          <span aria-hidden="true" className="hidden pl-3 text-slate-600 transition-all duration-300 group-focus-within:scale-110 group-focus-within:text-blue-700 motion-reduce:group-focus-within:scale-100 sm:block">
            <SearchIcon size={17} />
          </span>
          {input}
          {clearButton && (
            <span className="absolute right-3 top-3 sm:static">{clearButton}</span>
          )}
          <button
            type="submit"
            className="min-h-11 w-full shrink-0 rounded-full bg-gradient-to-r from-blue-700 to-blue-600 px-7 py-3 text-sm font-bold text-white shadow-[0_12px_24px_-10px_rgba(37,99,235,0.7)] transition duration-300 hover:-translate-y-px motion-reduce:hover:translate-y-0 hover:shadow-[0_16px_30px_-12px_rgba(37,99,235,0.75)] active:translate-y-0 active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:w-auto"
          >
            Search
          </button>
        </form>
        {open && (
          <div className="animate-dialog-in absolute inset-x-0 top-[calc(100%+0.5rem)] z-50 max-h-[min(28rem,70dvh)] overflow-y-auto overscroll-contain rounded-2xl bg-white text-left shadow-[0_28px_56px_-20px_rgba(17,24,39,0.4)] ring-1 ring-[#e5e7eb]">
            <div
              aria-hidden="true"
              className="h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-[#7c3aed]"
            />
            {dropdownBody}
          </div>
        )}
      </div>
    );
  }

  /* Header variant: input row + results in one card; the header positions it. */
  return (
    <div
      ref={rootRef}
      className="group max-h-[calc(100dvh-9rem)] overflow-y-auto overscroll-contain rounded-2xl bg-white shadow-[0_28px_56px_-20px_rgba(17,24,39,0.4)] ring-1 ring-slate-300 transition-shadow duration-300 focus-within:ring-2 focus-within:ring-blue-600"
    >
      <div
        aria-hidden="true"
        className="h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-[#7c3aed]"
      />
      <form
        action="/blog"
        method="get"
        role="search"
        onSubmit={onSubmit}
        className="flex items-center gap-2 border-b border-[#f1f5f9] px-4 py-1.5"
      >
        <label htmlFor={inputDomId} className="sr-only">
          Search guides and tools
        </label>
        <span aria-hidden="true" className="shrink-0 text-slate-600 transition-all duration-300 group-focus-within:scale-110 group-focus-within:text-blue-700 motion-reduce:group-focus-within:scale-100">
          <SearchIcon size={16} />
        </span>
        {input}
        {clearButton ?? (
          <kbd
            aria-hidden="true"
            className="shrink-0 rounded-md border border-[#e5e7eb] bg-[#f8fafc] px-2 py-0.5 font-mono text-[13px] font-bold text-slate-600"
          >
            esc
          </kbd>
        )}
      </form>
      {open && dropdownBody}
    </div>
  );
}
