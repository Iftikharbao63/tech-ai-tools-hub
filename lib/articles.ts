import fs from "fs";
import path from "path";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://techaitools.blog";
export const SITE_NAME = "Tech & AI Tools Hub";
export const SITE_TAGLINE =
  "Practical guides, honest reviews and simple explanations of the AI tools and technology shaping everyday work.";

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
  readingTime: number;
  excerpt: string;
  /** Featured-image path, e.g. `/images/<slug>.svg`. Falls back to the
      per-article SVG when frontmatter has no `image`. */
  image: string;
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
    .replace(/>/g, "&gt;");
}

/** Only http(s), site-relative, or anchor URLs are rendered as links/images. */
function isSafeHref(href: string): boolean {
  return /^(https?:\/\/|\/|#)/.test(href) && !/[\s<>"]/.test(href);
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
function formatEscaped(text: string): string {
  const codeSpans: string[] = [];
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
      const inner = formatEscaped(label);
      const external =
        /^https?:\/\//.test(href) && !href.startsWith(SITE_URL);
      return external
        ? `<a href="${href}" target="_blank" rel="noopener noreferrer">${inner}</a>`
        : `<a href="${href}">${inner}</a>`;
    },
  );
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>");
  out = out.replace(/\u0000(\d+)\u0000/g, (_m, i: string) => codeSpans[Number(i)]);
  return out;
}

function inlineMd(s: string): string {
  return formatEscaped(escapeHtml(s));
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
  for (const rawLine of md.split("\n")) {
    const line = rawLine.trim();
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
 * lists, `code`, images, links, **bold**, *italic*, and | tables |.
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

    // Table: header row followed by a separator row.
    if (line.startsWith("|")) {
      const sep = parseTableSep((lines[i + 1] ?? "").trim());
      if (sep) {
        flushPara();
        closeList();
        const headerCells = splitTableRow(line);
        const align = (j: number) => sep[j] ?? "left";
        out.push(
          '<div class="table-wrap overflow-x-auto rounded-xl border border-slate-200">',
        );
        out.push('<table class="w-full border-collapse text-sm">');
        out.push(
          "<thead><tr>" +
            headerCells
              .map(
                (c, j) =>
                  `<th class="border-b border-slate-200 bg-slate-50 px-3 py-2.5 text-left font-bold text-slate-900" style="text-align:${align(j)}">${inlineMd(c)}</th>`,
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

/** Extract FAQ pairs from a "## Frequently Asked Questions" section. */
export function extractFaq(md: string): { question: string; answer: string }[] {
  const faq: { question: string; answer: string }[] = [];
  const section = md.split(/## Frequently Asked Questions/i)[1];
  if (!section) return faq;
  const lines = section.split("\n").map((l) => l.trim());
  let current: { question: string; answer: string } | null = null;
  for (const line of lines) {
    const q = line.match(/^\*\*(.+?)\*\*$/);
    if (q) {
      if (current) faq.push(current);
      current = { question: q[1].replace(/\?$/, "") + "?", answer: "" };
    } else if (current && line) {
      current.answer = current.answer ? `${current.answer} ${line}` : line;
    }
  }
  if (current) faq.push(current);
  return faq.filter((f) => f.question && f.answer);
}

export function getAllArticles(): Article[] {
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
      readingTime: Number(data.readingTime || 6),
      excerpt: String(data.excerpt || data.description || ""),
      image: String(
        data.image ||
          `/images/${String(data.slug || file.replace(/\.md$/, ""))}.svg`,
      ),
      featured: data.featured === true,
      content: body,
      html: markdownToHtml(body),
    } as Article;
  });
  // Newest first.
  return articles.sort((a, b) => (a.date < b.date ? 1 : -1));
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
