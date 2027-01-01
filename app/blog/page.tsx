import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import {
  CATEGORIES,
  SITE_NAME,
  SITE_URL,
  getAllArticles,
  type Article,
} from "@/lib/articles";
import { ArticleCard } from "@/components/ArticleCard";
import { LAB_TOOLS, normalizeSearchText, searchItems } from "@/lib/search";

const PAGE_SIZE = 9;

const BLOG_DESCRIPTION =
  "Browse every Tech & AI Tools Hub guide: practical AI tools, plain-English tech explainers, software comparisons and step-by-step how-tos, researched against official sources.";

/** Category hub introductions — what each topic covers and who it is
 * for, shown when a category filter is active so the filtered view
 * reads as a hub, not just a list. Copy describes only coverage the
 * site already publishes (see /about). */
const CATEGORY_INTROS: Record<string, { intro: string; startWith: string }> = {
  "AI Tools": {
    intro:
      "What the most useful AI assistants and apps can actually do, what their free plans include, and where the limits bite — so you can choose one tool well instead of paying for three that overlap.",
    startWith: "Start with a comparison if you are choosing, or an explainer if the jargon is the obstacle.",
  },
  "Tech Guides": {
    intro:
      "Plain-English explanations of the technology behind everyday tools — artificial intelligence, browsers, Wi-Fi, passwords and privacy — written for beginners, not engineers.",
    startWith: "Start with the beginner guide for the term you keep seeing, then follow its links deeper.",
  },
  "Software & Apps": {
    intro:
      "Free and affordable software for editing photos and videos, taking notes, writing and getting organised, with honest notes on what each free plan leaves out.",
    startWith: "Start with the free-options round-up for your job, then check the limits before you commit.",
  },
  "How-To": {
    intro:
      "Step-by-step tutorials you can follow in a few minutes: set up two-factor authentication, spot a phishing email, free up phone storage, and similar everyday jobs.",
    startWith: "Start with the tutorial for the job in front of you — each one lists what you need first.",
  },
  Reviews: {
    intro:
      "Honest comparisons based on publicly available information: features, free plans, limits and pricing as stated by each provider, with the shortcomings said out loud. No invented tests, no sponsored verdicts.",
    startWith: "Start with the head-to-head for the tools you are torn between, and check the official pricing before you pay.",
  },
  "Tech News": {
    intro:
      "What is changing in technology and what it means for everyday work, checked against the provider's own announcement before we report it.",
    startWith: "Start with the newest change that touches a tool you already use.",
  },
};

/**
 * Canonical: plain pagination is self-referencing (/blog?page=N for
 * page > 1) so deeper listing pages can be indexed in their own right,
 * while search/filter/sort views canonicalize to /blog to avoid
 * duplicate filtered URLs competing with the main listing.
 */
export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    category?: string;
    page?: string;
    sort?: string;
    length?: string;
    type?: string;
  }>;
}): Promise<Metadata> {
  const params = await searchParams;
  const hasFilters = Boolean(
    (params.q || "").trim() ||
      ((CATEGORIES as readonly string[]).includes(params.category || "") &&
        params.category) ||
      (SORT_OPTIONS.some((o) => o.value === params.sort) &&
        params.sort !== "newest") ||
      (LENGTH_OPTIONS.some((o) => o.value === params.length) &&
        params.length) ||
      params.type === "comparisons",
  );
  const requestedPage = parseInt(params.page || "1", 10);
  const totalPages = Math.max(
    1,
    Math.ceil(getAllArticles().length / PAGE_SIZE),
  );
  const page = hasFilters
    ? 1
    : Math.min(
        totalPages,
        Math.max(1, Number.isNaN(requestedPage) ? 1 : requestedPage),
      );
  const canonical =
    page > 1 ? `${SITE_URL}/blog?page=${page}` : `${SITE_URL}/blog`;
  const category = (CATEGORIES as readonly string[]).includes(
    params.category || "",
  )
    ? (params.category as string)
    : "";
  const title =
    params.type === "comparisons" && !category
      ? "Comparisons"
      : category
        ? category.endsWith("Guides")
      ? category
      : `${category} Guides`
    : page > 1
      ? `Blog — All Articles, Page ${page}`
      : "Blog — All Articles";
  const description = category
    ? (CATEGORY_INTROS[category]?.intro ?? BLOG_DESCRIPTION)
    : BLOG_DESCRIPTION;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: canonical,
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
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [
        {
          url: `${SITE_URL}/og-image.png`,
          alt: `${SITE_NAME} — Practical AI Tools, Tech Guides & Reviews`,
        },
      ],
    },
  };
}

