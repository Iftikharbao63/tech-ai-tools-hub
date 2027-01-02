/**
 * Shared site search: one lightweight index over articles + Lab tools,
 * used by the header search, homepage search, and blog search helpers.
 * Everything runs in the browser; recent searches stay in localStorage.
 */

export type SearchItem = {
  kind: "article" | "tool";
  title: string;
  href: string;
  /** Category for articles, "The Lab" for tools. */
  group: string;
  excerpt: string;
  tags: string[];
};

export const LAB_TOOLS: SearchItem[] = [
  { kind: "tool", title: "AI Subscription Cost Calculator", href: "/tools/ai-cost-calculator", group: "The Lab", excerpt: "What do my AI subscriptions really add up to?", tags: ["chatgpt", "claude", "cost", "price", "subscription", "calculator"] },
  { kind: "tool", title: "Password Strength Checker", href: "/tools/password-strength", group: "The Lab", excerpt: "Would my password survive a real attack?", tags: ["password", "security", "passphrase", "generator", "strength"] },
  { kind: "tool", title: "Reading Time Calculator", href: "/tools/reading-time", group: "The Lab", excerpt: "How long will this actually take to read?", tags: ["reading", "speaking", "words", "time", "readability"] },
  { kind: "tool", title: "Image Compressor", href: "/tools/image-compressor", group: "The Lab", excerpt: "How small can this image get?", tags: ["image", "compress", "photo", "resize", "jpg", "png", "webp"] },
  { kind: "tool", title: "Word Counter", href: "/tools/word-counter", group: "The Lab", excerpt: "How many words is that, exactly?", tags: ["words", "characters", "count", "keyword", "density", "essay"] },
  { kind: "tool", title: "QR Code Generator", href: "/tools/qr-code-generator", group: "The Lab", excerpt: "Turn a link or Wi-Fi details into a scannable code.", tags: ["qr", "code", "wifi", "scan", "generator"] },
  { kind: "tool", title: "JSON Formatter & Validator", href: "/tools/json-formatter", group: "The Lab", excerpt: "Is this JSON valid, and can I read it?", tags: ["json", "format", "validate", "minify", "developer"] },
  { kind: "tool", title: "Color Contrast Checker", href: "/tools/color-contrast-checker", group: "The Lab", excerpt: "Can everyone actually read this text?", tags: ["color", "colour", "contrast", "wcag", "accessibility", "hex"] },
  { kind: "tool", title: "Percentage Calculator", href: "/tools/percentage-calculator", group: "The Lab", excerpt: "Percentages without the headache.", tags: ["percentage", "percent", "discount", "tip", "calculator", "maths"] },
  { kind: "tool", title: "Free AI Tools Limits Tracker", href: "/free-ai-tools-limits-tracker", group: "The Lab", excerpt: "Verified free-plan limits for popular AI tools, checked against official pages.", tags: ["free", "limits", "chatgpt", "claude", "gemini", "notion", "pricing", "tracker"] },
  { kind: "tool", title: "AI Token Counter", href: "/tools/ai-token-counter", group: "The Lab", excerpt: "How many tokens is this prompt?", tags: ["token", "ai", "prompt", "api", "cost", "context"] },
];

type ArticleLike = {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  tags: string[];
};

export function buildSearchIndex(articles: ArticleLike[]): SearchItem[] {
  const articleItems: SearchItem[] = articles.map((a) => ({
    kind: "article",
    title: a.title,
    href: `/blog/${a.slug}`,
    group: a.category,
    excerpt: a.excerpt,
    tags: a.tags,
  }));
  return [...LAB_TOOLS, ...articleItems];
}

/**
 * Accent- and case-insensitive normalisation ("Café" -> "cafe").
 * Exported so the /blog search can share exactly this behaviour
 * instead of its own toLowerCase-only matching.
 */
export function normalizeSearchText(s: string): string {
  return s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
}

function normalize(s: string): string {
  return normalizeSearchText(s);
}

/**
 * Query terms: normalised, whitespace-split, with surrounding
 * punctuation trimmed so "chatgpt," or "(vpn)" still match.
 * Internal punctuation ("wi-fi", "two-factor") is kept.
 */
function queryTerms(query: string): string[] {
  return normalize(query)
    .split(/\s+/)
    .map((t) => t.replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, ""))
    .filter(Boolean);
}

