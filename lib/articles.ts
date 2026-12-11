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
  author: string;
  readingTime: number;
  excerpt: string;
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

/** Minimal, safe Markdown renderer: ## / ### headings, paragraphs, - and 1. lists, **bold**. */
export function markdownToHtml(md: string): string {
  const lines = md.split("\n");
  const out: string[] = [];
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
      out.push(`<h2>${inlineMd(line.slice(3).trim())}</h2>`);
    } else if (line.startsWith("### ")) {
      flushPara();
      closeList();
      out.push(`<h3>${inlineMd(line.slice(4).trim())}</h3>`);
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
      author: String(data.author || "Tech & AI Tools Hub Editorial Team"),
      readingTime: Number(data.readingTime || 6),
      excerpt: String(data.excerpt || data.description || ""),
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
