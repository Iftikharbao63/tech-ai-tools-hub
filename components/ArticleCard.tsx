import fs from "fs";
import path from "path";
import Link from "next/link";
import { formatDate, type Article } from "@/lib/articles";

function featuredImagePath(slug: string): string | null {
  const file = path.join(process.cwd(), "public", "images", `${slug}.svg`);
  return fs.existsSync(file) ? `/images/${slug}.svg` : null;
}

export function ArticleCard({ article }: { article: Article }) {
  const image = featuredImagePath(article.slug);
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
      {image ? (
        <Link href={`/blog/${article.slug}`} aria-label={article.title} className="block overflow-hidden">
          <img
            src={image}
            alt={article.title}
            width={1200}
            height={630}
            loading="lazy"
            decoding="async"
            className="h-44 w-full object-cover transition duration-300 group-hover:scale-[1.03]"
          />
        </Link>
      ) : (
        <div className="flex h-28 items-end bg-[#0b2a4a] p-4">
          <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-blue-700">
            {article.category}
          </span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs font-bold">
          <Link
            href={`/blog?category=${encodeURIComponent(article.category)}`}
            className="rounded-full bg-blue-50 px-2.5 py-1 text-blue-700 transition hover:bg-blue-100"
          >
            {article.category}
          </Link>
          <span className="font-medium text-slate-500">
            {article.readingTime} min read
          </span>
        </div>
        <h3 className="mt-3 text-lg font-bold leading-snug text-slate-900">
          <Link href={`/blog/${article.slug}`} className="transition group-hover:text-blue-700">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">
          {article.excerpt}
        </p>
        <p className="mt-4 text-xs font-medium text-slate-500">
          {formatDate(article.date)} · By{" "}
          <Link href="/author" className="hover:text-blue-600">
            {article.author}
          </Link>
        </p>
      </div>
    </article>
  );
}
