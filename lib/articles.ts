import fs from "fs";
import path from "path";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://techaitools.blog";
export const SITE_NAME = "Tech & AI Tools Hub";
export const SITE_TAGLINE =
  "Practical guides and honest reviews of AI tools and everyday tech — free-plan limits checked, worked examples included, no hype or invented testing.";

export const CATEGORIES = [
  "AI Tools",
  "Tech Guides",
  "Software & Apps",
  "How-To",
  "Reviews",
  "Tech News",
] as const;

export type Article = {
  title: string;
  slug: string;
  description: string;
  category: string;
  date: string;
  /** Last-updated date. Falls back to `date` when frontmatter has no `updated`. */
  updated: string;
  author: string;
  /** Auto-computed from body word count (200 wpm, rounded up, min 1). */
  readingTime: number;
  /** Frontmatter tags, split into individual terms for search. */
  tags: string[];
  excerpt: string;
  /** Featured-image path, e.g. `/images/<slug>.svg`. Falls back to the
      per-article SVG when frontmatter has no `image`. */
  image: string;
  /** Descriptive alt for the featured illustration (frontmatter
      `imageAlt`); empty when not set yet. */
  imageAlt: string;
  featured: boolean;
  content: string; // markdown body
  html: string; // rendered HTML body
};

const CONTENT_DIR = path.join(process.cwd(), "content");

function parseFrontmatter(raw: string): { data: Record<string, string | boolean | number>; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) throw new Error("Article is missing frontmatter (--- block).");
  const data: Record<string, string | boolean | number> = {};
  for (const line of match[1].split("\n")) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let value: string | boolean | number = line
      .slice(idx + 1)
      .trim()
      .replace(/^"(.*)"$/, "$1")
      .replace(/^'(.*)'$/, "$1");
    if (value === "true") value = true;
    else if (value === "false") value = false;
    else if (/^\d+$/.test(value as string)) value = Number(value);
    data[key] = value;
  }
  return { data, body: match[2].trim() };
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Only http(s), site-relative, or anchor URLs are rendered as links/images. */
function isSafeHref(href: string): boolean {
  // Backslashes are rejected too: browsers resolve "/\evil.example"
  // as a protocol-relative URL to evil.example.
  return /^(https?:\/\/|\/(?!\/)|#)/.test(href) && !/[\s<>"\\]/.test(href);
}

/** Strip link/image Markdown down to its visible text (for headings/TOC). */
function stripInlineMd(s: string): string {
  return s
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/[*_]/g, "");
}

/**
 * Inline formatting for already-escaped text: `code`, images, links,
 * **bold**, *italic*. External links open in a new tab with noopener;
 * internal links (site-relative or anchor) stay in the same tab.
 */
