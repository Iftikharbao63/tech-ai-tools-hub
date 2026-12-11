import Link from "next/link";
import { formatDate, type Article } from "@/lib/articles";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="flex h-28 items-end bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 p-4">
        <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-blue-700">
          {article.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold leading-snug text-slate-900">
          <Link href={`/blog/${article.slug}`} className="hover:text-blue-600">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
          {article.excerpt}
        </p>
        <p className="mt-4 text-xs font-medium text-slate-500">
          {formatDate(article.date)} · {article.readingTime} min read ·{" "}
          {article.author}
        </p>
      </div>
    </article>
  );
}
