import Image from "next/image";
import Link from "next/link";
import { CATEGORIES, SITE_TAGLINE, formatDate, getAllArticles, resolveFeaturedImage, type Article } from "@/lib/articles";
import { DateLine } from "@/components/DateLine";
import { NewsletterForm } from "@/components/NewsletterForm";
import { SearchBox } from "@/components/SearchBox";

/**
 * Original editorial concept for an AI tools publication — not a
 * newspaper clone. The page is organised around what readers actually
 * come here to do: find a tool for a job, settle a comparison, and
 * read the newest guides. Sections: Spotlight (newest story, asymmetric
 * feature), The Shortlist (ranked picks with verdicts), Versus
 * (head-to-head comparisons), Fresh off the press (chronological list),
 * Worth your time (longer reads), Pick by task (job-to-be-done tiles),
 * The Lab (hands-on experiments), newsletter.
 *
 * Premium polish: a consistent "signal" visual language — mono kickers
 * with a square mark, serif display headlines, hairlines, numbered
 * sections, alternating milky-white / soft-grey / deep-navy bands and
 * restrained navy → electric-blue → violet gradients.
 */

/** Capped entrance stagger (transform/opacity only, no CLS). Content
 * ends fully visible; the global reduced-motion rule stills it. */
const stagger = (i: number) => ({ animationDelay: `${Math.min(i, 8) * 70}ms` });

/** Mono signal kicker used across the homepage. */
function Kicker({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p
      className={`flex items-center gap-2.5 font-mono text-[13px] font-bold uppercase tracking-[0.22em] ${
        dark ? "text-blue-300" : "text-blue-700"
      }`}
    >
      <span
        aria-hidden="true"
        className="h-2 w-2 shrink-0 rounded-[2px] bg-gradient-to-br from-blue-600 to-violet-500 shadow-[0_0_10px_rgba(37,99,235,0.55)]"
      />
      {children}
    </p>
  );
}

/** Section header: gradient rule, mono kicker, serif display title,
 * subhead, optional "view all" link. `index` numbers the sections. */
function SectionHeader({
  index,
  eyebrow,
  title,
  subhead,
  href,
  linkLabel,
  dark = false,
}: {
  index: string;
  eyebrow: string;
  title: string;
  subhead?: string;
  href?: string;
  linkLabel?: string;
  dark?: boolean;
}) {
  return (
    <div className="animate-fade-up">
      <div
        className={`h-[3px] origin-left rounded-full bg-gradient-to-r ${
          dark
            ? "from-blue-500 via-blue-400/60 to-violet-500/40"
            : "from-[#111827] via-[#2563eb] to-violet-400"
        }`}
        aria-hidden="true"
      />
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 pt-7">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className={`font-mono text-[13px] font-bold tracking-[0.22em] ${
                dark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              {index}
            </span>
            <span aria-hidden="true" className={`h-px w-6 ${dark ? "bg-white/25" : "bg-slate-300"}`} />
            <Kicker dark={dark}>{eyebrow}</Kicker>
          </div>
          <h2
            className={`font-display mt-3.5 text-4xl font-black leading-[1.05] tracking-tight sm:text-[2.75rem] ${
              dark ? "text-white" : "text-[#111827]"
            }`}
          >
            {title}
          </h2>
          {subhead && (
            <p className={`mt-3 max-w-xl text-base leading-relaxed sm:text-[1.05rem] ${dark ? "text-slate-300" : "text-slate-600"}`}>
              {subhead}
            </p>
          )}
        </div>
        {href && linkLabel && (
          <Link
            href={href}
            aria-label={`${linkLabel} — ${eyebrow}`}
            className={`group/link inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ring-1 transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
              dark
                ? "bg-white/5 text-blue-200 ring-white/20 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:bg-white/10 hover:text-white active:scale-95 focus-visible:ring-blue-400 focus-visible:ring-offset-[#111827]"
                : "bg-white text-blue-700 ring-slate-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:text-blue-800 hover:shadow-[0_10px_24px_-12px_rgba(37,99,235,0.45)] hover:ring-blue-300 active:scale-95"
            }`}
          >
            {linkLabel}
            <span aria-hidden="true" className="transition-transform duration-300 group-hover/link:translate-x-1 motion-reduce:group-hover/link:translate-x-0">
              →
            </span>
          </Link>
        )}
      </div>
    </div>
  );
}

/** Byline row shared by the spotlight and shortlist entries. */
function Byline({ article }: { article: Article }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium text-slate-600">
      <Link
        href={`/blog?category=${encodeURIComponent(article.category)}`}
        className="inline-flex min-h-[44px] items-center rounded-full bg-blue-50 px-3.5 py-1.5 text-[13px] font-bold text-blue-700 ring-1 ring-blue-100 transition duration-300 hover:bg-blue-100 hover:ring-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
      >
        {article.category}
      </Link>
      <span>
        By{" "}
        <Link
          href="/author"
          className="-my-2.5 inline-flex min-h-[44px] items-center rounded py-2 font-semibold text-slate-700 transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          {article.author}
        </Link>
      </span>
      <span aria-hidden="true" className="text-slate-300">·</span>
      <time dateTime={article.date}>{formatDate(article.date)}</time>
      <span aria-hidden="true" className="text-slate-300">·</span>
      <span className="inline-flex items-center gap-1.5">
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 20 20" fill="none" className="text-blue-600">
          <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M10 5.5V10l3 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {article.readingTime} min read
      </span>
    </p>
  );
}

/** Spotlight — the newest article as an asymmetric feature: big serif
 * headline and words on the left, large 16:9 image on the right.
 * `related` quick links come from the pool left over after every other
 * section has picked, so the disjoint-sections rule still holds. */