/* ------------------------------------------------------------------ */
/* Filter state — everything lives in the URL so views are shareable.  */
/* ------------------------------------------------------------------ */

type SortKey = "newest" | "oldest" | "quickest" | "longest";
type LengthKey = "" | "short" | "medium" | "long";

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "quickest", label: "Quickest reads" },
  { value: "longest", label: "Longest reads" },
];

const LENGTH_OPTIONS: { value: LengthKey; label: string }[] = [
  { value: "", label: "All lengths" },
  { value: "short", label: "Under 5 min" },
  { value: "medium", label: "5–6 min" },
  { value: "long", label: "7+ min" },
];

function matchesLength(article: Article, length: LengthKey): boolean {
  if (length === "short") return article.readingTime < 5;
  if (length === "medium")
    return article.readingTime >= 5 && article.readingTime < 7;
  if (length === "long") return article.readingTime >= 7;
  return true;
}

type Filters = {
  q: string;
  category: string;
  sort: SortKey;
  length: LengthKey;
  /** "comparisons" = head-to-head guides only (title contains " vs "). */
  type: "" | "comparisons";
};

/** Build a /blog URL from filter state. Page 1 is omitted (canonical). */
function blogHref(filters: Filters, page = 1): string {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.category) params.set("category", filters.category);
  if (filters.sort !== "newest") params.set("sort", filters.sort);
  if (filters.length) params.set("length", filters.length);
  if (filters.type) params.set("type", filters.type);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/blog?${query}` : "/blog";
}

/**
 * Word-based search: every word in the query must appear somewhere in the
 * article's title, excerpt, description, category, tags or body text.
 * AND-term semantics with body fallback (tags only add matches).
 */
function matchesQuery(article: Article, terms: string[]): boolean {
  if (terms.length === 0) return true;
  const joined = [
    article.title,
    article.excerpt,
    article.description,
    article.category,
    article.tags.join(" "),
    article.content,
  ]
    .join("\n");
  const tokens = normalizeSearchText(joined).split(/[^a-z0-9]+/).filter(Boolean);
  const tokenSet = new Set(tokens);
  // Token-prefix matching, not substring: "ai" must not match
  // "available", "vs" must not match inside words. Short terms
  // (under 3 chars) need an exact token; longer terms may prefix
  // a token ("safe" -> "safely"). Hyphenated terms split into parts.
  return terms.every((term) => {
    const parts = term.split(/[^a-z0-9]+/).filter(Boolean);
    if (parts.length === 0) return true;
    return parts.every(
      (part) =>
        tokenSet.has(part) ||
        (part.length >= 3 && tokens.some((tok) => tok.startsWith(part))),
    );
  });
}

/**
 * Relevance score for search results: title matches outrank tag, category,
 * excerpt/description, then body-only matches. Used only when a query is
 * present and the sort is the default (newest); explicit sorts override.
 */
function relevanceScore(article: Article, terms: string[]): number {
  const title = normalizeSearchText(article.title);
  const titleWords = title.split(/[^a-z0-9]+/);
  const tags = article.tags.map((t) => normalizeSearchText(t));
  const category = normalizeSearchText(article.category);
  const excerpt = normalizeSearchText(`${article.excerpt} ${article.description}`);
  let score = 0;
  for (const term of terms) {
    if (titleWords.some((w) => w.startsWith(term))) score += 45;
    else if (title.includes(term)) score += 35;
    else if (tags.some((t) => t === term)) score += 30;
    else if (tags.some((t) => t.includes(term))) score += 20;
    else if (category.includes(term)) score += 15;
    else if (excerpt.includes(term)) score += 10;
    else score += 3; // body-only match
  }
  return score;
}

/** True when edit distance <= 1 (for "Did you mean" suggestions). */
function withinOneEdit(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
    } else {
      edits++;
      if (edits > 1) return false;
      if (a.length > b.length) i++;
      else if (b.length > a.length) j++;
      else {
        i++;
        j++;
      }
    }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

/**
 * "Did you mean" for zero-result searches: replace a query term with the
 * closest title/tag word within one edit, but only suggest it when the
 * corrected query actually returns results.
 */
function didYouMean(articles: Article[], terms: string[]): string | null {
  const vocab = new Set<string>();
  for (const a of articles) {
    for (const w of normalizeSearchText(a.title).split(/[^a-z0-9]+/)) {
      if (w.length >= 4) vocab.add(w);
    }
    for (const t of a.tags) {
      for (const w of normalizeSearchText(t).split(/[^a-z0-9]+/)) {
        if (w.length >= 4) vocab.add(w);
      }
    }
  }
  for (let idx = 0; idx < terms.length; idx++) {
    const term = terms[idx];
    if (term.length < 4 || vocab.has(term)) continue;
    const candidate = [...vocab].find(
      (w) => w !== term && withinOneEdit(w, term),
    );
    if (!candidate) continue;
    const corrected = terms.map((t, i) => (i === idx ? candidate : t));
    if (articles.some((a) => matchesQuery(a, corrected))) {
      return corrected.join(" ");
    }
  }
  return null;
}

function sortArticles(articles: Article[], sort: SortKey): Article[] {
  const byNewest = (a: Article, b: Article) =>
    a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
  const sorted = [...articles];
  switch (sort) {
    case "oldest":
      sorted.sort((a, b) => -byNewest(a, b));
      break;
    case "quickest":
      sorted.sort(
        (a, b) => a.readingTime - b.readingTime || byNewest(a, b),
      );
      break;
    case "longest":
      sorted.sort(
        (a, b) => b.readingTime - a.readingTime || byNewest(a, b),
      );
      break;
    default:
      sorted.sort(byNewest);
  }
  return sorted;
}

/**
 * Suggested topics for the empty state, derived from the
 * actual article titles: most frequent meaningful words, generic filler
 * removed. Every suggestion is guaranteed to return results.
 */
const SUGGESTION_STOPWORDS = new Set([
  "2026", "2027", "best", "free", "guide", "guides", "tools", "tool",
  "what", "your", "with", "from", "that", "this", "beginner", "beginners",
  "how", "use", "using", "everyday",
]);

function popularSearches(articles: Article[]): string[] {
  const counts = new Map<string, number>();
  for (const article of articles) {
    const words = new Set(
      article.title
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((w) => w.length >= 4 && !SUGGESTION_STOPWORDS.has(w)),
    );
    for (const word of words) counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  return [...counts.entries()]
    .filter(([, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 3)
    .map(([word]) => word);
}

/* ------------------------------------------------------------------ */
/* Shared chip styling                                                 */
/* ------------------------------------------------------------------ */

function chipClass(active: boolean): string {
  return active
    ? "inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#111827] px-4 py-2 text-[13px] font-bold text-white shadow-md shadow-slate-900/20 ring-1 ring-blue-600/30 transition duration-300 hover:-translate-y-px hover:bg-blue-700 active:scale-95 motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
    : "inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-bold text-slate-600 shadow-sm ring-1 ring-slate-200/80 transition duration-300 hover:-translate-y-0.5 hover:text-blue-700 hover:shadow-md hover:ring-blue-300 active:scale-95 motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2";
}

function chipCountClass(active: boolean): string {
  return active
    ? "rounded-full bg-white/15 px-1.5 transition-colors duration-300 py-0.5 font-mono text-[13px] leading-none text-blue-100"
    : "rounded-full bg-slate-100 px-1.5 transition-colors duration-300 py-0.5 font-mono text-[13px] leading-none text-slate-600";
}

const selectClass =
  "min-h-[52px] rounded-2xl border border-slate-200 bg-[#fafbfd] px-3.5 py-3.5 text-sm font-medium text-[#111827] outline-none transition duration-300 hover:border-blue-300 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10";

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    category?: string;
    page?: string;
    sort?: string;
    length?: string;
    type?: string;
  }>;
}) {
  const params = await searchParams;
  const rawQuery = (params.q || "").trim();
  const terms = normalizeSearchText(rawQuery).split(/\s+/).filter(Boolean);
  const category = (CATEGORIES as readonly string[]).includes(
    params.category || "",
  )
    ? (params.category as string)
    : "";
  const sort: SortKey = SORT_OPTIONS.some((o) => o.value === params.sort)
    ? (params.sort as SortKey)
    : "newest";
  const length: LengthKey = LENGTH_OPTIONS.some(
    (o) => o.value === params.length,
  )
    ? ((params.length || "") as LengthKey)
    : "";

  const type = params.type === "comparisons" ? "comparisons" : "";
  const filters: Filters = { q: rawQuery, category, sort, length, type };
  const hasFilters = Boolean(
    rawQuery || category || length || type || sort !== "newest",
  );

  const all = getAllArticles();

  // Facet base: search + length applied, category not yet — so category
  // chip counts stay accurate under the current search.
  const facetBase = all.filter(
    (a) =>
      matchesQuery(a, terms) &&
      matchesLength(a, length) &&
      (type !== "comparisons" || /\s+vs\s+/i.test(a.title)),
  );
  const categoryCounts = new Map(
    CATEGORIES.map((c) => [
      c,
      facetBase.filter((a) => a.category === c).length,
    ]),
  );

  // Length chip counts under the current search + category.
  const lengthBase = all.filter(
    (a) =>
      matchesQuery(a, terms) &&
      (!category || a.category === category) &&
      (type !== "comparisons" || /\s+vs\s+/i.test(a.title)),
  );
  const lengthCounts = new Map(
    LENGTH_OPTIONS.map((o) => [
      o.value,
      lengthBase.filter((a) => matchesLength(a, o.value)).length,
    ]),
  );

  const matched = facetBase.filter((a) => !category || a.category === category);
  // Search + default sort → relevance order (newest breaks ties).
  // Explicit sort choices always override relevance.
  const filtered =
    rawQuery && sort === "newest"
      ? [...matched].sort(
          (a, b) =>
            relevanceScore(b, terms) - relevanceScore(a, terms) ||
            (a.date < b.date ? 1 : a.date > b.date ? -1 : 0),
        )
      : sortArticles(matched, sort);

  // Lab tools matching the same search, shown above article results.
  const toolMatches = rawQuery ? searchItems(LAB_TOOLS, rawQuery, 3) : [];
  const suggestion =
    rawQuery && filtered.length === 0 ? didYouMean(all, terms) : null;

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const requestedPage = parseInt(params.page || "1", 10);
  const currentPage = Math.min(
    totalPages,
    Math.max(1, Number.isNaN(requestedPage) ? 1 : requestedPage),
  );
  const pageArticles = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  // Category hub featured picks: editor-featured guides in the active
  // category first, then the longest reads, excluding anything already
  // on this page of results so no guide is linked twice in one view.
  const categoryIntro = category ? CATEGORY_INTROS[category] : undefined;
  const categoryPicks =
    category && !rawQuery
      ? all
          .filter(
            (a) =>
              a.category === category &&
              matchesLength(a, length) &&
              !pageArticles.some((p) => p.slug === a.slug),
          )
          .sort(
            (a, b) =>
              Number(b.featured) - Number(a.featured) ||
              b.readingTime - a.readingTime ||
              (a.date < b.date ? 1 : -1),
          )
          .slice(0, 3)
      : [];

  const suggestions = popularSearches(all);

  // Topic-cluster discovery (unfiltered first page only): one editor
  // start-here pick per category — featured first, then the deeper
  // read — plus the most-used real tags, so readers can enter by
  // subject instead of scrolling the newest-first list.
  const showClusters = !hasFilters && currentPage === 1;
  const clusters = CATEGORIES.map((c) => {
    const inCategory = all.filter(
      (a) => a.category === c && !pageArticles.some((p) => p.slug === a.slug),
    );
    const startHere = [...inCategory].sort(
      (a, b) =>
        Number(b.featured) - Number(a.featured) ||
        b.readingTime - a.readingTime ||
        (a.date < b.date ? 1 : -1),
    )[0];
    return {
      category: c,
      count: all.filter((a) => a.category === c).length,
      startHere,
    };
  }).filter((c) => c.count > 0 && c.startHere);
  const tagCounts = new Map<string, number>();
  for (const a of all) {
    for (const tag of new Set(a.tags.map((t) => t.trim()).filter(Boolean))) {
      tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
    }
  }
  const popularTags = [...tagCounts.entries()]
    .filter(([, count]) => count >= 3)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 10);
  const lengthLabel = LENGTH_OPTIONS.find((o) => o.value === length)?.label;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="animate-fade-up max-w-3xl">
        <p className="flex items-center gap-2.5 font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-700">
          <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-blue-600" />
          The blog
          <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-blue-600 to-violet-400" />
          <span className="text-[13px] text-slate-600">{all.length} articles · {CATEGORIES.length} topics</span>
        </p>
        <h1 className="font-display mt-5 text-5xl font-black leading-[1.02] tracking-tight text-[#111827] sm:text-6xl">
          {category
            ? category.endsWith("Guides")
              ? category
              : `${category} guides`
            : type === "comparisons"
              ? "Comparisons"
              : "All articles"}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg sm:leading-relaxed">
          {categoryIntro
            ? categoryIntro.intro
            : type === "comparisons"
              ? "Every head-to-head guide in one place — options compared plainly, with the trade-offs stated and no winner declared by hype."
              : `Practical guides, honest reviews and simple explanations — every article on ${SITE_NAME}, in one place.`}
        </p>
        {categoryIntro && (
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
            {categoryIntro.startWith}
          </p>
        )}
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
          Researched against official sources and reviewed by a human editor
          before publication —{" "}
          <Link
            href="/editorial-policy"
            className="inline-flex min-h-[44px] items-center rounded font-bold text-blue-700 underline decoration-blue-300 decoration-2 underline-offset-4 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            our editorial policy
          </Link>
          .
        </p>
        <nav aria-label="Follow, saved articles and free tools" className="mt-5 flex flex-wrap items-center gap-2">
          <a href="/feed.xml" className="inline-flex min-h-[44px] items-center rounded-full bg-[#111827] px-4 py-2 text-sm font-bold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">
            Follow new guides by RSS
          </a>
          <Link href="/saved" className="inline-flex min-h-[44px] items-center rounded-full bg-white px-4 py-2 text-sm font-bold text-blue-700 ring-1 ring-slate-200 transition hover:ring-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">
            Your saved articles
          </Link>
          <Link href="/free-ai-tools-limits-tracker" className="inline-flex min-h-[44px] items-center rounded-full bg-white px-4 py-2 text-sm font-bold text-blue-700 ring-1 ring-slate-200 transition hover:ring-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">
            Free AI tools limits tracker
          </Link>
          <span className="text-sm text-slate-600">
            No newsletter yet and no email collected — RSS is the honest way to follow along.
          </span>
        </nav>
      </header>

      <form
        action="/blog"
        method="get"
        style={{ animationDelay: "80ms" }} className="animate-fade-up relative mt-10 flex flex-col gap-3 overflow-hidden rounded-[1.75rem] bg-white p-4 pt-5 shadow-[0_18px_45px_-24px_rgba(17,24,39,0.35)] ring-1 ring-slate-200/80 sm:flex-row sm:flex-wrap sm:items-center sm:p-5 sm:pt-6"
      >
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400" />
        {/* Preserve the length filter when searching/sorting via the form.
            No page field: submitting always returns to page 1. */}
        {length && <input type="hidden" name="length" value={length} />}
        {type && <input type="hidden" name="type" value={type} />}
        <div className="relative min-w-[220px] flex-1">
          <label htmlFor="blog-search" className="sr-only">Search articles</label>
          <span aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 hidden -translate-y-1/2 text-slate-500 sm:block">
            ⌕
          </span>
          <input
            id="blog-search"
            name="q"
            type="search"
            defaultValue={rawQuery}
            placeholder="Search articles…"
            className="min-h-[52px] w-full rounded-2xl border border-slate-200 bg-[#fafbfd] py-3.5 pl-4 pr-14 [&::-webkit-search-cancel-button]:hidden text-base text-[#111827] outline-none transition duration-300 hover:border-blue-300 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10 sm:pl-11"
          />
          {rawQuery && (
            <Link
              href={blogHref({ ...filters, q: "" })}
              aria-label="Clear search"
              title="Clear search"
              className="absolute right-1.5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-lg leading-none text-slate-600 transition duration-300 hover:rotate-90 hover:bg-blue-50 hover:text-blue-700 active:scale-90 motion-reduce:hover:rotate-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <span aria-hidden="true">×</span>
            </Link>
          )}
        </div>
        <label htmlFor="blog-category" className="sr-only">Filter by category</label>
        <select
          id="blog-category"
          name="category"
          defaultValue={category}
          className={selectClass}
        >
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <label htmlFor="blog-sort" className="sr-only">Sort articles</label>
        <select
          id="blog-sort"
          name="sort"
          defaultValue={sort}
          className={selectClass}
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <button
          type="submit"
          className="min-h-[52px] rounded-2xl bg-[#111827] px-7 py-3.5 text-sm font-bold text-white shadow-md shadow-slate-900/10 transition duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-[0_16px_32px_-14px_rgba(37,99,235,0.7)] active:scale-95 motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Filter
        </button>
        {hasFilters && (
          <Link
            href="/blog"
            className="inline-flex min-h-[52px] items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-center text-sm font-bold text-slate-700 transition duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-700 active:scale-95 motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Clear all
          </Link>
        )}
      </form>

      {/* Category quick-filter chips (counts reflect the current search) */}
      <div style={{ animationDelay: "140ms" }} className="animate-fade-up mt-6 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
        <Link
          href={blogHref({ ...filters, category: "" })}
          aria-current={!category ? "true" : undefined}
          className={chipClass(!category)}
        >
          All
          <span className={chipCountClass(!category)}>{facetBase.length}</span>
        </Link>
        {CATEGORIES.map((c) => (
          <Link
            key={c}
            href={blogHref({ ...filters, category: c })}
            aria-current={category === c ? "true" : undefined}
            className={chipClass(category === c)}
          >
            {c}
            <span className={chipCountClass(category === c)}>
              {categoryCounts.get(c) ?? 0}
            </span>
          </Link>
        ))}
      </div>

      {/* Reading-time filter chips (counts reflect search + category) */}
      <div style={{ animationDelay: "190ms" }} className="animate-fade-up mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by reading time">
        <span aria-hidden="true" className="mr-1 font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-slate-600">
          Reading time
        </span>
        {LENGTH_OPTIONS.map((o) => (
          <Link
            key={o.value || "all"}
            href={blogHref({ ...filters, length: o.value })}
            aria-current={length === o.value ? "true" : undefined}
            className={chipClass(length === o.value)}
          >
            {o.label}
            <span className={chipCountClass(length === o.value)}>
              {lengthCounts.get(o.value) ?? 0}
            </span>
          </Link>
        ))}
      </div>

      {showClusters && (
        <section aria-labelledby="clusters-heading" className="animate-fade-up mt-12">
          <p className="flex items-center gap-2.5 font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-700">
            <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-blue-600" />
            Browse by topic
          </p>
          <h2 id="clusters-heading" className="font-display mt-2.5 text-3xl font-black tracking-tight text-[#111827]">
            Start with a topic cluster
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">
            Not sure where to begin? Pick a subject, then its start-here
            guide — or open the whole cluster and filter by reading time.
          </p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {clusters.map(({ category: c, count, startHere }) => (
              <li key={c} className="flex flex-col rounded-[1.5rem] bg-white p-5 shadow-sm ring-1 ring-slate-200/80 transition hover:ring-blue-300">
                <p className="flex items-baseline justify-between gap-2">
                  <Link href={blogHref({ ...filters, category: c })} className="inline-flex min-h-[44px] items-center font-display text-lg font-black tracking-tight text-[#111827] transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
                    {c}
                  </Link>
                  <span className="font-mono text-[13px] font-bold text-slate-600">{count} guides</span>
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  Start here ({startHere.readingTime} min read):
                </p>
                <Link href={`/blog/${startHere.slug}`} className="mt-1 inline-flex min-h-[44px] flex-1 items-start font-bold leading-snug text-blue-700 underline decoration-blue-300 decoration-2 underline-offset-4 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
                  {startHere.title} →
                </Link>
              </li>
            ))}
          </ul>
          {popularTags.length > 0 && (
            <nav aria-label="Suggested topics" className="mt-6 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-slate-600">Suggested topics:</span>
              {popularTags.map(([tag, count]) => (
                <Link key={tag} href={blogHref({ q: tag, category: "", sort: "newest", length: "", type: "" })} className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[13px] font-bold text-slate-700 ring-1 ring-slate-200 transition hover:text-blue-700 hover:ring-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">
                  {tag}
                  <span className="rounded-full bg-slate-100 px-1.5 py-0.5 font-mono text-[13px] leading-none text-slate-600">{count}</span>
                </Link>
              ))}
            </nav>
          )}
        </section>
      )}

      <p
        style={{ animationDelay: "240ms" }} className="animate-fade-in mt-10 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm ring-1 ring-slate-200/80"
        role="status"
        aria-live="polite"
      >
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-gradient-to-br from-blue-600 to-violet-500" />
        <span>
          <span className="font-extrabold text-[#111827]">{filtered.length}</span>{" "}
          {rawQuery
            ? `${filtered.length === 1 ? "result" : "results"} for “${rawQuery}”`
            : filtered.length === 1
              ? "article"
              : "articles"}
          {category ? ` in ${category}` : ""}
          {length ? ` · ${lengthLabel}` : ""}
          {sort !== "newest"
            ? ` · ${SORT_OPTIONS.find((o) => o.value === sort)?.label}`
            : rawQuery
              ? " · best matches first"
              : ""}
        </span>
      </p>

      {toolMatches.length > 0 && (
        <section aria-label="Tools matching your search" className="mt-6">
          <h2 className="font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-700">
            Tools matching your search
          </h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {toolMatches.map(({ item }, i) => (
              <Link
                key={item.href}
                href={item.href}
                style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}
                className="animate-fade-up group rounded-[1.25rem] bg-[#111827] p-4 ring-1 ring-slate-900/10 transition duration-300 hover:-translate-y-1 hover:bg-[#16233f] hover:shadow-[0_20px_40px_-18px_rgba(37,99,235,0.65)] hover:ring-blue-400/40 active:scale-[0.99] motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <span className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-blue-300">
                  The Lab
                </span>
                <span className="font-display mt-1 block text-lg font-black leading-snug text-white transition-colors duration-300 group-hover:text-blue-200 group-hover:underline group-hover:decoration-blue-400 group-hover:underline-offset-4">
                  {item.title}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-slate-300">
                  {item.excerpt}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {categoryPicks.length > 0 && (
        <section aria-label={`Featured ${category} guides`} className="mt-10">
          <h2 className="font-display text-2xl font-black tracking-tight text-[#111827]">
            Featured {category} guides
          </h2>
          <p className="mt-1.5 max-w-2xl text-[0.95rem] leading-relaxed text-slate-600">
            The {category} guides we would read first — editor picks and the
            deeper reads, before the full list below.
          </p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-3">
            {categoryPicks.map((a) => (
              <li
                key={a.slug}
                className="flex flex-col rounded-[1.25rem] bg-white p-5 shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:ring-blue-300 focus-within:ring-2 focus-within:ring-blue-600 motion-reduce:hover:translate-y-0"
              >
                <h3 className="font-display text-lg font-black leading-snug tracking-tight text-[#111827]">
                  <Link
                    href={`/blog/${a.slug}`}
                    className="-my-2 inline-flex min-h-[44px] items-center rounded transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    {a.title}
                  </Link>
                </h3>
                <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">
                  {a.excerpt}
                </p>
                <p className="mt-3 font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-slate-600">
                  {a.readingTime} min read
                </p>
              </li>
            ))}
          </ul>
          <nav aria-label="Keep exploring" className="mt-6 flex flex-wrap items-center gap-2">
            <span className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-slate-600">Keep exploring:</span>
            {CATEGORIES.filter((c) => c !== category).map((c) => (
              <Link key={c} href={blogHref({ ...filters, category: c })} className="inline-flex min-h-[44px] items-center rounded-full bg-white px-4 py-2 text-[13px] font-bold text-slate-700 ring-1 ring-slate-200 transition hover:text-blue-700 hover:ring-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">
                {c}
              </Link>
            ))}
            <Link href="/tools" className="inline-flex min-h-[44px] items-center rounded-full bg-[#111827] px-4 py-2 text-[13px] font-bold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">
              Try a free Lab tool →
            </Link>
          </nav>
        </section>
      )}

      {filtered.length > 0 ? (
        <>
          <h2 className="sr-only">Articles</h2>
          <div className="mt-6 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {pageArticles.map((a, i) => (
              <ArticleCard
                key={a.slug}
                article={a}
                index={i}
                priority={i < 2}
                highlight={rawQuery || undefined}
              />
            ))}
          </div>
          {totalPages > 1 && (
            <nav aria-label="Blog pages" className="mt-14 flex flex-wrap items-center justify-center gap-2">
              {currentPage > 1 && (
                <Link
                  href={blogHref(filters, currentPage - 1)}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-700 hover:shadow-md active:scale-95 motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  ← Previous
                </Link>
              )}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <Link
                  key={p}
                  href={blogHref(filters, p)}
                  aria-current={p === currentPage ? "page" : undefined}
                  aria-label={`Page ${p} of ${totalPages}`}
                  className={
                    p === currentPage
                      ? "flex h-11 w-11 items-center justify-center rounded-full bg-[#111827] text-sm font-bold text-white shadow-md shadow-slate-900/20 ring-2 ring-blue-600/30 transition duration-300 hover:-translate-y-0.5 hover:bg-blue-700 active:scale-95 motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                      : "flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-sm font-bold text-slate-700 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-700 hover:shadow-md active:scale-95 motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                  }
                >
                  {p}
                </Link>
              ))}
              {currentPage < totalPages && (
                <Link
                  href={blogHref(filters, currentPage + 1)}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-700 hover:shadow-md active:scale-95 motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  Next →
                </Link>
              )}
            </nav>
          )}
          {totalPages > 1 && (
            <p className="mt-5 text-center font-mono text-[13px] font-semibold uppercase tracking-[0.16em] text-slate-600">
              Page {currentPage} of {totalPages} · {filtered.length}{" "}
              {filtered.length === 1 ? "article" : "articles"}
            </p>
          )}
        </>
      ) : (
        <div className="animate-fade-up relative mt-8 overflow-hidden rounded-[2rem] bg-white px-6 py-16 text-center shadow-[0_18px_45px_-24px_rgba(17,24,39,0.35)] ring-1 ring-slate-200/80">
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400" />
          <span
            aria-hidden="true"
            style={{ animationDelay: "90ms" }} className="animate-scale-in mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-50 to-violet-50 text-2xl text-blue-600 ring-1 ring-blue-100"
          >
            ⌕
          </span>
          <h2 className="font-display mt-6 text-2xl font-black tracking-tight text-[#111827]">
            No articles found
          </h2>
          <p className="mx-auto mt-2 max-w-md text-[0.95rem] leading-relaxed text-slate-600">
            We couldn&apos;t find anything
            {rawQuery ? ` matching “${rawQuery}”` : ""}
            {category ? ` in ${category}` : ""}
            {length ? ` with a reading time of ${lengthLabel}` : ""}. Try a
            different search term, or clear the filters to browse everything.
          </p>
          {suggestion && (
            <p className="mt-4 text-base text-slate-600">
              Did you mean{" "}
              <Link
                href={blogHref({ q: suggestion, category: "", sort: "newest", length: "", type: "" })}
                className="-my-2 inline-flex min-h-[44px] items-center font-bold text-blue-700 underline decoration-blue-300 decoration-2 underline-offset-4 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {suggestion}
              </Link>
              ?
            </p>
          )}
          {suggestions.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              <span className="text-[13px] font-bold uppercase tracking-wider text-slate-600">
                Suggested topics:
              </span>
              {suggestions.map((term) => (
                <Link
                  key={term}
                  href={blogHref({ q: term, category: "", sort: "newest", length: "", type: "" })}
                  className="inline-flex min-h-[44px] items-center rounded-full bg-[#f1f5f9] px-4 py-2 text-[13px] font-bold capitalize text-slate-700 transition duration-300 hover:-translate-y-0.5 hover:bg-blue-50 hover:text-blue-700 hover:shadow active:scale-95 motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  {term}
                </Link>
              ))}
            </div>
          )}
          <Link
            href="/blog"
            className="mt-8 inline-flex min-h-[48px] items-center rounded-full bg-[#111827] px-7 py-3 text-sm font-bold text-white shadow-md shadow-slate-900/15 transition duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-[0_16px_32px_-14px_rgba(37,99,235,0.7)] active:scale-95 motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Clear all filters
          </Link>
          <p className="mt-5 flex flex-wrap items-center justify-center gap-x-5 text-sm">
            <Link href="/tools" className="inline-flex min-h-[44px] items-center font-bold text-blue-700 underline decoration-blue-300 decoration-2 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
              Browse free Lab tools
            </Link>
            <Link href="/free-ai-tools-limits-tracker" className="inline-flex min-h-[44px] items-center font-bold text-blue-700 underline decoration-blue-300 decoration-2 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
              Free AI tools limits tracker
            </Link>
            <a href="/feed.xml" className="inline-flex min-h-[44px] items-center font-bold text-blue-700 underline decoration-blue-300 decoration-2 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
              Follow by RSS
            </a>
          </p>
        </div>
      )}
      {/* Escape clears the search. Delegated + URL-derived so it stays
          correct after soft navigation/filter changes (next/script is
          deduped by id, so a baked-in href would go stale). */}
      <Script id="blog-search-escape" strategy="afterInteractive">
        {`if(!window.__blogSearchEscape){window.__blogSearchEscape=1;document.addEventListener('keydown',function(e){var el=document.getElementById('blog-search');if(el&&e.target===el&&e.key==='Escape'&&el.value){var u=new URL(window.location.href);u.searchParams.delete('q');u.searchParams.delete('page');window.location.href=u.pathname+(u.search?u.search:'');}});}`}
      </Script>
    </div>
  );
}