/** Small Levenshtein check: true when edit distance <= 1 (for typo tolerance). */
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

function termScore(item: SearchItem, term: string): number {
  const title = normalize(item.title);
  const group = normalize(item.group);
  const excerpt = normalize(item.excerpt);
  const tags = item.tags.map(normalize);
  // Token-prefix matching only: substring matching made "ai" hit
  // "available" and "vs" hit inside unrelated words.
  const hasToken = (text: string) =>
    text
      .split(/[^a-z0-9]+/)
      .some((w) => w === term || (term.length >= 3 && w.startsWith(term)));
  if (title === term) return 100;
  if (title.startsWith(term)) return 60;
  if (hasToken(title)) return 45;
  if (tags.some((t) => t === term)) return 30;
  if (tags.some((t) => hasToken(t))) return 20;
  if (hasToken(group)) return 15;
  if (hasToken(excerpt)) return 10;
  // Typo tolerance for longer terms: one edit away from a title/tag word.
  if (term.length >= 5) {
    const words = [...title.split(/[^a-z0-9]+/), ...tags];
    if (words.some((w) => w.length >= 5 && withinOneEdit(w, term))) return 8;
  }
  return 0;
}

export type SearchResult = { item: SearchItem; score: number };

/**
 * Ranked search: every term must match somewhere (AND semantics, like the
 * blog search), title matches outrank tag/category/excerpt matches, and
 * tools get a small boost so "word counter" finds the tool first.
 */
export function searchItems(
  index: SearchItem[],
  query: string,
  limit = 8,
): SearchResult[] {
  const terms = queryTerms(query);
  if (terms.length === 0) return [];
  const results: SearchResult[] = [];
  for (const item of index) {
    let score = 0;
    let matched = true;
    for (const term of terms) {
      const s = termScore(item, term);
      if (s === 0) {
        matched = false;
        break;
      }
      score += s;
    }
    if (matched) {
      if (item.kind === "tool") score += 5;
      results.push({ item, score });
    }
  }
  return results.sort((a, b) => b.score - a.score).slice(0, limit);
}

/**
 * Split text into parts, flagging the ones matching any query term.
 * Matching is accent-insensitive, like searchItems: searching "cafe"
 * highlights "Café". Implemented by searching a normalised copy of the
 * text and mapping match ranges back to the original characters, so
 * the displayed text is never altered.
 */
export function highlightParts(
  text: string,
  query: string,
): { text: string; match: boolean }[] {
  const terms = queryTerms(query).filter((t) => t.length >= 2);
  if (terms.length === 0 || !text) return [{ text, match: false }];

  // Normalised text plus, per normalised character, the original
  // [start, end) range it came from (NFKD can expand one character
  // into several, or drop a combining mark entirely).
  let normalized = "";
  const ranges: [number, number][] = [];
  let index = 0;
  for (const ch of text) {
    const folded = normalize(ch);
    for (const foldedCh of folded) {
      normalized += foldedCh;
      ranges.push([index, index + ch.length]);
    }
    index += ch.length;
  }

  const hits: [number, number][] = [];
  for (const term of terms) {
    let from = 0;
    for (;;) {
      const at = normalized.indexOf(term, from);
      if (at === -1) break;
      hits.push([ranges[at][0], ranges[at + term.length - 1][1]]);
      from = at + 1;
    }
  }
  if (hits.length === 0) return [{ text, match: false }];

  hits.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const parts: { text: string; match: boolean }[] = [];
  let cursor = 0;
  for (const [start, end] of hits) {
    if (end <= cursor) continue; // fully inside a previous hit
    const hitStart = Math.max(start, cursor);
    if (hitStart > cursor) {
      parts.push({ text: text.slice(cursor, hitStart), match: false });
    }
    parts.push({ text: text.slice(hitStart, end), match: true });
    cursor = end;
  }
  if (cursor < text.length) {
    parts.push({ text: text.slice(cursor), match: false });
  }
  return parts.filter((part) => part.text.length > 0);
}

/* ---------------- Recent searches (localStorage only) ---------------- */

const RECENT_KEY = "recent-searches";
const RECENT_MAX = 6;

