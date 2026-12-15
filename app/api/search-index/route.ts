import { NextResponse } from "next/server";
import { getAllArticles } from "@/lib/articles";
import { buildSearchIndex } from "@/lib/search";

/**
 * Static search index (articles + Lab tools), fetched lazily by the
 * SearchBox on first focus/open instead of being serialized into every
 * page's HTML. Regenerated at build time, so it always matches the
 * deployed articles.
 */
export const dynamic = "force-static";

export function GET() {
  return NextResponse.json(
    { items: buildSearchIndex(getAllArticles()) },
    {
      headers: {
        "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
        // Public, non-sensitive data; nosniff pinned here too so the
        // route stays safe even if global headers change.
        "X-Content-Type-Options": "nosniff",
      },
    },
  );
}
