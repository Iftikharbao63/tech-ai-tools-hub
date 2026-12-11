import Link from "next/link";
import { formatDate, resolveFeaturedImage, type Article } from "@/lib/articles";

export function ArticleCard({ article }: { article: Article }) {
  // Prefers the frontmatter `image` (.jpg); falls back to the .svg
  // for the slug when the .jpg file does not exist.
  const image = resolveFeaturedImage(article);
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200/80 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-blue-200 focus-within:ring-2 focus-within:ring-blue-600">
      {image ? (
        <Link
          href={`/blog/${article.slug}`}
          aria-label={article.title}
          className="block overflow-hidden focus:outline-none"
        >
          <img
            src={image}
            alt={article.title}
            width={1200}
            height={630}
            loading="lazy"
            decoding="async"
            className="h-48 w-full object-cover transition duration-500 group-hover:scale-[1.04]"
          />
        </Link>
      ) : (
        <div className="flex h-32 items-end bg-[#111827] p-5">
          <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-blue-700">
            {article.category}
          </span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <Link
            href={`/blog?category=${encodeURIComponent(article.category)}`}
            className="rounded-full bg-blue-50 px-2.5 py-1 text-blue-700 transition hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            {article.category}
          </Link>
          <span className="inline-flex items-center gap-1 font-medium text-slate-500">
            <span aria-hidden="true">⏱</span>
            {article.readingTime} min read
          </span>
        </div>
        <h3 className="mt-3 text-[1.125rem] font-bold leading-snug tracking-tight text-[#111827]">
          <Link
            href={`/blog/${article.slug}`}
            className="transition group-hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">
          {article.excerpt}
        </p>
        <div className="mt-5 flex items-center gap-2.5 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
          <span
            aria-hidden="true"
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#111827] text-[10px] font-extrabold text-white"
          >
            T
          </span>
          <span className="min-w-0">
            <Link
              href="/author"
              className="font-semibold text-slate-700 transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              {article.author}
            </Link>
            <span className="mx-1.5 text-slate-300" aria-hidden="true">
              ·
            </span>
            <time dateTime={article.date}>{formatDate(article.date)}</time>
          </span>
        </div>
      </div>
    </article>
  );
}
