import Link from "next/link";
import { formatDate, resolveFeaturedImage, type Article } from "@/lib/articles";

export function ArticleCard({ article }: { article: Article }) {
  // Prefers the frontmatter `image` (.jpg); falls back to the .svg
  // for the slug when the .jpg file does not exist.
  const image = resolveFeaturedImage(article);
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200/80 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:ring-blue-200 focus-within:ring-2 focus-within:ring-blue-600">
      {/* Signal stripe — the publication's brand mark on every card. */}
      <span
        aria-hidden="true"
        className="block h-[3px] shrink-0 bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400"
      />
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
            className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-[1.05]"
          />
        </Link>
      ) : (
        <div className="flex aspect-[16/9] items-end bg-[#111827] p-5">
          <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-blue-700">
            {article.category}
          </span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs font-bold">
          <Link
            href={`/blog?category=${encodeURIComponent(article.category)}`}
            className="rounded-full bg-blue-50 px-2.5 py-1 text-blue-700 transition hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            {article.category}
          </Link>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="inline-flex items-center gap-1 font-semibold text-slate-500">
            <span aria-hidden="true">⏱</span>
            {article.readingTime} min read
          </span>
        </div>
        <h3 className="font-display mt-3 text-xl font-black leading-[1.25] tracking-tight text-[#111827]">
          <Link
            href={`/blog/${article.slug}`}
            className="transition group-hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-600">
          {article.excerpt}
        </p>
        <div className="mt-5 flex items-center gap-2.5 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
          <img
            src="/logo-mark.svg"
            alt=""
            width={24}
            height={24}
            loading="lazy"
            className="h-6 w-6 shrink-0 rounded-full ring-1 ring-slate-200"
          />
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
          <span
            aria-hidden="true"
            className="ml-auto text-base font-bold text-blue-600 opacity-0 transition duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
          >
            →
          </span>
        </div>
      </div>
    </article>
  );
}
