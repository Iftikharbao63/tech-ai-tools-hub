import Link from "next/link";
import { CATEGORIES, SITE_TAGLINE, formatDate, getAllArticles, resolveFeaturedImage, type Article } from "@/lib/articles";
import { DateLine } from "@/components/DateLine";
import { NewsletterForm } from "@/components/NewsletterForm";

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

/** Mono signal kicker used across the homepage. */
function Kicker({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p
      className={`flex items-center gap-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.22em] ${
        dark ? "text-blue-300" : "text-blue-600"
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
    <div>
      <div
        className={`h-[3px] rounded-full bg-gradient-to-r ${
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
              className={`font-mono text-[11px] font-bold tracking-[0.22em] ${
                dark ? "text-slate-400" : "text-slate-400"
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
            <p className={`mt-3 max-w-xl text-base leading-relaxed sm:text-[1.05rem] ${dark ? "text-slate-300" : "text-slate-500"}`}>
              {subhead}
            </p>
          )}
        </div>
        {href && linkLabel && (
          <Link
            href={href}
            className={`group/link inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ring-1 transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
              dark
                ? "bg-white/5 text-blue-200 ring-white/20 hover:bg-white/10 hover:text-white focus-visible:ring-offset-[#111827]"
                : "bg-white text-blue-700 ring-slate-200 hover:-translate-y-0.5 hover:text-blue-800 hover:shadow-[0_10px_24px_-12px_rgba(37,99,235,0.45)] hover:ring-blue-300"
            }`}
          >
            {linkLabel}
            <span aria-hidden="true" className="transition-transform duration-300 group-hover/link:translate-x-1">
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
    <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium text-slate-500">
      <Link
        href={`/blog?category=${encodeURIComponent(article.category)}`}
        className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 ring-1 ring-blue-100 transition duration-300 hover:bg-blue-100 hover:ring-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
      >
        {article.category}
      </Link>
      <span>
        By{" "}
        <Link
          href="/author"
          className="font-semibold text-slate-700 transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          {article.author}
        </Link>
      </span>
      <span aria-hidden="true" className="text-slate-300">·</span>
      <time dateTime={article.date}>{formatDate(article.date)}</time>
      <span aria-hidden="true" className="text-slate-300">·</span>
      <span className="inline-flex items-center gap-1.5">
        <span aria-hidden="true" className="text-blue-600">⏱</span>
        {article.readingTime} min read
      </span>
    </p>
  );
}

/** Spotlight — the newest article as an asymmetric feature: big serif
 * headline and words on the left, large 16:9 image on the right. */
function Spotlight({ article }: { article: Article }) {
  const image = resolveFeaturedImage(article);
  return (
    <article className="group relative grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
      {/* Soft ambient glow behind the feature — atmosphere, not decoration. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 -z-10 h-72 w-72 -translate-y-1/2 rounded-full bg-blue-500/10 blur-3xl"
      />
      <div>
        <p className="inline-flex items-center gap-2.5 rounded-full bg-[#111827] py-1.5 pl-3 pr-4 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-blue-300 shadow-[0_10px_24px_-12px_rgba(17,24,39,0.6)]">
          <span aria-hidden="true" className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-400" />
          </span>
          Spotlight · New today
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
        <div className="mt-6 border-t border-slate-200/80 pt-5">
          <Byline article={article} />
        </div>
        <Link
          href={`/blog/${article.slug}`}
          className="group/cta mt-7 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-blue-700 via-blue-600 to-violet-600 px-6 py-3 text-sm font-bold text-white shadow-[0_14px_30px_-12px_rgba(37,99,235,0.65)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_38px_-14px_rgba(37,99,235,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Read the guide
          <span aria-hidden="true" className="transition-transform duration-300 group-hover/cta:translate-x-1">
            →
          </span>
        </Link>
      </div>
      {image && (
        <figure>
          <Link
            href={`/blog/${article.slug}`}
            aria-label={article.title}
            className="relative block overflow-hidden rounded-[2rem] shadow-[0_2px_6px_rgba(17,24,39,0.08),0_32px_64px_-24px_rgba(17,24,39,0.45)] ring-1 ring-slate-900/10 transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-4"
          >
            <img
              src={image}
              alt={article.title}
              width={1200}
              height={675}
              loading="eager"
              decoding="async"
              className="aspect-[16/9] w-full object-cover transition duration-700 ease-out group-hover:scale-[1.035]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111827]/35 via-transparent to-transparent opacity-80 transition duration-500 group-hover:opacity-100"
            />
            <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-blue-700 shadow-lg backdrop-blur">
              {article.category}
            </span>
            <span
              aria-hidden="true"
              className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-1 items-center justify-center rounded-full bg-blue-600 text-base font-bold text-white opacity-0 shadow-xl transition duration-300 group-hover:translate-y-0 group-hover:opacity-100"
            >
              →
            </span>
          </Link>
          <figcaption className="mt-3.5 flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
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
            className="group relative border-b border-slate-200/80 transition duration-300 hover:bg-white"
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 bg-gradient-to-b from-blue-600 to-violet-500 transition-transform duration-300 group-hover:scale-y-100"
            />
            <div className="flex gap-5 px-3 py-7 transition duration-300 group-hover:translate-x-1 sm:gap-8 sm:px-5 sm:py-8">
              <span
                className="font-display bg-gradient-to-b from-blue-500 to-violet-400 bg-clip-text text-6xl font-black leading-[0.9] text-transparent opacity-35 transition duration-300 group-hover:opacity-90 sm:text-7xl"
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-blue-600">
                  {a.category}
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
                <p className="mt-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  {formatDate(a.date)} <span aria-hidden="true" className="mx-1 text-slate-300">·</span> {a.readingTime} min read
                </p>
              </div>
              {image && (
                <Link
                  href={`/blog/${a.slug}`}
                  aria-label={a.title}
                  tabIndex={-1}
                  className="hidden w-44 shrink-0 self-center overflow-hidden rounded-2xl shadow-[0_16px_32px_-18px_rgba(17,24,39,0.45)] ring-1 ring-slate-900/10 md:block lg:w-52"
                >
                  <img
                    src={image}
                    alt=""
                    width={1200}
                    height={675}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/9] w-full object-cover transition duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </Link>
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
function VersusCard({ article }: { article: Article }) {
  const names = versusNames(article.title);
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.05),0_18px_40px_-24px_rgba(17,24,39,0.35)] ring-1 ring-slate-200/90 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-20px_rgba(37,99,235,0.35)] hover:ring-blue-200">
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
        <p className="relative mb-5 text-center font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-blue-300/80">
          Head to head
        </p>
        <div className="relative flex flex-wrap items-center justify-center gap-x-3 gap-y-3">
          {names.map((n, i) => (
            <span key={n + i} className="flex items-center gap-3">
              {i > 0 && (
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-xs font-black tracking-widest text-white shadow-[0_0_0_5px_rgba(37,99,235,0.22),0_12px_24px_-8px_rgba(37,99,235,0.8)] transition duration-300 group-hover:scale-110"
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
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-blue-600">
          {article.category}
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
        <div className="mt-5 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
            {formatDate(article.date)} · {article.readingTime} min
          </p>
          <Link
            href={`/blog/${article.slug}`}
            className="group/read inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            Read the comparison
            <span aria-hidden="true" className="transition-transform duration-300 group-hover/read:translate-x-1">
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
      {articles.map((a) => (
        <li key={a.slug} className="group border-b border-slate-200/80">
          <div className="flex items-center gap-x-5 gap-y-2 px-3 py-5 transition duration-300 group-hover:bg-white sm:px-4">
            <time
              dateTime={a.date}
              className="hidden w-32 shrink-0 font-mono text-[11px] font-bold uppercase leading-relaxed tracking-[0.14em] text-slate-400 sm:block"
            >
              {formatDate(a.date)}
            </time>
            <span
              aria-hidden="true"
              className="hidden h-8 w-px shrink-0 bg-gradient-to-b from-blue-200 via-slate-200 to-transparent sm:block"
            />
            <h3 className="font-display min-w-0 flex-1 text-xl font-black leading-snug tracking-tight text-[#111827] transition duration-300 group-hover:translate-x-1 sm:text-[1.35rem]">
              <Link
                href={`/blog/${a.slug}`}
                className="transition duration-300 group-hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                {a.title}
              </Link>
            </h3>
            <span className="hidden shrink-0 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700 ring-1 ring-blue-100 md:inline-block">
              {a.category}
            </span>
            <span className="shrink-0 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
              {a.readingTime} min
            </span>
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-blue-600 ring-1 ring-slate-200 transition duration-300 group-hover:bg-blue-600 group-hover:text-white group-hover:ring-blue-600"
            >
              →
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Pick by task — start from the job, not the tool. Each tile matches
 * articles by keyword and links to the matching search. */
const TASKS: { label: string; blurb: string; query: string; keywords: string[]; glyph: string }[] = [
  { label: "Write better", blurb: "Emails, essays and resumes.", query: "write", keywords: ["write", "writing", "email", "resume"], glyph: "✎" },
  { label: "Create images & video", blurb: "Photos, video and AI art.", query: "image", keywords: ["photo", "video", "image"], glyph: "◐" },
  { label: "Learn something new", blurb: "Beginner guides, plainly told.", query: "learn", keywords: ["learn", "beginner", "guide"], glyph: "◎" },
  { label: "Stay safe online", blurb: "Passwords, privacy and VPNs.", query: "safe", keywords: ["safe", "password", "vpn", "privacy"], glyph: "⬢" },
  { label: "Work faster", blurb: "Productivity and quick fixes.", query: "productivity", keywords: ["productivity", "faster", "speed"], glyph: "↗" },
  { label: "Save money", blurb: "Free tools and budget picks.", query: "free", keywords: ["free", "budget"], glyph: "◍" },
];

function TaskTile({
  task,
  index,
  articles,
}: {
  task: (typeof TASKS)[number];
  index: number;
  articles: Article[];
}) {
  const haystack = (a: Article) => `${a.title} ${a.excerpt}`.toLowerCase();
  const matches = articles.filter((a) => task.keywords.some((k) => haystack(a).includes(k))).slice(0, 2);
  return (
    <section
      className="group relative flex flex-col overflow-hidden rounded-[1.5rem] bg-white p-6 shadow-[0_1px_2px_rgba(17,24,39,0.04),0_14px_32px_-20px_rgba(17,24,39,0.35)] ring-1 ring-slate-200/90 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_44px_-20px_rgba(37,99,235,0.35)] hover:ring-blue-200 sm:p-7"
      aria-label={task.label}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-blue-600 to-violet-500 transition-transform duration-300 group-hover:scale-x-100"
      />
      <div className="flex items-start justify-between gap-4">
        <span
          aria-hidden="true"
          className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#111827] to-blue-700 text-lg text-white shadow-[0_12px_24px_-12px_rgba(37,99,235,0.8)] transition duration-300 group-hover:scale-105"
        >
          {task.glyph}
        </span>
        <span aria-hidden="true" className="font-mono text-[11px] font-bold tracking-[0.22em] text-slate-300 transition duration-300 group-hover:text-blue-400">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="font-display mt-5 text-[1.4rem] font-black tracking-tight text-[#111827]">
        {task.label}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{task.blurb}</p>
      <ul className="mt-5 flex-1 space-y-3.5 border-t border-slate-100 pt-5">
        {matches.map((a) => (
          <li key={a.slug} className="flex items-baseline gap-2.5">
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 translate-y-[-2px] rounded-full bg-gradient-to-br from-blue-600 to-violet-500" />
            <Link
              href={`/blog/${a.slug}`}
              className="text-sm font-semibold leading-snug text-slate-800 transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              {a.title}
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href={`/blog?q=${encodeURIComponent(task.query)}`}
        className="group/all mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
      >
        See all for “{task.label}”
        <span aria-hidden="true" className="transition-transform duration-300 group-hover/all:translate-x-1">
          →
        </span>
      </Link>
    </section>
  );
}

/** One Lab experiment card, presented on the deep-navy band. */
function LabExperiment({
  numeral,
  href,
  title,
  question,
  blurb,
}: {
  numeral: string;
  href: string;
  title: string;
  question: string;
  blurb: string;
}) {
  return (
    <li className="group relative overflow-hidden rounded-[1.5rem] bg-white/[0.045] p-6 ring-1 ring-white/10 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white/[0.07] hover:ring-blue-400/40 sm:p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-blue-500/15 blur-2xl transition duration-500 group-hover:bg-blue-500/25"
      />
      <div className="relative flex items-center justify-between gap-4">
        <span
          aria-hidden="true"
          className="font-display bg-gradient-to-b from-blue-300 to-violet-400 bg-clip-text text-5xl font-black leading-none text-transparent"
        >
          {numeral}
        </span>
        <span className="rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-blue-300 ring-1 ring-blue-400/30">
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
      <p className="relative mt-2.5 text-sm italic leading-relaxed text-blue-200/90">
        {question}
      </p>
      <p className="relative mt-2.5 text-sm leading-relaxed text-slate-300">
        {blurb}
      </p>
      <Link
        href={href}
        className="group/run relative mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-blue-300 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
      >
        Run the experiment
        <span aria-hidden="true" className="transition-transform duration-300 group-hover/run:translate-x-1">
          →
        </span>
      </Link>
    </li>
  );
}

export default function HomePage() {
  const articles = getAllArticles();

  // Spotlight = the newest article. Every other section draws from the
  // remaining articles, so no story appears twice on the page.
  const spotlight = articles[0];
  const rest = articles.slice(1);

  // The Shortlist = editor-selected featured articles (excluding spotlight).
  const shortlist = rest.filter((a) => a.featured).slice(0, 3);
  const shortlistSlugs = new Set(shortlist.map((a) => a.slug));

  // Versus = comparison articles ("X vs Y"), excluding spotlight/shortlist.
  const versus = rest
    .filter((a) => !shortlistSlugs.has(a.slug) && /\s+vs\s+/i.test(a.title))
    .slice(0, 3);
  const versusSlugs = new Set(versus.map((a) => a.slug));

  // Fresh = the next newest articles after spotlight, shortlist, versus.
  const usedSlugs = new Set([...shortlistSlugs, ...versusSlugs]);
  const freshPool = rest.filter((a) => !usedSlugs.has(a.slug));
  const fresh = freshPool.slice(0, 8);
  const freshSlugs = new Set(fresh.map((a) => a.slug));

  // Worth your time = the longest remaining reads.
  const worthYourTime = freshPool
    .filter((a) => !freshSlugs.has(a.slug))
    .sort((a, b) => b.readingTime - a.readingTime || a.slug.localeCompare(b.slug))
    .slice(0, 4);

  return (
    <div>
      {/* Masthead — newspaper dateline + display headline */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-[#fafbfd]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(52rem_24rem_at_85%_-10%,rgba(37,99,235,0.10),transparent_60%),radial-gradient(40rem_20rem_at_-10%_110%,rgba(139,92,246,0.08),transparent_60%)]"
        />
        <div className="relative mx-auto max-w-6xl px-4">
          {/* Dateline */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
            <DateLine />
            <span>
              {articles.length} in-depth articles{" "}
              <span aria-hidden="true" className="mx-1 text-blue-500">◆</span>{" "}
              {CATEGORIES.length} topics
            </span>
          </div>
          <div className="animate-fade-up py-14 sm:py-20">
            <Kicker>Tech &amp; AI Tools Hub</Kicker>
            <h1 className="font-display mt-5 max-w-4xl text-[3.4rem] font-black leading-[0.98] tracking-tight text-[#111827] sm:text-7xl lg:text-[5.25rem]">
              AI tools and tech,{" "}
              <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-violet-600 bg-clip-text italic text-transparent">
                explained simply.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-slate-600">
              {SITE_TAGLINE}
            </p>
            <form
              action="/blog"
              method="get"
              className="mt-9 flex max-w-xl flex-col gap-2 rounded-[1.4rem] bg-white p-2 shadow-[0_1px_3px_rgba(17,24,39,0.05),0_24px_48px_-24px_rgba(17,24,39,0.35)] ring-1 ring-slate-200/90 transition duration-300 focus-within:ring-2 focus-within:ring-blue-600 sm:flex-row sm:items-center sm:rounded-full"
            >
              <label htmlFor="home-search" className="sr-only">
                Search articles
              </label>
              <span aria-hidden="true" className="hidden pl-3 text-slate-400 sm:block">
                <svg width="17" height="17" viewBox="0 0 20 20" fill="none">
                  <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.8" />
                  <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </span>
              <input
                id="home-search"
                name="q"
                type="search"
                placeholder="Search guides, tools and reviews…"
                className="min-w-0 flex-1 rounded-full bg-transparent px-4 py-2.5 text-[0.95rem] text-slate-900 outline-none placeholder:text-slate-400 sm:px-1"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-gradient-to-r from-blue-700 to-blue-600 px-7 py-3 text-sm font-bold text-white shadow-[0_12px_24px_-10px_rgba(37,99,235,0.7)] transition duration-300 hover:-translate-y-px hover:shadow-[0_16px_30px_-12px_rgba(37,99,235,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Search
              </button>
            </form>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
                Popular
              </span>
              <Link
                href="/blog?q=AI+productivity+tools"
                className="rounded-full bg-white px-3.5 py-1.5 font-semibold text-slate-600 ring-1 ring-slate-200 transition duration-300 hover:-translate-y-0.5 hover:text-blue-700 hover:ring-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                AI productivity tools
              </Link>
              <Link
                href="/blog?q=ChatGPT+vs+Claude+vs+Gemini"
                className="rounded-full bg-white px-3.5 py-1.5 font-semibold text-slate-600 ring-1 ring-slate-200 transition duration-300 hover:-translate-y-0.5 hover:text-blue-700 hover:ring-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                ChatGPT vs Claude vs Gemini
              </Link>
              <Link
                href="/blog?q=online+safety"
                className="rounded-full bg-white px-3.5 py-1.5 font-semibold text-slate-600 ring-1 ring-slate-200 transition duration-300 hover:-translate-y-0.5 hover:text-blue-700 hover:ring-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                online safety
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Spotlight — the newest article, asymmetric feature */}
      {spotlight && (
        <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20" aria-label="Spotlight">
          <Spotlight article={spotlight} />
        </section>
      )}

      {/* What should AI do for you today? — intent picker */}
      <section className="mx-auto max-w-6xl px-4 pb-4" aria-label="What should AI do for you today?">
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
          <div className="relative mt-7 flex flex-wrap gap-2.5">
            {TASKS.map((t, i) => (
              <Link
                key={t.label}
                href={`/blog?q=${encodeURIComponent(t.query)}`}
                className="group/chip inline-flex items-center gap-2.5 rounded-full bg-white py-2.5 pl-3 pr-4 text-sm font-bold text-slate-800 shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-0.5 hover:text-blue-700 hover:shadow-[0_14px_28px_-14px_rgba(37,99,235,0.55)] hover:ring-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <span
                  aria-hidden="true"
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 font-mono text-[10px] font-bold text-blue-700 ring-1 ring-blue-100 transition duration-300 group-hover/chip:bg-blue-600 group-hover/chip:text-white"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                {t.label}
                <span
                  aria-hidden="true"
                  className="-ml-1 text-blue-600 opacity-0 transition duration-300 group-hover/chip:translate-x-0.5 group-hover/chip:opacity-100"
                >
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* The Shortlist — ranked picks with verdicts, on a soft-grey band */}
      {shortlist.length > 0 && (
        <section className="mt-14 bg-[#f1f5f9]/70" aria-label="The Shortlist">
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
            {versus.map((a) => (
              <VersusCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
      )}

      {/* Fresh off the press — chronological list, soft band */}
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

      {/* Worth your time — the longer reads */}
      {worthYourTime.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20" aria-label="Worth your time">
          <SectionHeader
            index="04"
            eyebrow="Worth your time"
            title="The longer reads"
            subhead="The deeper guides readers keep coming back to."
          />
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {worthYourTime.map((a, i) => (
              <li
                key={a.slug}
                className="group relative overflow-hidden rounded-[1.5rem] bg-white p-6 shadow-[0_1px_2px_rgba(17,24,39,0.04),0_14px_32px_-20px_rgba(17,24,39,0.35)] ring-1 ring-slate-200/90 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_44px_-20px_rgba(37,99,235,0.35)] hover:ring-blue-200"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400"
                />
                <span
                  aria-hidden="true"
                  className="font-display bg-gradient-to-b from-blue-500 to-violet-400 bg-clip-text text-5xl font-black leading-none text-transparent opacity-40 transition duration-300 group-hover:opacity-90"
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
                <p className="mt-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                  {a.category} · {a.readingTime} min read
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
              <TaskTile key={t.label} task={t} index={i} articles={articles} />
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
            subhead="Three hands-on experiments you run yourself — no sign-up, no tracking, nothing you type ever leaves your browser."
            href="/tools"
            linkLabel="Enter the Lab"
            dark
          />
          <ol className="mt-10 grid gap-5 sm:grid-cols-3 lg:gap-6">
            <LabExperiment
              numeral="01"
              href="/tools/ai-cost-calculator"
              title="AI Subscription Cost Calculator"
              question="What do my AI subscriptions really add up to?"
              blurb="Add up ChatGPT Plus, Claude Pro, Google AI Pro and more — monthly and yearly, with the maths shown."
            />
            <LabExperiment
              numeral="02"
              href="/tools/password-strength"
              title="Password Strength Checker"
              question="Would my password survive a real attack?"
              blurb="An honest score with a checklist of what to fix — checked only in your browser, never sent anywhere."
            />
            <LabExperiment
              numeral="03"
              href="/tools/reading-time"
              title="Reading Time Calculator"
              question="How long will this actually take to read?"
              blurb="Paste any text and get its word count and reading time at 200 words per minute."
            />
          </ol>
        </div>
      </section>

      {/* Newsletter — refined gradient card, honest coming-soon state */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#111827] via-[#16233f] to-[#1e1b4b] px-6 py-12 shadow-[0_32px_64px_-32px_rgba(17,24,39,0.7)] ring-1 ring-white/10 sm:px-12 sm:py-14">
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
          <div className="relative">
            <Kicker dark>Newsletter</Kicker>
            <h2 className="font-display mt-3.5 max-w-2xl text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-[2.75rem]">
              Get one useful tech guide a week
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-300">
              Join readers who want practical AI and tech advice without the hype.
              No spam, unsubscribe anytime.
            </p>
            <div className="mt-7 max-w-xl [&_input]:border-slate-300 [&_input]:bg-white [&_p]:text-slate-300">
              <NewsletterForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