function formatEscaped(text: string, inheritedCodeSpans?: string[]): string {
  const codeSpans: string[] = inheritedCodeSpans ?? [];
  let out = text.replace(/`([^`]+)`/g, (_m, code: string) => {
    codeSpans.push(`<code>${code}</code>`);
    return `\u0000${codeSpans.length - 1}\u0000`;
  });
  out = out.replace(
    /!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g,
    (_m, alt: string, src: string) =>
      isSafeHref(src)
        ? `<img src="${src}" alt="${alt}" loading="lazy" decoding="async" />`
        : alt,
  );
  out = out.replace(
    /\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g,
    (_m, label: string, href: string) => {
      if (!isSafeHref(href)) return label;
      const inner = formatEscaped(label, codeSpans);
      let external = false;
      if (/^https?:\/\//.test(href)) {
        try {
          external = new URL(href).origin !== new URL(SITE_URL).origin;
        } catch {
          external = true;
        }
      }
      return external
        ? `<a href="${href}" target="_blank" rel="noopener noreferrer">${inner}<span class="sr-only"> (opens in new tab)</span></a>`
        : `<a href="${href}">${inner}</a>`;
    },
  );
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>");
  out = out.replace(/\u0000(\d+)\u0000/g, (_m, i: string) => codeSpans[Number(i)]);
  return out;
}

function inlineMd(s: string): string {
  // Honour backslash escapes for punctuation (e.g. \<alerts@…\> in a
  // quoted example) instead of showing the backslash.
  return formatEscaped(
    escapeHtml(s).replace(/\\(&lt;|&gt;|&amp;|&quot;)/g, "$1"),
  );
}

/** Base slug for a heading, before de-duplication. Strips Markdown emphasis. */
function slugifyHeadingText(text: string): string {
  const plain = stripInlineMd(text).trim();
  return (
    plain
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "") || "section"
  );
}

/** Return a unique id for a heading, tracking repeats in `used`. */
function uniqueHeadingId(base: string, used: Map<string, number>): string {
  const count = used.get(base) ?? 0;
  used.set(base, count + 1);
  return count ? `${base}-${count}` : base;
}

export type TocItem = { id: string; text: string; level: 2 | 3 };

/** Table-of-contents entries from the article's H2/H3 headings, in order. */
export function extractToc(md: string): TocItem[] {
  const used = new Map<string, number>();
  const items: TocItem[] = [];
  let inFence = false;
  for (const rawLine of md.split("\n")) {
    const line = rawLine.trim();
    if (/^```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const m = line.match(/^(#{2,3})\s+(.*)$/);
    if (!m) continue;
    const text = stripInlineMd(m[2]).trim();
    if (!text) continue;
    items.push({
      id: uniqueHeadingId(slugifyHeadingText(text), used),
      text,
      level: m[1].length as 2 | 3,
    });
  }
  return items;
}

/** Split a Markdown table row (`| a | b |`) into trimmed cells. */
function splitTableRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\||\|$/g, "");
  return trimmed.split("|").map((c) => c.trim());
}

/**
 * Parse a Markdown table separator row (`| --- | :---: | ---: |`).
 * Returns per-column alignment, or null when the line is not a separator.
 */
function parseTableSep(line: string): ("left" | "center" | "right")[] | null {
  const cells = splitTableRow(line);
  if (cells.length === 0) return null;
  const aligns: ("left" | "center" | "right")[] = [];
  for (const cell of cells) {
    if (/^:?-+:?$/.test(cell)) {
      aligns.push(
        cell.startsWith(":") && cell.endsWith(":")
          ? "center"
          : cell.endsWith(":")
            ? "right"
            : "left",
      );
    } else {
      return null;
    }
  }
  return aligns;
}

/**
 * Minimal, safe Markdown renderer: ## / ### headings, paragraphs, - and 1.
 * lists, `code`, fenced code blocks, > blockquotes, images, links,
 * **bold**, *italic*, and | tables |.
 */
