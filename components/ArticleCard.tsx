import Image from "next/image";
import Link from "next/link";
import { formatDate, resolveFeaturedImage, type Article } from "@/lib/articles";
import { highlightParts } from "@/lib/search";

/** Render text with query terms wrapped in <mark> (search results only). */
function Highlighted({ text, query }: { text: string; query?: string }) {
  if (!query) return <>{text}</>;
  return (
    <>
      {highlightParts(text, query).map((part, i) =>
        part.match ? (
          <mark key={i} className="rounded bg-blue-100 px-0.5 text-inherit">
            {part.text}
          </mark>
        ) : (
          <span key={i}>{part.text}</span>
        ),
      )}
    </>
  );
}

export function ArticleCard({
  article,
  highlight,
  index = 0,
  priority = false,
}: {
  article: Article;
  /** Search query to highlight in title/excerpt (blog search results). */
  highlight?: string;
  /** Position in its grid — drives the capped entrance stagger. */
  index?: number;
  /** Eager-load the image (first row of a listing = likely LCP). */
  priority?: boolean;
}) {
  // Prefers the frontmatter `image` (.jpg); falls back to the .svg
  // for the slug when the .jpg file does not exist.
  const image = resolveFeaturedImage(article);
  return (
    <article
      style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
      className="animate-fade-up group relative flex flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-card ring-1 ring-slate-200/80 transition duration-300 ease-out hover:-translate-y-1.5 motion-reduce:hover:translate-y-0 hover:shadow-card-hover hover:ring-blue-200 focus-within:-translate-y-1.5 focus-within:ring-2 focus-within:ring-blue-600 motion-reduce:translate-y-0 motion-reduce:hover:translate-y-0 motion-reduce:focus-within:translate-y-0"
    >
      {/* Signal stripe — the publication's brand mark on every card.
          It drifts navy → blue → violet as the card is hovered. */}
      <span aria-hidden="true" className="signal-stripe block h-[3px] shrink-0" />
      {image ? (
        <div className="relative block overflow-hidden bg-slate-100">
          <Image
            src={image}
            alt={`Featured image for “${article.title}”`}
            width={1200}
            height={675}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
            quality={75}
            priority={priority}
            fetchPriority={priority ? "high" : undefined}
            unoptimized={image.endsWith(".svg")}
            className="aspect-[16/9] w-full object-cover transition duration-700 ease-out group-hover:scale-[1.06] motion-reduce:scale-100 motion-reduce:group-hover:scale-100"
          />
          {/* Soft navy fall-off at the foot of the image, deepening on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#111827]/25 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100"
          />
        </div>
      ) : (
        <div className="relative flex aspect-[16/9] items-end overflow-hidden bg-[#111827] p-5">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(24rem_12rem_at_85%_0%,rgb(37_99_235/0.35),transparent_65%),radial-gradient(18rem_10rem_at_10%_100%,rgb(139_92_246/0.3),transparent_65%)]"
          />
          <span className="relative inline-flex min-h-10 items-center rounded-full bg-white/90 px-3 py-1.5 text-[13px] font-bold text-blue-700">
            {article.category}
          </span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
          <Link
            href={`/blog?category=${encodeURIComponent(article.category)}`}
            className="relative z-10 inline-flex min-h-10 items-center rounded-full bg-blue-50 px-3.5 py-1.5 text-[13px] font-extrabold uppercase tracking-[0.08em] text-blue-700 ring-1 ring-inset ring-blue-100 transition duration-300 hover:-translate-y-px hover:bg-blue-100 hover:ring-blue-200 active:scale-95 motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            {article.category}
          </Link>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-slate-300" />
          <span className="card-meta inline-flex items-center gap-1.5 text-[13px] font-semibold text-slate-600">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 text-slate-500"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
            {article.readingTime} min read
          </span>
        </div>
        <h3 className="font-display mt-3.5 break-words text-[1.3rem] font-black leading-[1.22] text-[#111827] [text-wrap:balance] sm:text-[1.4rem]">
          <Link
            href={`/blog/${article.slug}`}
            className="rounded decoration-blue-300 decoration-2 underline-offset-4 transition-colors duration-300 after:absolute after:inset-0 after:content-[''] group-hover:text-blue-800 group-hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            <Highlighted text={article.title} query={highlight} />
          </Link>
        </h3>
        <p className="mt-2.5 line-clamp-2 flex-1 text-[0.95rem] leading-[1.65] text-slate-600 [text-wrap:pretty] sm:line-clamp-3">
          <Highlighted text={article.excerpt} query={highlight} />
        </p>
        <div className="card-meta mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-slate-100 pt-4 text-[13px] font-medium text-slate-600">
          <img
            src="/logo-mark.svg"
            alt=""
            width={24}
            height={24}
            loading="lazy"
            decoding="async"
            className="h-6 w-6 shrink-0 rounded-full bg-white ring-1 ring-slate-200"
          />
          <span className="min-w-0">
            <Link
              href="/author"
              className="relative z-10 -my-2.5 inline-flex min-h-10 items-center rounded py-2 font-semibold text-slate-700 transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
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
            className="ml-auto flex h-7 w-7 shrink-0 translate-x-1 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700 opacity-0 ring-1 ring-inset ring-blue-100 transition duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:opacity-100 pointer-coarse:translate-x-0 pointer-coarse:opacity-70 motion-reduce:translate-x-0"
          >
            →
          </span>
        </div>
      </div>
    </article>
  );
}