function Spotlight({ article, related }: { article: Article; related: Article[] }) {
  const image = resolveFeaturedImage(article);
  // "New today" only when the spotlight really is dated today (PKT,
  // the site's publishing timezone) — never a stale claim.
  const todayPkt = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Karachi",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  const isNewToday = article.date === todayPkt;
  return (
    <article className="group relative grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
      {/* Soft ambient glow behind the feature — atmosphere, not decoration. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 -z-10 h-72 w-72 -translate-y-1/2 rounded-full bg-blue-500/10 blur-3xl"
      />
      <div className="animate-fade-up">
        <p className="inline-flex items-center gap-2.5 rounded-full bg-[#111827] py-1.5 pl-3 pr-4 font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-300 shadow-[0_10px_24px_-12px_rgba(17,24,39,0.6)]">
          <span aria-hidden="true" className="relative flex h-2 w-2">
            {isNewToday && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-60" />
            )}
            <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-400" />
          </span>
          {isNewToday ? "Spotlight · New today" : "Spotlight"}
        </p>
        <h2 className="font-display mt-6 text-[2.75rem] font-black leading-[1.02] tracking-tight text-[#111827] sm:text-6xl">
          <Link
            href={`/blog/${article.slug}`}
            className="transition duration-300 group-hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-4"
          >
            {article.title}
          </Link>
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 sm:text-xl sm:leading-relaxed">
          {article.excerpt}
        </p>
        {article.description && article.description !== article.excerpt && (
          <div className="mt-6 max-w-xl rounded-2xl bg-blue-50/70 px-5 py-4 ring-1 ring-blue-100">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-700">
              Why read this
            </p>
            <p className="mt-1.5 text-[0.95rem] leading-relaxed text-slate-700">
              {article.description}
            </p>
          </div>
        )}
        <div className="mt-6 border-t border-slate-200/80 pt-5">
          <Byline article={article} />
        </div>
        <Link
          href={`/blog/${article.slug}`}
          className="group/cta mt-7 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-blue-700 via-blue-600 to-violet-600 px-6 py-3 text-sm font-bold text-white shadow-[0_14px_30px_-12px_rgba(37,99,235,0.65)] transition duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:shadow-[0_20px_38px_-14px_rgba(37,99,235,0.7)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Read the guide
          <span aria-hidden="true" className="transition-transform duration-300 group-hover/cta:translate-x-1 motion-reduce:group-hover/cta:translate-x-0">
            →
          </span>
        </Link>
        {related.length > 0 && (
          <div className="mt-8 max-w-xl">
            <p className="font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-slate-600">
              Related reading
            </p>
            <ul className="mt-3 space-y-2.5">
              {related.map((a) => (
                <li key={a.slug} className="flex items-baseline gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 translate-y-[-2px] rounded-full bg-gradient-to-br from-blue-600 to-violet-500"
                  />
                  <span className="text-sm leading-snug">
                    <Link
                      href={`/blog/${a.slug}`}
                      className="rounded font-semibold text-slate-800 transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      {a.title}
                    </Link>{" "}
                    <span className="font-mono text-[13px] font-semibold uppercase tracking-[0.12em] text-slate-600">
                      {a.category} · {a.readingTime} min
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      {image && (
        <figure>
          <Link
            href={`/blog/${article.slug}`}
            aria-label={`Read the guide: ${article.title}`}
            className="relative block overflow-hidden rounded-[2rem] shadow-[0_2px_6px_rgba(17,24,39,0.08),0_32px_64px_-24px_rgba(17,24,39,0.45)] ring-1 ring-slate-900/10 transition duration-300 hover:-translate-y-1 hover:shadow-[0_4px_10px_rgba(17,24,39,0.08),0_40px_72px_-24px_rgba(37,99,235,0.5)] active:scale-[0.99] motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-4"
          >
            <Image
              src={image}
              alt=""
              width={1200}
              height={675}
              sizes="(max-width: 1024px) 100vw, 640px"
              quality={75}
              priority
              fetchPriority="high"
              unoptimized={image.endsWith(".svg")}
              className="aspect-[16/9] w-full object-cover transition duration-700 ease-out group-hover:scale-[1.035] motion-reduce:group-hover:scale-100"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111827]/35 via-transparent to-transparent opacity-80 transition duration-500 group-hover:opacity-100"
            />
            <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-3 py-1.5 text-[13px] font-bold text-blue-700 shadow-lg backdrop-blur">
              {article.category}
            </span>
            <span
              aria-hidden="true"
              className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-1 items-center justify-center rounded-full bg-blue-600 text-base font-bold text-white opacity-0 shadow-xl transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:translate-y-0"
            >
              →
            </span>
          </Link>
          <figcaption className="mt-3.5 flex items-center justify-between gap-4 font-mono text-[13px] uppercase tracking-[0.18em] text-slate-600">
            <span>Fig. 01 — Original illustration</span>
            <span className="hidden sm:inline">Tech &amp; AI Tools Hub</span>
          </figcaption>
        </figure>
      )}
    </article>
  );
}

/** The Shortlist — ranked editor's picks as numbered rows with a
 * one-line verdict each, not a card grid. */
function Shortlist({ articles }: { articles: Article[] }) {
  return (
    <ol className="mt-10 border-t border-slate-200">
      {articles.map((a, i) => {
        const image = resolveFeaturedImage(a);
        return (
          <li
            key={a.slug}
            style={stagger(i)}
            className="animate-fade-up group relative border-b border-slate-200/80 transition duration-300 hover:bg-white focus-within:bg-white"
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 bg-gradient-to-b from-blue-600 to-violet-500 transition-transform duration-300 group-hover:scale-y-100"
            />
            <div className="flex gap-5 px-3 py-7 transition duration-300 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0 sm:gap-8 sm:px-5 sm:py-8">
              <span
                className="font-display bg-gradient-to-b from-blue-700 to-violet-600 bg-clip-text text-6xl font-black leading-[0.9] text-transparent opacity-70 transition duration-300 group-hover:opacity-100 sm:text-7xl"
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-700">
                  <Link
                    href={`/blog?category=${encodeURIComponent(a.category)}`}
                    aria-label={`More in ${a.category}`}
                    className="-my-2 inline-flex min-h-[44px] items-center rounded py-1.5 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    {a.category}
                  </Link>
                </p>
                <h3 className="font-display mt-2 text-2xl font-black leading-tight tracking-tight text-[#111827] sm:text-[2rem] sm:leading-[1.12]">
                  <Link
                    href={`/blog/${a.slug}`}
                    className="transition duration-300 group-hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                  >
                    {a.title}
                  </Link>
                </h3>
                <p className="mt-2.5 max-w-2xl border-l-2 border-blue-100 pl-4 text-base leading-relaxed text-slate-600">
                  {a.excerpt}
                </p>
                <p className="mt-3.5 font-mono text-[13px] font-semibold uppercase tracking-[0.16em] text-slate-600">
                  <time dateTime={a.date}>{formatDate(a.date)}</time>{" "}
                  <span aria-hidden="true" className="mx-1 text-slate-300">·</span> {a.readingTime} min read
                </p>
              </div>
              {image && (
                <div
                  aria-hidden="true"
                  className="hidden w-44 shrink-0 self-center overflow-hidden rounded-2xl shadow-[0_16px_32px_-18px_rgba(17,24,39,0.45)] ring-1 ring-slate-900/10 md:block lg:w-52"
                >
                  <Image
                    src={image}
                    alt=""
                    width={1200}
                    height={675}
                    sizes="208px"
                    quality={80}
                    unoptimized={image.endsWith(".svg")}
                    className="aspect-[16/9] w-full object-cover transition duration-700 ease-out group-hover:scale-[1.05] motion-reduce:group-hover:scale-100"
                  />
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** Pull the contender names out of a "X vs Y" title for the duel card. */
function versusNames(title: string): string[] {
  const parts = title.split(/\s+vs\s+/i);
  return parts.map((seg, i) => {
    let base = seg.split(":")[0].split("?").pop()!.trim();
    if (i === parts.length - 1) base = base.split(/\s+/)[0];
    return base;
  });
}

/** Versus — head-to-head comparisons as duel cards with a big VS mark. */
function VersusCard({ article, index = 0 }: { article: Article; index?: number }) {
  const names = versusNames(article.title);
  return (
    <article style={stagger(index)} className="animate-fade-up group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.05),0_18px_40px_-24px_rgba(17,24,39,0.35)] ring-1 ring-slate-200/90 transition duration-300 hover:-translate-y-1.5 motion-reduce:hover:translate-y-0 hover:shadow-[0_24px_48px_-20px_rgba(37,99,235,0.35)] hover:ring-blue-200 focus-within:ring-2 focus-within:ring-blue-600">
      {/* Arena header — deep navy with a restrained blue/violet glow. */}
      <div className="relative overflow-hidden bg-[#111827] px-6 py-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-10 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full bg-blue-600/30 blur-3xl transition duration-500 group-hover:bg-blue-600/45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full bg-violet-600/25 blur-3xl transition duration-500 group-hover:bg-violet-600/40"
        />
        <p className="relative mb-5 text-center font-mono text-[13px] font-bold uppercase tracking-[0.3em] text-blue-300">
          Head to head
        </p>
        <div className="relative flex flex-wrap items-center justify-center gap-x-3 gap-y-3">
          {names.map((n, i) => (
            <span key={n + i} className="flex items-center gap-3">
              {i > 0 && (
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-violet-600 text-[13px] font-black tracking-widest text-white shadow-[0_0_0_5px_rgba(37,99,235,0.22),0_12px_24px_-8px_rgba(37,99,235,0.8)] transition duration-300 group-hover:scale-110 motion-reduce:group-hover:scale-100"
                  aria-hidden="true"
                >
                  VS
                </span>
              )}
              <span className="font-display text-center text-lg font-black leading-tight text-white sm:text-xl">
                {n}
              </span>
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-700">
          <Link
            href={`/blog?category=${encodeURIComponent(article.category)}`}
            aria-label={`More in ${article.category}`}
            className="-my-2 inline-flex min-h-[44px] items-center rounded py-1.5 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            {article.category}
          </Link>
        </p>
        <h3 className="font-display mt-2.5 text-[1.45rem] font-black leading-snug tracking-tight text-[#111827]">
          <Link
            href={`/blog/${article.slug}`}
            className="transition duration-300 group-hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            {article.title}
          </Link>
        </h3>
        <p className="mt-2.5 line-clamp-3 flex-1 text-[0.95rem] leading-relaxed text-slate-600">
          {article.excerpt}
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-slate-100 pt-4">
          <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-slate-600">
            <time dateTime={article.date}>{formatDate(article.date)}</time> · {article.readingTime} min read
          </p>
          <Link
            href={`/blog/${article.slug}`}
            aria-label={`Read the comparison: ${article.title}`}
            className="group/read inline-flex min-h-[44px] items-center gap-1.5 rounded text-sm font-bold text-blue-600 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            Read the comparison
            <span aria-hidden="true" className="transition-transform duration-300 group-hover/read:translate-x-1 motion-reduce:group-hover/read:translate-x-0">
              →
            </span>
          </Link>
        </div>
      </div>
      <span
        aria-hidden="true"
        className="h-[3px] shrink-0 bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400"
      />
    </article>
  );
}

/** Fresh off the press — the newest guides as a compact chronological list. */
function FreshList({ articles }: { articles: Article[] }) {
  return (
    <ul className="mt-10 border-t border-slate-200">
      {articles.map((a, i) => (
        <li key={a.slug} style={stagger(i)} className="animate-fade-up group border-b border-slate-200/80">
          <div className="flex items-center gap-x-5 gap-y-2 px-3 py-5 transition duration-300 group-hover:bg-white group-focus-within:bg-white sm:px-4">
            <time
              dateTime={a.date}
              className="hidden w-32 shrink-0 font-mono text-[13px] font-bold uppercase leading-relaxed tracking-[0.14em] text-slate-600 sm:block"
            >
              {formatDate(a.date)}
            </time>
            <span
              aria-hidden="true"
              className="hidden h-8 w-px shrink-0 bg-gradient-to-b from-blue-200 via-slate-200 to-transparent sm:block"
            />
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-xl font-black leading-snug tracking-tight text-[#111827] transition duration-300 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0 sm:text-[1.35rem]">
                <Link
                  href={`/blog/${a.slug}`}
                  className="transition duration-300 group-hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  {a.title}
                </Link>
              </h3>
              <p className="mt-1 font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-slate-600 sm:hidden">
                <time dateTime={a.date}>{formatDate(a.date)}</time> · {a.category}
              </p>
            </div>
            <Link
              href={`/blog?category=${encodeURIComponent(a.category)}`}
              aria-label={`More in ${a.category}`}
              className="hidden min-h-[44px] shrink-0 items-center rounded-full bg-blue-50 px-3.5 py-1.5 text-[13px] font-bold text-blue-700 ring-1 ring-blue-100 transition duration-300 hover:bg-blue-100 hover:ring-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 md:inline-flex"
            >
              {a.category}
            </Link>
            <span className="shrink-0 font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-slate-600">
              {a.readingTime} min
            </span>
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-blue-600 ring-1 ring-slate-200 transition duration-300 group-hover:translate-x-0.5 group-hover:bg-blue-600 group-hover:text-white group-hover:ring-blue-600 motion-reduce:group-hover:translate-x-0"
            >
              →
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Evergreen essentials — proven foundational guides pinned on the
 * homepage so they always receive a homepage internal link, however
 * many newer articles publish. They are excluded from every other
 * homepage section, so each appears exactly once. */
const EVERGREEN_SLUGS = [
  "what-is-artificial-intelligence-beginners-guide",
  "how-ai-is-changing-everyday-work",
  "best-free-password-managers-2026",
  "chatgpt-vs-claude-vs-gemini-2026",
  "what-is-a-vpn-beginners-guide-2026",
];

/** Topic clusters — the four subjects readers most often arrive with,
 * each anchored by its strongest guides so the cluster (not just the
 * newest post) receives homepage internal links. Cluster guides are
 * reserved like the evergreen pins: excluded from every other homepage
 * section, so each is linked exactly once. */
const CLUSTERS: {
  label: string;
  blurb: string;
  query: string;
  slugs: string[];
}[] = [
  {
    label: "Notion & notes",
    blurb: "Set up Notion, use its AI sensibly, and pick a notes app that fits how you work.",
    query: "Notion",
    slugs: [
      "how-to-use-notion-ai-productivity-2026",
      "notion-templates-for-students",
      "best-free-note-taking-apps-2026",
    ],
  },
  {
    label: "Browser extensions",
    blurb: "What extensions are, which free ones earn their place, and how to check their permissions.",
    query: "browser extensions",
    slugs: [
      "best-free-browser-extensions-privacy-productivity",
      "what-is-a-browser-extension-beginners-guide-2026",
      "check-browser-extension-permissions-safely",
    ],
  },
  {
    label: "AI, explained",
    blurb: "Plain-English explainers on how AI works, where it goes wrong, and how to prompt it well.",
    query: "AI explained",
    slugs: [
      "machine-learning-vs-ai-vs-deep-learning-explained",
      "ai-hallucinations-explained",
      "what-is-a-prompt-ai-beginners-guide-2026",
    ],
  },
  {
    label: "Staying secure",
    blurb: "Two-factor authentication, phishing warning signs, and everyday online-safety habits.",
    query: "online safety",
    slugs: [
      "how-to-set-up-two-factor-authentication-2026",
      "how-to-spot-a-phishing-email-warning-signs",
      "stay-safe-online-cybersecurity-tips-2026",
    ],
  },
];
const CLUSTER_SLUGS = CLUSTERS.flatMap((c) => c.slugs);

/** Pick by task — start from the job, not the tool. Each tile matches
 * articles by keyword and links to the matching search. */
const TASKS: { label: string; blurb: string; query: string; keywords: string[]; glyph: string }[] = [
  { label: "Write better", blurb: "Emails, essays and resumes.", query: "write", keywords: ["write", "writing", "email", "resume"], glyph: "✎" },
  { label: "Create images & video", blurb: "Photos, video and AI art.", query: "image", keywords: ["photo", "video", "image"], glyph: "◐" },
  { label: "Learn something new", blurb: "Beginner guides, plainly told.", query: "learn", keywords: ["learn", "beginner", "explained"], glyph: "◎" },
  { label: "Stay safe online", blurb: "Passwords, privacy and VPNs.", query: "safe", keywords: ["safe", "password", "vpn", "privacy"], glyph: "⬢" },
  { label: "Work faster", blurb: "Productivity and quick fixes.", query: "productivity", keywords: ["productivity", "faster", "speed"], glyph: "↗" },
  { label: "Save money", blurb: "Free tools and budget picks.", query: "free", keywords: ["free", "budget"], glyph: "◍" },
];

/** All real articles matching a task's keywords, newest first (the order
 * getAllArticles returns). Used for honest match counts, the intent
 * picker's "start here" pick, and the Pick by task tiles. */
function taskMatches(task: (typeof TASKS)[number], articles: Article[]): Article[] {
  // Whole-token matching (plural "s" allowed; longer keywords may
  // prefix-match, so "learn" finds "learning" but "safe" does not
  // match "safely" and "free" does not match unrelated substrings).
  return articles.filter((a) => {
    const tokens = `${a.title} ${a.excerpt}`.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
    return task.keywords.some((k) =>
      tokens.some((t) => t === k || t === `${k}s` || (k.length >= 5 && t.startsWith(k))),
    );
  });
}

/** The single best "start here" guide for a task: a keyword in the title
 * beats one buried in the excerpt, editor-featured breaks toward the
 * front, and newest wins remaining ties (matches arrive newest-first). */
function taskStartHere(task: (typeof TASKS)[number], articles: Article[]): Article | undefined {
  let best: Article | undefined;
  let bestScore = -1;
  for (const a of taskMatches(task, articles)) {
    const titleTokens = a.title.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
    const titleHit = task.keywords.some((k) =>
      titleTokens.some((t) => t === k || t === `${k}s` || (k.length >= 5 && t.startsWith(k))),
    );
    const score = (titleHit ? 2 : 1) + (a.featured ? 1 : 0);
    if (score > bestScore) {
      best = a;
      bestScore = score;
    }
  }
  return best;
}

function TaskTile({
  task,
  index,
  articles,
  excludeSlugs,
}: {
  task: (typeof TASKS)[number];
  index: number;
  articles: Article[];
  /** Slugs already linked elsewhere on the homepage (evergreen pins);
      excluded from tile links so no guide is linked twice. Counts
      still use the full library, matching the linked search. */
  excludeSlugs?: Set<string>;
}) {
  const allMatches = taskMatches(task, articles);
  const matches = allMatches
    .filter((a) => !excludeSlugs?.has(a.slug))
    .slice(0, 2);
  // Honest count: guides actually about this job (title/excerpt match),
  // not every article whose body merely mentions the search word.
  const searchCount = allMatches.length;
  return (
    <section
      style={stagger(index)}
      className="animate-fade-up group relative flex flex-col overflow-hidden rounded-[1.5rem] bg-white p-6 shadow-[0_1px_2px_rgba(17,24,39,0.04),0_14px_32px_-20px_rgba(17,24,39,0.35)] ring-1 ring-slate-200/90 transition duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0 hover:shadow-[0_24px_44px_-20px_rgba(37,99,235,0.35)] hover:ring-blue-200 focus-within:ring-2 focus-within:ring-blue-600 sm:p-7"
      aria-labelledby={`task-tile-${index}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-blue-600 to-violet-500 transition-transform duration-300 group-hover:scale-x-100"
      />
      <div className="flex items-start justify-between gap-4">
        <span
          aria-hidden="true"
          className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#111827] to-blue-700 text-lg text-white shadow-[0_12px_24px_-12px_rgba(37,99,235,0.8)] transition duration-300 group-hover:-rotate-3 group-hover:scale-110 motion-reduce:group-hover:rotate-0 motion-reduce:group-hover:scale-100"
        >
          {task.glyph}
        </span>
        <span aria-hidden="true" className="font-mono text-[13px] font-bold tracking-[0.22em] text-slate-500 transition duration-300 group-hover:text-blue-600">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 id={`task-tile-${index}`} className="font-display mt-5 text-[1.4rem] font-black tracking-tight text-[#111827]">
        {task.label}
      </h3>
      <p className="mt-1.5 text-[0.95rem] leading-relaxed text-slate-600">{task.blurb}</p>
      <p className="mt-3 font-mono text-[13px] font-bold uppercase tracking-[0.16em] text-blue-700">
        {searchCount} {searchCount === 1 ? "guide" : "guides"} for this job
      </p>
      <ul className="mt-4 flex-1 space-y-3.5 border-t border-slate-100 pt-5">
        {matches.map((a) => (
          <li key={a.slug} className="flex items-baseline gap-2.5">
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 translate-y-[-2px] rounded-full bg-gradient-to-br from-blue-600 to-violet-500" />
            <span className="text-sm leading-snug">
              <Link
                href={`/blog/${a.slug}`}
                className="rounded font-semibold text-slate-800 transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {a.title}
              </Link>{" "}
              <span className="font-mono text-[13px] font-semibold uppercase tracking-[0.12em] text-slate-600">
                {a.readingTime} min
              </span>
            </span>
          </li>
        ))}
      </ul>
      <Link
        href={`/blog?q=${encodeURIComponent(task.query)}`}
        aria-label={`See all guides for “${task.label}”`}
        className="group/all mt-6 inline-flex min-h-[44px] items-center gap-1.5 rounded text-sm font-bold text-blue-600 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
      >
        Search all guides for this job
        <span aria-hidden="true" className="transition-transform duration-300 group-hover/all:translate-x-1 motion-reduce:group-hover/all:translate-x-0">
          →
        </span>
      </Link>
    </section>
  );
}

/** One Lab experiment card, presented on the deep-navy band. */
function LabExperiment({
  index = 0,
  numeral,
  href,
  title,
  question,
  blurb,
}: {
  index?: number;
  numeral: string;
  href: string;
  title: string;
  question: string;
  blurb: string;
}) {
  return (
    <li style={stagger(index)} className="animate-fade-up group relative overflow-hidden rounded-[1.5rem] bg-white/[0.045] p-6 ring-1 ring-white/10 backdrop-blur-sm transition duration-300 hover:-translate-y-1.5 motion-reduce:hover:translate-y-0 hover:bg-white/[0.07] hover:shadow-[0_24px_48px_-20px_rgba(37,99,235,0.65)] hover:ring-blue-400/50 focus-within:-translate-y-1.5 focus-within:ring-2 focus-within:ring-blue-400 sm:p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-blue-500/15 blur-2xl transition duration-500 group-hover:scale-125 group-hover:bg-blue-500/30 motion-reduce:group-hover:scale-100"
      />
      <div className="relative flex items-center justify-between gap-4">
        <span
          aria-hidden="true"
          className="font-display origin-left bg-gradient-to-b from-blue-300 to-violet-400 bg-clip-text text-5xl font-black leading-none text-transparent transition duration-300 group-hover:scale-105 motion-reduce:group-hover:scale-100"
        >
          {numeral}
        </span>
        <span className="rounded-full px-2.5 py-1 font-mono text-[13px] font-bold uppercase tracking-[0.2em] text-blue-300 ring-1 ring-blue-400/30">
          Experiment
        </span>
      </div>
      <h3 className="font-display relative mt-5 text-[1.4rem] font-black leading-snug tracking-tight text-white">
        <Link
          href={href}
          className="transition duration-300 group-hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827]"
        >
          {title}
        </Link>
      </h3>
      <p className="relative mt-2.5 text-[0.95rem] italic leading-relaxed text-blue-200/90">
        {question}
      </p>
      <p className="relative mt-2.5 text-[0.95rem] leading-relaxed text-slate-300">
        {blurb}
      </p>
      <Link
        href={href}
        className="group/run relative mt-6 inline-flex min-h-[44px] items-center gap-1.5 rounded text-sm font-bold text-blue-300 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
      >
        Run the experiment
        <span aria-hidden="true" className="transition-transform duration-300 group-hover/run:translate-x-1 motion-reduce:group-hover/run:translate-x-0">
          →
        </span>
      </Link>
    </li>
  );
}

/** Browse by topic — real per-category guide counts and total reading
 * time, computed from the article library. */
function TopicStrip({ articles }: { articles: Article[] }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20" aria-label="Browse by topic">
      <SectionHeader
        index="07"
        eyebrow="Browse by topic"
        title={`Explore all ${articles.length} guides by topic`}
        subhead="Every guide on the site, organised by the six topics we cover."
        href="/blog"
        linkLabel="View all articles"
      />
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((category, i) => {
          const inCategory = articles.filter((a) => a.category === category);
          const minutes = inCategory.reduce((sum, a) => sum + a.readingTime, 0);
          return (
            <li key={category} style={stagger(i)} className="animate-fade-up">
              <Link
                href={`/blog?category=${encodeURIComponent(category)}`}
                aria-label={`Browse ${inCategory.length} ${category} guides`}
                className="group/topic flex items-center justify-between gap-4 rounded-[1.5rem] bg-white px-6 py-5 shadow-[0_1px_2px_rgba(17,24,39,0.04),0_14px_32px_-20px_rgba(17,24,39,0.35)] ring-1 ring-slate-200/90 transition duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0 hover:shadow-[0_24px_44px_-20px_rgba(37,99,235,0.35)] hover:ring-blue-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <span>
                  <span className="font-display block text-lg font-black tracking-tight text-[#111827] transition duration-300 group-hover/topic:text-blue-700">
                    {category}
                  </span>
                  <span className="mt-1 block font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-slate-600">
                    {inCategory.length} {inCategory.length === 1 ? "guide" : "guides"} · {minutes} min of reading
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-blue-600 ring-1 ring-slate-300 transition duration-300 group-hover/topic:translate-x-0.5 group-hover/topic:bg-blue-600 group-hover/topic:text-white group-hover/topic:ring-blue-600 motion-reduce:group-hover/topic:translate-x-0"
                >
                  →
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default function HomePage() {
  const articles = getAllArticles();

  // Spotlight = the newest article. Every other section draws from the
  // remaining articles, so no story appears twice on the page.
  const spotlight = articles[0];
  const rest = articles.slice(1);

  // Evergreen essentials = the pinned foundational guides, in pin
  // order. Excluded from every other section below (and from the
  // intent/task picks and newsletter list) so each is linked exactly
  // once; if one ever becomes the spotlight it is dropped from the
  // pins row, since the spotlight already links it.
  const evergreen = EVERGREEN_SLUGS.map((slug) =>
    articles.find((a) => a.slug === slug),
  ).filter((a): a is Article => Boolean(a));
  const evergreenSlugs = new Set(evergreen.map((a) => a.slug));
  const evergreenPins = evergreen.filter((a) => a.slug !== spotlight?.slug);
  const clusterSlugs = new Set(CLUSTER_SLUGS);
  // Guides already given a prominent homepage link (evergreen pins and
  // topic clusters); every other section draws from outside this set.
  const reservedSlugs = new Set([...evergreenSlugs, ...clusterSlugs]);
  const pool = rest.filter((a) => !reservedSlugs.has(a.slug));

  // The Shortlist = editor-selected featured articles (excluding spotlight).
  const shortlist = pool.filter((a) => a.featured).slice(0, 3);
  const shortlistSlugs = new Set(shortlist.map((a) => a.slug));

  // Versus = comparison articles ("X vs Y"), excluding spotlight/shortlist.
  const versus = pool
    .filter((a) => !shortlistSlugs.has(a.slug) && /\s+vs\s+/i.test(a.title))
    .slice(0, 3);
  const versusSlugs = new Set(versus.map((a) => a.slug));

  // Fresh = the next newest articles after spotlight, shortlist, versus.
  const usedSlugs = new Set([...shortlistSlugs, ...versusSlugs]);
  const freshPool = pool.filter((a) => !usedSlugs.has(a.slug));
  const fresh = freshPool.slice(0, 8);
  const freshSlugs = new Set(fresh.map((a) => a.slug));

  // Worth your time = the longest remaining reads.
  const worthYourTime = freshPool
    .filter((a) => !freshSlugs.has(a.slug))
    .sort((a, b) => b.readingTime - a.readingTime || a.slug.localeCompare(b.slug))
    .slice(0, 4);
  const worthSlugs = new Set(worthYourTime.map((a) => a.slug));

  // Spotlight related reading = same-category guides first, then shared
  // title/excerpt keywords, drawn only from what no other section shows.
  const spotlightRelated = spotlight
    ? freshPool
        .filter((a) => !freshSlugs.has(a.slug) && !worthSlugs.has(a.slug))
        .map((a) => {
          const words = new Set(
            `${spotlight.title} ${spotlight.excerpt}`.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 3),
          );
          const shared = `${a.title} ${a.excerpt}`
            .toLowerCase()
            .split(/[^a-z0-9]+/)
            .filter((w) => words.has(w)).length;
          return { a, score: (a.category === spotlight.category ? 100 : 0) + shared };
        })
        .sort((x, y) => y.score - x.score)
        .slice(0, 2)
        .map(({ a }) => a)
    : [];

  // Honest library totals for the masthead dateline.
  const totalReadingMinutes = articles.reduce((sum, a) => sum + a.readingTime, 0);

  // Update transparency, from real frontmatter dates only: how many
  // guides carry a later "updated" date than their publication date,
  // and the most recent such update.
  const updatedGuides = articles.filter((a) => a.updated > a.date);
  const latestUpdate = updatedGuides.reduce<string | undefined>(
    (latest, a) => (!latest || a.updated > latest ? a.updated : latest),
    undefined,
  );

  // This week's reading for the newsletter card = the three newest
  // guides (evergreen pins excluded — already linked above).
  const newestThree = articles
    .filter((a) => !reservedSlugs.has(a.slug))
    .slice(0, 3);

  return (
    <div>
      {/* Masthead — newspaper dateline + display headline */}
      <section className="relative border-b border-slate-200/80 bg-[#fafbfd]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(52rem_24rem_at_85%_-10%,rgba(37,99,235,0.10),transparent_60%),radial-gradient(40rem_20rem_at_-10%_110%,rgba(139,92,246,0.08),transparent_60%)]"
        />
        <div className="relative mx-auto max-w-6xl px-4">
          {/* Dateline */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 py-3.5 font-mono text-[13px] font-semibold uppercase tracking-[0.2em] text-slate-600">
            <DateLine />
            <span>
              {articles.length} in-depth articles{" "}
              <span aria-hidden="true" className="mx-1 text-blue-500">◆</span>{" "}
              {CATEGORIES.length} topics{" "}
              <span aria-hidden="true" className="mx-1 text-blue-500">◆</span>{" "}
              {totalReadingMinutes} min of reading
            </span>
          </div>
          <div className="py-14 sm:py-20">
            <Kicker>Tech &amp; AI Tools Hub</Kicker>
            <h1 className="animate-fade-up font-display mt-5 max-w-4xl text-[3.4rem] font-black leading-[1.08] sm:leading-[1.02] tracking-tight text-[#111827] sm:text-7xl lg:text-[5.25rem]">
              AI tools and tech,{" "}
              <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-violet-600 bg-clip-text pr-2 italic text-transparent">
                explained simply.
              </span>
            </h1>
            <p style={stagger(1)} className="animate-fade-up mt-6 max-w-2xl text-xl leading-relaxed text-slate-600">
              {SITE_TAGLINE}
            </p>
            <div style={stagger(2)} className="animate-fade-up mt-7 flex flex-wrap items-center gap-3 print:hidden">
              <Link
                href="#evergreen-essentials"
                className="inline-flex min-h-[48px] items-center rounded-full bg-[#111827] px-6 py-3 text-sm font-bold text-white shadow-md shadow-slate-900/15 transition duration-300 hover:-translate-y-0.5 hover:bg-blue-700 motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Start with the essential guides
              </Link>
              <Link
                href="/tools"
                className="inline-flex min-h-[48px] items-center rounded-full bg-white px-6 py-3 text-sm font-bold text-blue-700 ring-1 ring-blue-200 transition duration-300 hover:-translate-y-0.5 hover:ring-blue-400 motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Try the 10 free Lab tools
              </Link>
              <Link
                href="/free-ai-tools-limits-tracker"
                className="inline-flex min-h-[48px] items-center rounded-full bg-white px-6 py-3 text-sm font-bold text-blue-700 ring-1 ring-blue-200 transition duration-300 hover:-translate-y-0.5 hover:ring-blue-400 motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Check free-plan limits
              </Link>
            </div>
            <p style={stagger(2)} className="animate-fade-up mt-4 max-w-2xl text-sm leading-relaxed text-slate-600">
              Every guide is researched against official sources and reviewed
              by a human editor before publication —{" "}
              <Link
                href="/editorial-policy"
                className="inline-flex min-h-[44px] items-center rounded font-bold text-blue-700 underline decoration-blue-300 decoration-2 underline-offset-4 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                how we check our work
              </Link>
              . The Lab tools run entirely in your browser: no sign-up, and
              nothing you type is sent anywhere.
            </p>
            <div style={stagger(2)} className="animate-fade-up">
              <SearchBox variant="home" inputId="home-search" />
            </div>
            <div style={stagger(3)} className="animate-fade-up mt-5 flex flex-wrap items-center gap-2 text-sm print:hidden">
              <span className="font-mono text-[13px] font-bold uppercase tracking-[0.2em] text-slate-600">
                Popular
              </span>
              <Link
                href="/blog?q=AI+productivity+tools"
                className="inline-flex min-h-[44px] items-center rounded-full bg-white px-3.5 py-1.5 font-semibold text-slate-600 ring-1 ring-slate-300 transition duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:text-blue-700 hover:ring-blue-300 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                AI productivity tools
              </Link>
              <Link
                href="/blog?q=ChatGPT+vs+Claude+vs+Gemini"
                className="inline-flex min-h-[44px] items-center rounded-full bg-white px-3.5 py-1.5 font-semibold text-slate-600 ring-1 ring-slate-300 transition duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:text-blue-700 hover:ring-blue-300 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                ChatGPT vs Claude vs Gemini
              </Link>
              <Link
                href="/blog?q=online+safety"
                className="inline-flex min-h-[44px] items-center rounded-full bg-white px-3.5 py-1.5 font-semibold text-slate-600 ring-1 ring-slate-300 transition duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:text-blue-700 hover:ring-blue-300 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                online safety
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Spotlight — the newest article, asymmetric feature */}
      {spotlight && (
        <section className="mx-auto max-w-6xl overflow-x-clip px-4 py-16 sm:py-20" aria-label="Spotlight">
          <Spotlight article={spotlight} related={spotlightRelated} />
        </section>
      )}

      {/* What should AI do for you today? — intent picker */}
      <section id="find-by-task" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-4" aria-label="What should AI do for you today?">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-50 via-white to-violet-50 px-6 py-9 shadow-[0_1px_3px_rgba(17,24,39,0.04),0_24px_48px_-28px_rgba(37,99,235,0.45)] ring-1 ring-blue-100 sm:px-10 sm:py-11">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-blue-500/10 blur-3xl"
          />
          <div className="relative flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <div>
              <Kicker>Start here</Kicker>
              <h2 className="font-display mt-3 text-3xl font-black tracking-tight text-[#111827] sm:text-4xl">
                What should AI do for you today?
              </h2>
              <p className="mt-2.5 max-w-xl text-base leading-relaxed text-slate-600">
                Start with the job, not the tool — pick a task and we will point you at the right guide.
              </p>
            </div>
          </div>
          <div className="relative mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TASKS.map((t, i) => {
              const start = taskStartHere(
                t,
                articles.filter((a) => !reservedSlugs.has(a.slug)),
              );
              const count = taskMatches(t, articles).length;
              return (
                <div
                  key={t.label}
                  style={stagger(i)}
                  className="animate-fade-up group/intent flex flex-col rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 focus-within:-translate-y-1 motion-reduce:hover:translate-y-0 hover:shadow-[0_16px_32px_-16px_rgba(37,99,235,0.5)] hover:ring-blue-300 focus-within:ring-2 focus-within:ring-blue-600"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-50 font-mono text-[13px] font-bold text-blue-700 ring-1 ring-blue-100 transition duration-300 group-hover/intent:scale-110 group-hover/intent:bg-blue-600 group-hover/intent:text-white motion-reduce:group-hover/intent:scale-100"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-slate-600">
                      {count} {count === 1 ? "guide" : "guides"}
                    </span>
                  </div>
                  <h3 className="font-display mt-3.5 text-lg font-black tracking-tight text-[#111827]">
                    <Link
                      href={`/blog?q=${encodeURIComponent(t.query)}`}
                      aria-label={`Guides to help you ${t.label.toLowerCase()}`}
                      className="rounded transition duration-300 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      {t.label}
                    </Link>
                  </h3>
                  <p className="mt-1 text-[0.95rem] leading-relaxed text-slate-600">{t.blurb}</p>
                  {start && (
                    <p className="mt-3.5 flex-1 border-t border-slate-100 pt-3.5 text-sm leading-snug">
                      <span className="font-mono text-[13px] font-bold uppercase tracking-[0.16em] text-blue-700">
                        Start here ·{" "}
                      </span>
                      <Link
                        href={`/blog/${start.slug}`}
                        className="rounded font-semibold text-slate-800 transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                      >
                        {start.title}
                      </Link>{" "}
                      <span className="font-mono text-[13px] font-semibold uppercase tracking-[0.12em] text-slate-600">
                        {start.category} · {start.readingTime} min
                      </span>
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Evergreen essentials — pinned foundational guides, always
          linked from the homepage however new the rest of the page is */}
      {evergreenPins.length > 0 && (
        <section
          id="evergreen-essentials"
          className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-16 pt-14 sm:pb-20"
          aria-label="Evergreen essentials"
        >
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <div>
              <Kicker>Start here · Evergreen essentials</Kicker>
              <h2 className="font-display mt-3 text-3xl font-black tracking-tight text-[#111827] sm:text-4xl">
                {evergreenPins.length} essentials to start with
              </h2>
              <p className="mt-2.5 max-w-xl text-base leading-relaxed text-slate-600">
                The foundational guides to start with — AI basics,
                work, passwords, chatbots and privacy.
              </p>
            </div>
          </div>
          <ol className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {evergreenPins.map((a, i) => (
              <li
                key={a.slug}
                style={stagger(i)}
                className="animate-fade-up group relative flex flex-col overflow-hidden rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 focus-within:-translate-y-1 motion-reduce:hover:translate-y-0 hover:shadow-[0_16px_32px_-16px_rgba(37,99,235,0.5)] hover:ring-blue-300 focus-within:ring-2 focus-within:ring-blue-600"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400"
                />
                <span
                  aria-hidden="true"
                  className="font-mono text-[13px] font-bold tracking-[0.22em] text-blue-700"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display mt-2.5 text-lg font-black leading-snug tracking-tight text-[#111827]">
                  <Link
                    href={`/blog/${a.slug}`}
                    className="rounded transition duration-300 group-hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    {a.title}
                  </Link>
                </h3>
                <p className="mt-3 border-t border-slate-100 pt-3 font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-slate-600">
                  <span className="font-bold text-blue-700">{a.category}</span>{" "}
                  · {a.readingTime} min read
                </p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Topic clusters — anchor guides for the four subjects readers
          arrive with, each cluster linked as a set */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:pb-20" aria-label="Explore by topic cluster">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <div>
            <Kicker>Explore by topic</Kicker>
            <h2 className="font-display mt-3 text-3xl font-black tracking-tight text-[#111827] sm:text-4xl">
              Four topics, properly covered
            </h2>
            <p className="mt-2.5 max-w-xl text-base leading-relaxed text-slate-600">
              Notion, browser extensions, AI explainers and online security —
              start with the anchor guide, then follow the cluster.
            </p>
          </div>
        </div>
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {CLUSTERS.map((cluster, i) => {
            const guides = cluster.slugs
              .map((slug) => articles.find((a) => a.slug === slug))
              .filter((a): a is Article => a !== undefined && a.slug !== spotlight?.slug);
            if (guides.length === 0) return null;
            return (
              <section
                key={cluster.label}
                style={stagger(i)}
                aria-labelledby={`cluster-${i}`}
                className="animate-fade-up group relative flex flex-col overflow-hidden rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 focus-within:-translate-y-1 motion-reduce:hover:translate-y-0 hover:shadow-[0_16px_32px_-16px_rgba(37,99,235,0.5)] hover:ring-blue-300 focus-within:ring-2 focus-within:ring-blue-600 sm:p-7"
              >
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400" />
                <h3 id={`cluster-${i}`} className="font-display text-xl font-black tracking-tight text-[#111827]">
                  {cluster.label}
                </h3>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-slate-600">{cluster.blurb}</p>
                <p className="mt-4 border-t border-slate-100 pt-4 font-mono text-[13px] font-bold uppercase tracking-[0.16em] text-blue-700">
                  Read in this order
                </p>
                <ol className="mt-3 flex-1 space-y-3">
                  {guides.map((a, step) => (
                    <li key={a.slug} className="flex items-baseline gap-2.5">
                      <span aria-hidden="true" className="flex h-5 w-5 shrink-0 translate-y-[3px] items-center justify-center rounded-full bg-blue-50 font-mono text-[11px] font-bold text-blue-700 ring-1 ring-blue-100">
                        {step + 1}
                      </span>
                      <span className="text-sm leading-snug">
                        <Link
                          href={`/blog/${a.slug}`}
                          className="rounded font-semibold text-slate-800 transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                        >
                          {a.title}
                        </Link>{" "}
                        <span className="font-mono text-[13px] font-semibold uppercase tracking-[0.12em] text-slate-600">
                          {a.readingTime} min
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
                <Link
                  href={`/blog?q=${encodeURIComponent(cluster.query)}`}
                  aria-label={`Search all ${cluster.label} guides`}
                  className="group/cluster mt-5 inline-flex min-h-[44px] items-center gap-1.5 rounded text-sm font-bold text-blue-600 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  Search all {cluster.label} guides
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover/cluster:translate-x-1 motion-reduce:group-hover/cluster:translate-x-0">
                    →
                  </span>
                </Link>
              </section>
            );
          })}
        </div>
      </section>

      {/* The Shortlist — ranked picks with verdicts, on a soft-grey band */}
      {shortlist.length > 0 && (
        <section
          className={`bg-[#f1f5f9]/70 ${evergreenPins.length > 0 ? "" : "mt-14"}`}
          aria-label="The Shortlist"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
            <SectionHeader
              index="01"
              eyebrow="The Shortlist"
              title="Three picks worth your time"
              subhead="The guides we would send a friend this week — ranked, with the verdict up front."
              href="/blog"
              linkLabel="View all articles"
            />
            <Shortlist articles={shortlist} />
          </div>
        </section>
      )}

      {/* Versus — head-to-head comparisons */}
      {versus.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20" aria-label="Versus">
          <SectionHeader
            index="02"
            eyebrow="Versus"
            title="Head to head"
            subhead="Comparisons, settled plainly — no hype, just the differences that matter."
            href="/blog?category=Reviews"
            linkLabel="All comparisons"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:gap-8">
            {versus.map((a, i) => (
              <VersusCard key={a.slug} article={a} index={i} />
            ))}
          </div>
          <p className="mt-8 rounded-2xl bg-blue-50/70 px-5 py-4 text-[0.95rem] leading-relaxed text-slate-700 ring-1 ring-blue-100">
            Choosing on price alone? Free plans change often, and the limit
            that matters is rarely the headline one. Check the{" "}
            <Link
              href="/free-ai-tools-limits-tracker"
              className="rounded font-bold text-blue-700 underline decoration-blue-300 decoration-2 underline-offset-4 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              Free AI Tools Limits Tracker
            </Link>{" "}
            for the current free-plan limits, then read the comparison for
            the trade-offs behind them.
          </p>
        </section>
      )}

      {/* Fresh off the press — chronological list, soft band */}
      {fresh.length > 0 && (
      <section className="bg-[#f1f5f9]/70" aria-label="Fresh off the press">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
          <SectionHeader
            index="03"
            eyebrow="Fresh off the press"
            title="The newest guides"
            subhead="The newest guides, in order — newest first."
            href="/blog"
            linkLabel="View all articles"
          />
          <FreshList articles={fresh} />
        </div>
      </section>
      )}

      {/* Worth your time — the longer reads */}
      {worthYourTime.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20" aria-label="Worth your time">
          <SectionHeader
            index="04"
            eyebrow="Worth your time"
            title="The longer reads"
            subhead="The longer, deeper guides, for when you have time to go properly into a topic."
          />
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {worthYourTime.map((a, i) => (
              <li
                key={a.slug}
                style={stagger(i)}
                className="animate-fade-up group relative flex flex-col overflow-hidden rounded-[1.5rem] bg-white p-6 shadow-[0_1px_2px_rgba(17,24,39,0.04),0_14px_32px_-20px_rgba(17,24,39,0.35)] ring-1 ring-slate-200/90 transition duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0 hover:shadow-[0_24px_44px_-20px_rgba(37,99,235,0.35)] hover:ring-blue-200 focus-within:-translate-y-1 focus-within:ring-2 focus-within:ring-blue-600"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400"
                />
                <span
                  aria-hidden="true"
                  className="font-display origin-left bg-gradient-to-b from-blue-700 to-violet-600 bg-clip-text text-5xl font-black leading-none text-transparent opacity-70 transition duration-300 group-hover:opacity-100"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display mt-4 text-lg font-black leading-snug tracking-tight text-[#111827]">
                  <Link
                    href={`/blog/${a.slug}`}
                    className="transition duration-300 group-hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                  >
                    {a.title}
                  </Link>
                </h3>
                <p className="mt-2 line-clamp-3 flex-1 text-[0.95rem] leading-relaxed text-slate-600">
                  {a.excerpt}
                </p>
                <p className="mt-4 border-t border-slate-100 pt-3.5 font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-slate-600">
                  <Link
                    href={`/blog?category=${encodeURIComponent(a.category)}`}
                    aria-label={`More in ${a.category}`}
                    className="-my-2 inline-flex min-h-[44px] items-center rounded py-1.5 font-bold text-blue-700 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    {a.category}
                  </Link>{" "}
                  · <time dateTime={a.date}>{formatDate(a.date)}</time> · {a.readingTime} min read
                </p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Pick by task — job-to-be-done tiles, soft band */}
      <section className="bg-[#f1f5f9]/70" aria-label="Pick by task">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
          <SectionHeader
            index="05"
            eyebrow="Pick by task"
            title="Start with the job"
            subhead="Six jobs, six starting points — every tile leads to the guides that do that job best."
            href="/blog"
            linkLabel="View all articles"
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {TASKS.map((t, i) => (
              <TaskTile
                key={t.label}
                task={t}
                index={i}
                articles={articles}
                excludeSlugs={reservedSlugs}
              />
            ))}
          </div>
        </div>
      </section>

      {/* The Lab — hands-on experiments on a deep-navy band */}
      <section className="relative overflow-hidden bg-[#111827]" aria-label="The Lab">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(46rem_22rem_at_15%_-10%,rgba(37,99,235,0.28),transparent_60%),radial-gradient(38rem_20rem_at_90%_115%,rgba(139,92,246,0.22),transparent_60%)]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-600 via-blue-400 to-violet-500"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-20">
          <SectionHeader
            index="06"
            eyebrow="The Lab"
            title="Step into the Lab"
            subhead="Ten hands-on experiments you run yourself — no sign-up, no tracking, nothing you type ever leaves your browser."
            href="/tools"
            linkLabel="Enter the Lab"
            dark
          />
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            <LabExperiment
              index={0}
              numeral="01"
              href="/tools/ai-cost-calculator"
              title="AI Subscription Cost Calculator"
              question="What do my AI subscriptions really add up to?"
              blurb="Add up ChatGPT Plus, Claude Pro, Google AI Pro and more — monthly and yearly, with the maths shown."
            />
            <LabExperiment
              index={1}
              numeral="02"
              href="/tools/password-strength"
              title="Password Strength Checker"
              question="Would my password survive a real attack?"
              blurb="An honest score with a checklist of what to fix — checked only in your browser, never sent anywhere."
            />
            <LabExperiment
              index={2}
              numeral="04"
              href="/tools/image-compressor"
              title="Image Compressor"
              question="How small can this image get?"
              blurb="Shrink photos and screenshots with quality, width, and format controls — privately, with no upload."
            />
            <LabExperiment
              index={3}
              numeral="05"
              href="/tools/word-counter"
              title="Word Counter"
              question="How long is this, really?"
              blurb="Words, characters, keyword density, and a word-limit helper — counted instantly as you type."
            />
            <LabExperiment
              index={4}
              numeral="06"
              href="/tools/qr-code-generator"
              title="QR Code Generator"
              question="Can I share this with one scan?"
              blurb="QR codes for links, Wi-Fi, email, and phone numbers — no sign-up, no expiry, no tracking service."
            />
            <LabExperiment
              index={5}
              numeral="10"
              href="/tools/ai-token-counter"
              title="AI Token Counter"
              question="How many tokens is this — and what would it cost?"
              blurb="Estimate tokens, check context-window fit, and work out API input cost at your own rate."
            />
            <li style={stagger(6)} className="animate-fade-up group relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-blue-700 via-blue-600 to-violet-600 p-6 ring-1 ring-white/20 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-20px_rgba(37,99,235,0.8)] motion-reduce:hover:translate-y-0 sm:col-span-2 sm:p-7">
              <p className="font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-100">
                Experiments 03 · 07 · 08 · 09
              </p>
              <h3 className="font-display mt-4 text-[1.4rem] font-black leading-snug tracking-tight text-white">
                <Link
                  href="/tools"
                  className="transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-700"
                >
                  View all 10 experiments
                </Link>
              </h3>
              <p className="mt-2.5 text-[0.95rem] leading-relaxed text-blue-50">
                Reading time, JSON formatting, colour contrast, percentages — plus search and
                category filters to find the right tool fast.
              </p>
              <Link
                href="/tools"
                className="relative mt-6 inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-blue-700 shadow-md transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-700"
              >
                Enter the Lab
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0">
                  →
                </span>
              </Link>
            </li>
          </ol>
        </div>
      </section>

      {/* Browse by topic — real per-category counts */}
      <TopicStrip articles={articles} />

      {/* Next steps — one clear path per reader intent, plus how we
          work and when guides were last updated */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:pb-20" aria-label="Choose your next step">
        <SectionHeader
          index="08"
          eyebrow="Next steps"
          title="Where to go from here"
          subhead="Four honest routes through the site — pick the one that matches what you came to do."
        />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              step: "Compare",
              title: "Settle a head-to-head",
              blurb: "Side-by-side comparisons with the trade-offs stated plainly, not just a winner.",
              href: "/blog?category=Reviews",
              cta: "Read the comparisons",
            },
            {
              step: "Check the limits",
              title: "See what “free” really allows",
              blurb: "Current free-plan limits in one maintained tracker, so a trial limit does not surprise you later.",
              href: "/free-ai-tools-limits-tracker",
              cta: "Open the limits tracker",
            },
            {
              step: "Find by task",
              title: "Start with the job",
              blurb: "Writing, learning, staying safe or working faster — begin with the task, not the tool name.",
              href: "#find-by-task",
              cta: "Pick a task",
            },
            {
              step: "Do it now",
              title: "Run a Lab tool",
              blurb: "Ten free tools that run in your browser — no sign-up, and nothing you type is sent anywhere.",
              href: "/tools",
              cta: "Enter the Lab",
            },
          ].map((path, i) => (
            <li
              key={path.step}
              style={stagger(i)}
              className="animate-fade-up group relative flex flex-col overflow-hidden rounded-[1.5rem] bg-white p-6 shadow-[0_1px_2px_rgba(17,24,39,0.04),0_14px_32px_-20px_rgba(17,24,39,0.35)] ring-1 ring-slate-200/90 transition duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0 hover:shadow-[0_24px_44px_-20px_rgba(37,99,235,0.35)] hover:ring-blue-200 focus-within:ring-2 focus-within:ring-blue-600"
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400" />
              <p className="font-mono text-[13px] font-bold uppercase tracking-[0.2em] text-blue-700">
                {path.step}
              </p>
              <h3 className="font-display mt-3 text-lg font-black leading-snug tracking-tight text-[#111827]">
                {path.title}
              </h3>
              <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-slate-600">
                {path.blurb}
              </p>
              <Link
                href={path.href}
                className="group/next mt-5 inline-flex min-h-[44px] items-center gap-1.5 rounded text-sm font-bold text-blue-600 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {path.cta}
                <span aria-hidden="true" className="transition-transform duration-300 group-hover/next:translate-x-1 motion-reduce:group-hover/next:translate-x-0">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm leading-relaxed text-slate-600">
          How we work: guides are researched against official sources and
          reviewed by a human editor before publication —{" "}
          <Link
            href="/editorial-policy"
            className="rounded font-bold text-blue-700 underline decoration-blue-300 decoration-2 underline-offset-4 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            read our editorial policy
          </Link>
          .
          {latestUpdate && updatedGuides.length > 0 && (
            <>
              {" "}
              {updatedGuides.length}{" "}
              {updatedGuides.length === 1 ? "guide has" : "guides have"} been
              updated since first publication, most recently on{" "}
              <time dateTime={latestUpdate}>{formatDate(latestUpdate)}</time> —
              each updated guide shows its own date.
            </>
          )}
        </p>
      </section>

      {/* Newsletter — refined gradient card, honest coming-soon state,
          plus this week's reading so the card is useful today */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:pb-20">
        <div className="animate-fade-up relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#111827] via-[#16233f] to-[#1e1b4b] px-6 py-12 shadow-[0_32px_64px_-32px_rgba(17,24,39,0.7)] ring-1 ring-white/10 sm:px-12 sm:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-blue-400/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-violet-400/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-blue-600/15 blur-3xl"
          />
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-600 via-blue-400 to-violet-500"
          />
          <div className="relative grid items-start gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
            <div>
              <Kicker dark>Newsletter</Kicker>
              <h2 className="font-display mt-3.5 max-w-2xl text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-[2.75rem]">
                One useful tech guide a week — coming soon
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-300">
                We are building a short weekly roundup of practical AI and tech
                advice without the hype. It is not open yet, so we are not
                collecting email addresses for it.
              </p>
              <div className="mt-7 max-w-xl">
                <NewsletterForm variant="dark" />
              </div>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300">
                Prefer not to wait? Follow the newest guides by{" "}
                <a
                  href="/feed.xml"
                  className="rounded font-bold text-blue-300 underline decoration-blue-400/60 decoration-2 underline-offset-4 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  RSS
                </a>{" "}
                today — no email address needed, and nothing to unsubscribe
                from. The feed lists our newest guides; the newsletter above
                is still being built.
              </p>
            </div>
            <div style={stagger(1)} className="animate-fade-up rounded-3xl bg-white/[0.045] p-6 ring-1 ring-white/10 backdrop-blur-sm transition duration-300 hover:bg-white/[0.07] hover:ring-blue-400/30 sm:p-7">
              <p className="font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-300">
                This week&apos;s reading
              </p>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-slate-300">
                While the newsletter is on its way, start with our three newest guides.
              </p>
              <ul className="mt-5 space-y-4">
                {newestThree.map((a, i) => (
                  <li key={a.slug} style={stagger(i)} className="animate-fade-up flex items-baseline gap-3.5">
                    <span
                      aria-hidden="true"
                      className="font-display bg-gradient-to-b from-blue-300 to-violet-400 bg-clip-text text-2xl font-black leading-none text-transparent"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0">
                      <Link
                        href={`/blog/${a.slug}`}
                        className="font-display block rounded text-base font-black leading-snug tracking-tight text-white transition duration-300 hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                      >
                        {a.title}
                      </Link>
                      <span className="mt-1 block font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-slate-300">
                        {a.category} · <time dateTime={a.date}>{formatDate(a.date)}</time> · {a.readingTime} min read
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="/blog"
                className="group/allnew mt-6 inline-flex min-h-[44px] items-center gap-1.5 rounded text-sm font-bold text-blue-300 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                Browse all {articles.length} guides
                <span aria-hidden="true" className="transition-transform duration-300 group-hover/allnew:translate-x-1 motion-reduce:group-hover/allnew:translate-x-0">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
