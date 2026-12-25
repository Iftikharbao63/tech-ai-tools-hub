import { SITE_NAME, SITE_TAGLINE, SITE_URL, getAllArticles } from "@/lib/articles";

/** Static RSS 2.0 feed of the latest articles, regenerated at build time.
 *  Helps feed readers and discovery services find new posts quickly. */
export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const articles = [...getAllArticles()]
    .sort((a, b) => (b.updated ?? b.date).localeCompare(a.updated ?? a.date))
    .slice(0, 50);
  const lastBuild = articles[0]?.updated ?? articles[0]?.date;
  const items = articles
    .map((a) => {
      const url = `${SITE_URL}/blog/${a.slug}`;
      // pubDate is the original publication date; updates are noted in
      // the description so deepened guides do not reappear as new posts.
      const pubDate = new Date(`${a.date}T08:00:00Z`).toUTCString();
      const updatedNote = a.updated && a.updated > a.date ? ` (Updated ${a.updated}.)` : "";
      return `    <item>
      <title>${escapeXml(a.title)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <description>${escapeXml(a.description + updatedNote)}</description>
      <category>${escapeXml(a.category)}</category>
      <pubDate>${pubDate}</pubDate>
    </item>`;
    })
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_NAME)}</title>
    <link>${SITE_URL}</link>
    <description>${escapeXml(SITE_TAGLINE)}</description>
    <language>en-gb</language>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${lastBuild ? `    <lastBuildDate>${new Date(`${lastBuild}T08:00:00Z`).toUTCString()}</lastBuildDate>\n` : ""}${items}
  </channel>
</rss>
`;
  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