export function readRecentSearches(): string[] {
  try {
    const raw = window.localStorage.getItem(RECENT_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string").slice(0, RECENT_MAX)
      : [];
  } catch {
    return [];
  }
}

export function saveRecentSearch(query: string): string[] {
  const q = query.trim();
  if (!q) return readRecentSearches();
  const next = [q, ...readRecentSearches().filter((x) => x.toLowerCase() !== q.toLowerCase())].slice(0, RECENT_MAX);
  try {
    window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable — search still works */
  }
  return next;
}

export function clearRecentSearches(): void {
  try {
    window.localStorage.removeItem(RECENT_KEY);
  } catch {
    /* ignore */
  }
}

export const POPULAR_SEARCHES = [
  "VPN",
  "ChatGPT",
  "password manager",
  "QR code",
  "word counter",
  "two-factor authentication",
  "free AI tools",
  "image compressor",
];

/* ---------------- Lazy index loading (browser only) ---------------- */

let indexPromise: Promise<SearchItem[]> | null = null;

/**
 * Fetch the search index from /api/search-index on first use. The promise
 * is cached at module level, so the header and homepage search boxes share
 * one request per page load. On failure it resolves to the Lab tools only,
 * so tool search keeps working and article search falls back to /blog?q=.
 */
export function loadSearchIndex(): Promise<SearchItem[]> {
  if (!indexPromise) {
    indexPromise = fetch("/api/search-index")
      .then((res) => {
        if (!res.ok) throw new Error(`search index ${res.status}`);
        return res.json() as Promise<{ items: SearchItem[] }>;
      })
      .then((data) =>
        Array.isArray(data.items) && data.items.length > 0
          ? data.items
          : LAB_TOOLS,
      )
      .catch(() => {
        // Do not cache a failure for the whole page load: the next
        // search attempt should retry the fetch.
        indexPromise = null;
        return LAB_TOOLS;
      });
  }
  return indexPromise;
}

/* ---------------- Relevant Lab tools for an article ---------------- */

/**
 * Keyword lists per Lab tool, matched as whole tokens against an
 * article's slug + title + context (category, tags, excerpt).
 * The AI cost / token / limits-tracker entries are scored by the
 * gated rules in relevantTools below, not by these lists alone.
 */
export const TOOL_KEYWORDS: Record<string, string[]> = {
  "/tools/password-strength": ["password", "security", "two-factor", "2fa", "passkey", "phishing", "privacy", "vpn", "encryption", "extension", "permissions", "breach", "mfa", "scam", "fake", "incognito", "cookie"],
  // "recording": timing a narration/tutorial script before recording it.
  "/tools/reading-time": ["reading", "summarize", "document", "writing", "student", "essay", "notion", "template", "transcript", "lesson", "teacher", "speaking", "recording"],
  "/tools/image-compressor": ["image", "photo", "jpg", "png", "webp", "screenshot", "compress"],
  "/tools/word-counter": ["word", "writing", "essay", "grammar", "character", "resume", "email", "notion", "template", "transcription", "transcript", "speech", "audio", "meeting", "interview", "teacher", "lesson", "script", "narration", "recording"],
  // "hosting": a reader setting up a hosted site has a URL worth
  // sharing as a QR code; a DNS explainer alone does not imply that.
  "/tools/qr-code-generator": ["qr", "wifi", "wi-fi", "hosting"],
  "/tools/json-formatter": ["json", "api", "developer", "csv", "spreadsheet"],
  "/tools/color-contrast-checker": ["color", "colour", "contrast", "accessibility", "design", "readable"],
  "/tools/percentage-calculator": ["percentage", "discount", "budget", "expenses", "spreadsheet", "star", "shopping"],
};

const AI_BRANDS = ["chatgpt", "claude", "gemini"];

/**
 * Pick up to 3 Lab tools relevant to an article.
 *
 * A brand mention alone never triggers the AI Subscription Cost
 * Calculator: it needs money intent (subscription, or cost/pricing/
 * price/billing/cheaper/"free plan"/"paid plan" alongside a brand or
 * "ai"), or a multi-brand comparison ("ChatGPT vs Claude vs Gemini").
 * Generic "plan(s)" does not count, so lesson-planning articles are
 * not treated as pricing articles. Brand guides instead match the
 * AI Token Counter weakly (prompt/context length is the everyday
 * concern there), and strong token keywords (token, prompt, llm,
 * context window, hallucination) outweigh that. AI explainers
 * (artificial intelligence / machine learning / deep learning, or
 * learning with AI) also match the token counter: prompt and token
 * basics are the practical next step from those guides. The limits tracker
 * matches free-plan-limit articles about AI tools.
 *
 * Whole-token matching throughout: "word" must not match "password";
 * hyphenated keywords match when every part is a token; a trailing
 * plural "s" still counts ("passwords" matches "password").
 */
export function relevantTools(
  slug: string,
  title: string,
  context = "",
): SearchItem[] {
  const haystack = `${slug} ${title} ${context}`;
  const tokens = new Set(
    haystack.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean),
  );
  const hasToken = (t: string) => tokens.has(t) || tokens.has(`${t}s`);
  const count = (keywords: string[]) =>
    keywords.filter((k) => k.split("-").every(hasToken)).length;

  const brands = count(AI_BRANDS);
  const money = count(["cost", "pricing", "price", "billing", "cheaper"]);
  const phrase = ` ${haystack.toLowerCase().replace(/[^a-z0-9]+/g, " ")} `;
  const planPhrase = / (free|paid|pricing) plans? /.test(phrase) ? 1 : 0;
  const costIntent =
    (hasToken("subscription") ? 1 : 0) +
    (brands > 0 || hasToken("ai") ? money + planPhrase : 0);
  const comparison =
    brands >= 2 &&
    (hasToken("vs") || hasToken("compared") || hasToken("comparison"));
  const tokenStrong = count([
    "token",
    "prompt",
    "llm",
    "ai-agent",
    "hallucination",
    "context-window",
    "context",
    "artificial-intelligence",
    "machine-learning",
    "deep-learning",
    "ai-learning",
  ]);

  const scoreFor = (href: string): number => {
    switch (href) {
      case "/tools/ai-cost-calculator":
        return costIntent > 0 || comparison
          ? costIntent * 2 + (brands > 0 ? 1 : 0)
          : 0;
      case "/tools/ai-token-counter":
        return tokenStrong * 2 + (brands > 0 ? 1 : 0);
      case "/free-ai-tools-limits-tracker":
        return hasToken("limit") &&
          hasToken("free") &&
          (hasToken("ai") || brands > 0)
          ? 2
          : 0;
      case "/tools/image-compressor":
        // "compress a video" is not image intent: the tool cannot
        // compress video, so a bare "compress" hit on a video guide
        // must not surface it unless image terms are also present.
        return hasToken("video") &&
          count(["image", "photo", "jpg", "png", "webp", "screenshot"]) === 0
          ? 0
          : count(TOOL_KEYWORDS[href] ?? []);
      case "/tools/qr-code-generator":
        // Exact tool intent ("qr" in slug/title/context) outranks an
        // incidental single-keyword hit on another tool.
        return count(TOOL_KEYWORDS[href] ?? []) + (hasToken("qr") ? 2 : 0);
      default:
        return count(TOOL_KEYWORDS[href] ?? []);
    }
  };

  const scored = LAB_TOOLS.map((tool, index) => ({
    tool,
    index,
    score: scoreFor(tool.href),
  }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index);
  // A single weak keyword hit is noise when stronger matches exist:
  // with at least two tools scoring 2+, or any single tool scoring
  // 3+, drop the score-1 picks rather than padding the row with
  // barely-related cards (e.g. a VPN guide's lone "wi-fi"/"review"
  // hits next to a 3-point password/security match).
  // A brand-only token-counter hit (score 1, no token/prompt intent)
  // is padding when any other tool genuinely matches — e.g. a cover
  // letter guide already matching word counter / reading time via
  // "writing". Keep it only when nothing else matches.
  const visible = scored.filter(
    (x) =>
      !(
        x.tool.href === "/tools/ai-token-counter" &&
        tokenStrong === 0 &&
        scored.some((y) => y !== x && y.score > 0)
      ),
  );
  const strong = visible.filter((x) => x.score >= 2);
  const dropWeak = strong.length >= 2 || visible.some((x) => x.score >= 3);
  const picked = (dropWeak ? strong : visible).map((x) => x.tool);
  // No generic fallback: when nothing genuinely matches (CPU, DNS,
  // RAM explainers), an empty row is more honest than padding with
  // irrelevant cards. ArticleBody hides the strip when this is empty.
  return picked.slice(0, 3);
}
