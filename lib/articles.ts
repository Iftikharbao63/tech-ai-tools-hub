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

function inlineMd(s: string): string {
  // **bold** only — links are not used in article bodies by design.
  return escapeHtml(s).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

/** Base slug for a heading, before de-duplication. Strips Markdown emphasis. */
function slugifyHeadingText(text: string): string {
  const plain = text
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/[*`_]/g, "")
    .trim();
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
    const text = m[2]
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/[*`_]/g, "")
      .trim();
    if (!text) continue;
    items.push({
      id: uniqueHeadingId(slugifyHeadingText(text), used),
      text,
      level: m[1].length as 2 | 3,
    });
  }
  return items;
}

/** Minimal, safe Markdown renderer: ## / ### headings, paragraphs, - and 1. lists, **bold**. */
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

  for (const rawLine of lines) {
    const line = rawLine.trim();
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

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr + "T00:00:00Z");
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