export function markdownToHtml(md: string): string {
  const lines = md.split("\n");
  const out: string[] = [];
  const usedIds = new Map<string, number>();
  let inList: "ul" | "ol" | null = null;
  let para: string[] = [];

  const flushPara = () => {
    if (para.length) {
      out.push(`<p>${inlineMd(para.join(" "))}</p>`);
      para = [];
    }
  };
  const closeList = () => {
    if (inList) {
      out.push(`</${inList}>`);
      inList = null;
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const line = rawLine.trim();

    // Fenced code block: ``` with an optional language tag, closed by
    // a bare ``` line (or the end of the article). Content is verbatim
    // — HTML-escaped, with no inline formatting applied inside.
    if (/^```[^`]*$/.test(line)) {
      flushPara();
      closeList();
      const code: string[] = [];
      i++;
      while (i < lines.length && !/^```\s*$/.test(lines[i].trim())) {
        code.push(lines[i]);
        i++;
      }
      // i is on the closing fence (or past the end); the loop's i++
      // moves past it.
      out.push(
        `<pre tabindex="0" role="region" aria-label="Code sample"><code>${escapeHtml(code.join("\n"))}</code></pre>`,
      );
      continue;
    }

    // Blockquote: consecutive "> " lines, where a bare ">" starts a
    // new quoted paragraph. Inline formatting applies inside.
    if (/^>(?:\s|$)/.test(line)) {
      flushPara();
      closeList();
      const paras: string[][] = [[]];
      while (i < lines.length) {
        const m = lines[i].trim().match(/^>\s?(.*)$/);
        if (!m) break;
        if (m[1].trim()) paras[paras.length - 1].push(m[1].trim());
        else if (paras[paras.length - 1].length) paras.push([]);
        i++;
      }
      i--; // the loop's i++ lands on the first non-quote line
      const inner = paras
        .filter((p) => p.length)
        .map((p) => `<p>${inlineMd(p.join(" "))}</p>`)
        .join("");
      if (inner) out.push(`<blockquote>${inner}</blockquote>`);
      continue;
    }

    // Table: header row followed by a separator row.
    if (line.startsWith("|")) {
      const sep = parseTableSep((lines[i + 1] ?? "").trim());
      if (sep) {
        flushPara();
        closeList();
        const headerCells = splitTableRow(line);
        const align = (j: number) => sep[j] ?? "left";
        out.push(
          '<div class="table-wrap overflow-x-auto rounded-xl border border-slate-200" tabindex="0" role="region" aria-label="Table">',
        );
        out.push('<table class="w-full min-w-[36rem] border-collapse text-sm">');
        out.push(
          "<thead><tr>" +
            headerCells
              .map(
                (c, j) =>
                  `<th scope="col" class="border-b border-slate-200 bg-slate-50 px-3 py-2.5 text-left font-bold text-slate-900" style="text-align:${align(j)}">${inlineMd(c)}</th>`,
              )
              .join("") +
            "</tr></thead>",
        );
        out.push("<tbody>");
        i += 2;
        while (i < lines.length && lines[i].trim().startsWith("|")) {
          const cells = splitTableRow(lines[i].trim());
          out.push(
            "<tr>" +
              cells
                .map(
                  (c, j) =>
                    `<td class="border-b border-slate-200 px-3 py-2 align-top text-slate-600" style="text-align:${align(j)}">${inlineMd(c)}</td>`,
                )
                .join("") +
              "</tr>",
          );
          i++;
        }
        out.push("</tbody></table></div>");
        i--;
        continue;
      }
    }

    if (line.startsWith("## ")) {
      flushPara();
      closeList();
      const text = line.slice(3).trim();
      const id = uniqueHeadingId(slugifyHeadingText(text), usedIds);
      out.push(`<h2 id="${id}" style="scroll-margin-top:5rem">${inlineMd(text)}</h2>`);
    } else if (line.startsWith("### ")) {
      flushPara();
      closeList();
      const text = line.slice(4).trim();
      const id = uniqueHeadingId(slugifyHeadingText(text), usedIds);
      out.push(`<h3 id="${id}" style="scroll-margin-top:5rem">${inlineMd(text)}</h3>`);
    } else if (/^[-*] /.test(line)) {
      flushPara();
      if (inList !== "ul") {
        closeList();
        out.push("<ul>");
        inList = "ul";
      }
      out.push(`<li>${inlineMd(line.replace(/^[-*] /, ""))}</li>`);
    } else if (/^\d+\. /.test(line)) {
      flushPara();
      if (inList !== "ol") {
        closeList();
        out.push("<ol>");
        inList = "ol";
      }
      out.push(`<li>${inlineMd(line.replace(/^\d+\. /, ""))}</li>`);
    } else if (line === "") {
      flushPara();
      closeList();
    } else {
      para.push(line);
    }
  }
  flushPara();
  closeList();
  return out.join("\n");
}

/** Split a paragraph into sentences (a terminator followed by a capital
    starts a new sentence, so "e.g." mid-sentence does not split). */
function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+(?=[A-Z0-9"“])/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/** Lead-in openers that introduce a section instead of stating a point. */
const LEAD_IN =
  /^(before you|first,|here is|here are|let'?s|in this|below is|below are|this section|this guide)/i;

/** First substantive sentence in a section body: at least 50 characters,
    not ending in a colon, and not a lead-in. Paragraphs are scanned in
    order; tables, lists, headings, quotes, code and bold-only lines are
    skipped. */
function firstSectionSentence(body: string[]): string | null {
  const paras: string[] = [];
  let cur: string[] = [];
  const flush = () => {
    if (cur.length) {
      paras.push(cur.join(" "));
      cur = [];
    }
  };
  for (const line of body) {
    if (!line) {
      flush();
      continue;
    }
    if (/^(#|\||[-*]\s|\d+\.\s|>|```|!\[)/.test(line)) {
      flush();
      continue;
    }
    if (/^\*\*.+\*\*$/.test(line)) {
      flush();
      continue;
    }
    cur.push(line);
  }
  flush();
  for (const para of paras) {
    const plain = stripInlineMd(para).trim();
    for (const sentence of splitSentences(plain)) {
      if (sentence.length < 50) continue;
      if (sentence.endsWith(":")) continue;
      if (LEAD_IN.test(sentence)) continue;
      // Skip example prompts and sentences with an unbalanced quote —
      // both read as fragments outside their paragraph.
      if (/^(example prompt|for example|e\.g\.)/i.test(sentence)) continue;
      if (((sentence.match(/"/g) || []).length % 2) === 1) continue;
      // Skip first-person anecdote/example sentences. A worked example
      // ("We met Tuesday about the website redesign, and I will send
      // the revised quote by Friday.") recounts one specific episode,
      // not a general point. General guidance is written in second
      // person or impersonal voice, so a first-person sentence is only
      // skipped when it also reads as an anecdote: a past-tense verb,
      // or a weekday anchoring it to a specific occasion. Present-tense
      // first-person sentences ("We recommend…") still pass.
      if (
        /^(i|we|my)\b/i.test(sentence) &&
        (/\b(met|sent|wrote|tried|used|asked|told|said|did|went|bought|saw|found|noticed|decided|changed|finished|started|moved|paid|chose|picked|booked|called|emailed|drafted|edited|submitted)\b/i.test(
          sentence,
        ) ||
          /\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i.test(sentence))
      )
        continue;
      return sentence.length > 200
        ? sentence.slice(0, 197).replace(/\s+\S*$/, "") + "…"
        : sentence;
    }
  }
  return null;
}

/**
 * Key takeaways: up to 3 short points derived ONLY from the article's
 * own words — the first substantive sentence of the first paragraph
 * under each of the first qualifying H2 sections. The FAQ, Sources and
 * methodology sections are skipped. Numbered sections (e.g. "1. Use
 * Strong Passwords") are skipped on the first pass and only used if
 * fewer than 2 takeaways were found, so list-style articles still get
 * a box. Returns [] when fewer than 2 usable points exist, so the box
 * is only shown when it is meaningful.
 */
export function extractKeyTakeaways(md: string): string[] {
  const SKIP =
    /frequently asked questions|sources|further reading|how we compare|review methodology/i;
  const sections: { heading: string; body: string[] }[] = [];
  let current: { heading: string; body: string[] } | null = null;
  for (const rawLine of md.split("\n")) {
    const line = rawLine.trim();
    const h = line.match(/^##\s+(.*)$/);
    if (h) {
      if (current) sections.push(current);
      current = { heading: stripInlineMd(h[1]).trim(), body: [] };
    } else if (current) {
      current.body.push(line);
    }
  }
  if (current) sections.push(current);

  const collect = (includeNumbered: boolean): string[] => {
    const out: string[] = [];
    for (const section of sections) {
      if (out.length >= 3) break;
      if (SKIP.test(section.heading)) continue;
      if (!includeNumbered && /^\d+\.\s/.test(section.heading)) continue;
      const sentence = firstSectionSentence(section.body);
      if (sentence) out.push(sentence);
    }
    return out;
  };

  let takeaways = collect(false);
  if (takeaways.length < 2) takeaways = collect(true);
  return takeaways.length >= 2 ? takeaways : [];
}

/**
 * Extract FAQ pairs from a "## Frequently Asked Questions" section.
 * Questions may be bold lines (**Question?**) or ### headings. Extraction
 * stops at the next ## heading (e.g. Sources & Further Reading), and
 * Markdown link/emphasis syntax is stripped from answers so the FAQ
 * schema carries clean plain text.
 */
export function extractFaq(md: string): { question: string; answer: string }[] {
  const faq: { question: string; answer: string }[] = [];
  const lines = md.split("\n").map((l) => l.trim());
  let inFaq = false;
  let current: { question: string; answer: string } | null = null;
  const push = () => {
    if (current) faq.push(current);
    current = null;
  };
  for (const line of lines) {
    if (/^##\s+Frequently Asked Questions\b/i.test(line)) {
      inFaq = true;
      continue;
    }
    if (!inFaq) continue;
    if (/^##\s+/.test(line)) break; // next section ends the FAQ
    const headingQ = line.match(/^###\s+(.+)$/);
    const boldQ = line.match(/^\*\*(.+?)\*\*$/);
    const rawQ = headingQ?.[1] ?? boldQ?.[1];
    if (rawQ) {
      push();
      const question = stripInlineMd(rawQ).trim().replace(/\?$/, "") + "?";
      current = { question, answer: "" };
    } else if (current && line) {
      const clean = stripInlineMd(line).trim();
      if (clean) {
        current.answer = current.answer ? `${current.answer} ${clean}` : clean;
      }
    }
  }
  push();
  return faq.filter((f) => f.question && f.answer);
}

let articlesCache: Article[] | null = null;

export function getAllArticles(): Article[] {
  if (articlesCache) return [...articlesCache];
  if (!fs.existsSync(CONTENT_DIR)) return [];
  const files = fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".md"))
    .sort();
  const articles = files.map((file) => {
    const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf-8");
    const { data, body } = parseFrontmatter(raw);
    return {
      title: String(data.title || ""),
      slug: String(data.slug || file.replace(/\.md$/, "")),
      description: String(data.description || ""),
      category: String(data.category || "Tech Guides"),
      date: String(data.date || "2026-12-11"),
      updated: String(data.updated || data.date || "2026-12-11"),
      author: String(data.author || "Tech & AI Tools Hub Editorial Team"),
      readingTime: Math.max(
        1,
        Math.ceil(body.split(/\s+/).filter(Boolean).length / 200),
      ),
      tags: String(data.tags || "")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      excerpt: String(data.excerpt || data.description || ""),
      image: String(
        data.image ||
          `/images/${String(data.slug || file.replace(/\.md$/, ""))}.svg`,
      ),
      imageAlt: String(data.imageAlt || ""),
      featured: data.featured === true,
      content: body,
      html: markdownToHtml(body),
    } as Article;
  });
  // Newest first; slug tie-break keeps same-date order deterministic.
  articles.sort((a, b) =>
    a.date === b.date ? a.slug.localeCompare(b.slug) : a.date < b.date ? 1 : -1,
  );
  articlesCache = articles;
  return [...articles];
}

export function getArticleBySlug(slug: string): Article | undefined {
  return getAllArticles().find((a) => a.slug === slug);
}

/**
 * Resolve an article's featured image to a site-relative path that
 * actually exists under public/images/.
 * Preference order: the frontmatter `image` field (the new .jpg files),
 * then the per-article .svg, then the per-article .jpg. Returns null
 * when no file exists, so callers can omit the image instead of
 * linking a broken one. Only site-relative /images/ paths are accepted.
 */
export function resolveFeaturedImage(article: Article): string | null {
  const candidates = [
    article.image,
    `/images/${article.slug}.svg`,
    `/images/${article.slug}.jpg`,
  ];
  const seen = new Set<string>();
  for (const candidate of candidates) {
    if (!candidate || seen.has(candidate)) continue;
    seen.add(candidate);
    if (!/^\/images\/[A-Za-z0-9._-]+\.(jpg|jpeg|png|webp|svg)$/i.test(candidate)) continue;
    if (fs.existsSync(path.join(process.cwd(), "public", candidate))) {
      return candidate;
    }
  }
  return null;
}

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr + "T00:00:00Z");
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
