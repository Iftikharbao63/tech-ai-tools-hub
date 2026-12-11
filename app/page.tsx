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
 * Worth your time (longer reads), Pick by task (job-to-be-done tiles).
 */

/** Section header: thick rule, eyebrow, serif display title, subhead, optional "view all" link. */
function SectionHeader({
  eyebrow,
  title,
  subhead,
  href,
  linkLabel,
}: {
  eyebrow: string;
  title: string;
  subhead?: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div>
      <div className="border-t-[3px] border-[#111827] pt-6" aria-hidden="true" />
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-600">
            <span aria-hidden="true" className="h-px w-5 bg-blue-600" />
            {eyebrow}
          </p>
          <h2 className="font-display mt-2 text-3xl font-black leading-tight tracking-tight text-[#111827] sm:text-4xl">
            {title}
          </h2>
          {subhead && <p className="mt-2 max-w-xl text-base leading-relaxed text-slate-500">{subhead}</p>}
        </div>
        {href && linkLabel && (
          <Link href={href} className="group/link inline-flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-800 hover:underline hover:underline-offset-4">
            {linkLabel}
            <span aria-hidden="true" className="transition-transform group-hover/link:translate-x-0.5">→</span>
          </Link>
        )}
      </div>
    </div>
  );
}

/** Byline row shared by the spotlight and shortlist entries. */
function Byline({ article }: { article: Article }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-slate-500">
      <Link
        href={`/blog?category=${encodeURIComponent(article.category)}`}
        className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700 hover:bg-blue-100"
      >
        {article.category}
      </Link>
      <span>
        By{" "}
        <Link href="/author" className="font-semibold text-slate-700 hover:text-blue-700">
          {article.author}
        </Link>
      </span>
      <span aria-hidden="true" className="text-slate-300">·</span>
      <time dateTime={article.date}>{formatDate(article.date)}</time>
      <span aria-hidden="true" className="text-slate-300">·</span>
      <span>{article.readingTime} min read</span>
    </p>
  );
}

/** Spotlight — the newest article as an asymmetric feature: big serif
 * headline and words on the left, large 16:9 image on the right. */
function Spotlight({ article }: { article: Article }) {
  const image = resolveFeaturedImage(article);
  return (
    <article className="group grid items-center gap-8 lg:grid-cols-2">
      <div>
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-600">
          <span aria-hidden="true" className="h-px w-5 bg-blue-600" />
          Spotlight · New today
        </p>
        <h2 className="font-display mt-4 text-4xl font-black leading-[1.05] tracking-tight text-[#111827] sm:text-5xl">
          <Link href={`/blog/${article.slug}`} className="transition group-hover:text-blue-800">
            {article.title}
          </Link>
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">{article.excerpt}</p>
        <div className="mt-5">
          <Byline article={article} />
        </div>
        <Link
          href={`/blog/${article.slug}`}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 hover:shadow"
        >
          Read the guide
          <span aria-hidden="true">→</span>
        </Link>
      </div>
      {image && (
        <Link
          href={`/blog/${article.slug}`}
          aria-label={article.title}
          className="block overflow-hidden rounded-3xl shadow-[0_2px_4px_rgba(17,24,39,0.06),0_20px_44px_-18px_rgba(17,24,39,0.28)]"
        >
          <img
            src={image}
            alt={article.title}
            width={1200}
            height={675}
            loading="eager"
            decoding="async"
            className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-[1.02]"
          />
        </Link>
      )}
    </article>
  );
}

/** The Shortlist — ranked editor's picks as numbered rows with a
 * one-line verdict each, not a card grid. */
function Shortlist({ articles }: { articles: Article[] }) {
  return (
    <ol className="mt-8 space-y-0 border-t border-[#e5e7eb]">
      {articles.map((a, i) => (
        <li key={a.slug} className="group flex gap-5 border-b border-slate-100 py-6 sm:gap-8">
          <span className="font-display text-4xl font-black leading-none text-blue-200 transition group-hover:text-blue-400 sm:text-5xl" aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600">{a.category}</p>
            <h3 className="font-display mt-1 text-2xl font-black leading-tight tracking-tight text-[#111827] sm:text-[1.75rem]">
              <Link href={`/blog/${a.slug}`} className="transition group-hover:text-blue-700">
                {a.title}
              </Link>
            </h3>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-600">{a.excerpt}</p>
            <p className="mt-3 text-xs font-medium text-slate-500">
              {formatDate(a.date)} · {a.readingTime} min read
            </p>
          </div>
        </li>
      ))}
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
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#e5e7eb] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl">
      <div className="flex items-center justify-center gap-3 bg-[#111827] px-6 py-6">
        {names.map((n, i) => (
          <span key={n + i} className="flex items-center gap-3">
            {i > 0 && (
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-xs font-black tracking-wide text-white" aria-hidden="true">
                VS
              </span>
            )}
            <span className="text-center text-sm font-extrabold leading-tight text-white sm:text-base">{n}</span>
          </span>
        ))}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-bold uppercase tracking-wider text-blue-600">{article.category}</p>
        <h3 className="font-display mt-2 text-xl font-black leading-snug tracking-tight text-[#111827]">
          <Link href={`/blog/${article.slug}`} className="transition group-hover:text-blue-700">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">{article.excerpt}</p>
        <p className="mt-4 text-xs font-medium text-slate-500">
          {formatDate(article.date)} · {article.readingTime} min read
        </p>
        <Link
          href={`/blog/${article.slug}`}
          className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-800 hover:underline hover:underline-offset-4"
        >
          Read the comparison
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

/** Fresh off the press — the newest guides as a compact chronological list. */
function FreshList({ articles }: { articles: Article[] }) {
  return (
    <ul className="mt-8 border-t border-[#e5e7eb]">
      {articles.map((a) => (
        <li key={a.slug} className="group border-b border-slate-100 py-5">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <time dateTime={a.date} className="w-28 shrink-0 text-xs font-bold uppercase tracking-wider text-slate-400">
              {formatDate(a.date)}
            </time>
            <h3 className="font-display min-w-0 flex-1 text-xl font-black leading-snug tracking-tight text-[#111827]">
              <Link href={`/blog/${a.slug}`} className="transition group-hover:text-blue-700">
                {a.title}
              </Link>
            </h3>
            <span className="shrink-0 text-xs font-bold text-blue-600">{a.category}</span>
            <span className="shrink-0 text-xs font-medium text-slate-500">{a.readingTime} min read</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Pick by task — start from the job, not the tool. Each tile matches
 * articles by keyword and links to the matching search. */
const TASKS: { label: string; blurb: string; query: string; keywords: string[] }[] = [
  { label: "Write better", blurb: "Emails, essays and resumes.", query: "write", keywords: ["write", "writing", "email", "resume"] },
  { label: "Create images & video", blurb: "Photos, video and AI art.", query: "image", keywords: ["photo", "video", "image"] },
  { label: "Learn something new", blurb: "Beginner guides, plainly told.", query: "learn", keywords: ["learn", "beginner", "guide"] },
  { label: "Stay safe online", blurb: "Passwords, privacy and VPNs.", query: "safe", keywords: ["safe", "password", "vpn", "privacy"] },
  { label: "Work faster", blurb: "Productivity and quick fixes.", query: "productivity", keywords: ["productivity", "faster", "speed"] },
  { label: "Save money", blurb: "Free tools and budget picks.", query: "free", keywords: ["free", "budget"] },
];

function TaskTile({ task, articles }: { task: (typeof TASKS)[number]; articles: Article[] }) {
  const haystack = (a: Article) => `${a.title} ${a.excerpt}`.toLowerCase();
  const matches = articles.filter((a) => task.keywords.some((k) => haystack(a).includes(k))).slice(0, 2);
  return (
    <section
      className="flex flex-col rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-[0_1px_2px_rgba(17,24,39,0.04),0_4px_16px_-8px_rgba(17,24,39,0.08)] transition duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_2px_4px_rgba(17,24,39,0.05),0_12px_28px_-14px_rgba(17,24,39,0.18)]"
      aria-label={task.label}
    >
      <h3 className="font-display text-xl font-black tracking-tight text-[#111827]">{task.label}</h3>
      <p className="mt-1 text-sm text-slate-500">{task.blurb}</p>
      <ul className="mt-4 flex-1 space-y-3 border-t border-slate-100 pt-4">
        {matches.map((a) => (
          <li key={a.slug} className="flex items-baseline gap-2">
            <span className="h-1.5 w-1.5 shrink-0 translate-y-[-2px] rounded-full bg-blue-600" aria-hidden="true" />
            <Link href={`/blog/${a.slug}`} className="text-sm font-semibold leading-snug text-slate-800 hover:text-blue-700">
              {a.title}
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href={`/blog?q=${encodeURIComponent(task.query)}`}
        className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-800 hover:underline hover:underline-offset-4"
      >
        See all for “{task.label}”
        <span aria-hidden="true">→</span>
      </Link>
    </section>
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
      <section className="border-b border-[#e5e7eb] bg-[#fafbfd]">
        <div className="mx-auto max-w-6xl px-4">
          {/* Dateline */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e5e7eb] py-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
            <DateLine />
            <span>
              {articles.length} in-depth articles <span aria-hidden="true" className="mx-1 text-slate-300">·</span> {CATEGORIES.length} topics
            </span>
          </div>
          <div className="animate-fade-up py-12 sm:py-16">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-600">
              <span aria-hidden="true" className="h-px w-5 bg-blue-600" />
              Tech &amp; AI Tools Hub
            </p>
            <h1 className="font-display mt-4 max-w-4xl text-5xl font-black leading-[1.02] tracking-tight text-[#111827] sm:text-6xl lg:text-7xl">
              AI tools and tech, explained simply.
            </h1>
            <p className="mt-5 max-w-2xl text-xl leading-relaxed text-slate-600">
              {SITE_TAGLINE}
            </p>
            <form action="/blog" method="get" className="mt-8 flex max-w-xl flex-col gap-2 sm:flex-row">
              <label htmlFor="home-search" className="sr-only">
                Search articles
              </label>
              <input
                id="home-search"
                name="q"
                type="search"
                placeholder="Search guides, tools and reviews…"
                className="flex-1 rounded-xl border border-[#e5e7eb] bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
              <button
                type="submit"
                className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 hover:shadow"
              >
                Search
              </button>
            </form>
            <p className="mt-4 text-sm text-slate-500">
              Popular:{" "}
              <Link href="/blog?q=AI+productivity+tools" className="font-semibold text-slate-600 underline decoration-slate-300 hover:text-blue-600">
                AI productivity tools
              </Link>
              {" · "}
              <Link href="/blog?q=ChatGPT+vs+Claude+vs+Gemini" className="font-semibold text-slate-600 underline decoration-slate-300 hover:text-blue-600">
                ChatGPT vs Claude vs Gemini
              </Link>
              {" · "}
              <Link href="/blog?q=online+safety" className="font-semibold text-slate-600 underline decoration-slate-300 hover:text-blue-600">
                online safety
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Spotlight — the newest article, asymmetric feature */}
      {spotlight && (
        <section className="mx-auto max-w-6xl px-4 pt-12 sm:pt-14" aria-label="Spotlight">
          <Spotlight article={spotlight} />
        </section>
      )}

      {/* What should AI do for you today? — intent picker */}
      <section className="mx-auto max-w-6xl px-4 pt-12" aria-label="What should AI do for you today?">
        <div className="rounded-3xl border border-blue-100 bg-blue-50/60 px-6 py-7 sm:px-8">
          <h2 className="font-display text-2xl font-black tracking-tight text-[#111827] sm:text-3xl">
            What should AI do for you today?
          </h2>
          <p className="mt-2 max-w-xl text-base leading-relaxed text-slate-600">
            Start with the job, not the tool — pick a task and we will point you at the right guide.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {TASKS.map((t) => (
              <Link
                key={t.label}
                href={`/blog?q=${encodeURIComponent(t.query)}`}
                className="rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-bold text-blue-700 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-400 hover:shadow"
              >
                {t.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* The Shortlist — ranked picks with verdicts */}
      {shortlist.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-14" aria-label="The Shortlist">
          <SectionHeader
            eyebrow="The Shortlist"
            title="Three picks worth your time"
            subhead="The guides we would send a friend this week — ranked, with the verdict up front."
            href="/blog"
            linkLabel="View all articles"
          />
          <Shortlist articles={shortlist} />
        </section>
      )}

      {/* Versus — head-to-head comparisons */}
      {versus.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-8" aria-label="Versus">
          <SectionHeader
            eyebrow="Versus"
            title="Head to head"
            subhead="Comparisons, settled plainly — no hype, just the differences that matter."
            href="/blog?category=Reviews"
            linkLabel="All comparisons"
          />
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {versus.map((a) => (
              <VersusCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
      )}

      {/* Fresh off the press — chronological list */}
      <section className="mx-auto max-w-6xl px-4 py-14" aria-label="Fresh off the press">
        <SectionHeader
          eyebrow="Fresh off the press"
          title="The newest guides"
          subhead="The newest guides, in order — newest first."
          href="/blog"
          linkLabel="View all articles"
        />
        <FreshList articles={fresh} />
      </section>

      {/* Worth your time — the longer reads */}
      {worthYourTime.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-8" aria-label="Worth your time">
          <SectionHeader
            eyebrow="Worth your time"
            title="The longer reads"
            subhead="The deeper guides readers keep coming back to."
          />
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {worthYourTime.map((a, i) => (
              <li key={a.slug} className="group border-t-2 border-blue-600 pt-4">
                <span className="text-3xl font-black leading-none tabular-nums text-blue-200" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display mt-3 text-lg font-black leading-snug tracking-tight text-[#111827]">
                  <Link href={`/blog/${a.slug}`} className="transition group-hover:text-blue-700">
                    {a.title}
                  </Link>
                </h3>
                <p className="mt-2 text-xs font-medium text-slate-500">
                  {a.category} · {a.readingTime} min read
                </p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Pick by task — job-to-be-done tiles */}
      <section className="mx-auto max-w-6xl px-4 py-14" aria-label="Pick by task">
        <SectionHeader
          eyebrow="Pick by task"
          title="Start with the job"
          subhead="Six jobs, six starting points — every tile leads to the guides that do that job best."
          href="/blog"
          linkLabel="View all articles"
        />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TASKS.map((t) => (
            <TaskTile key={t.label} task={t} articles={articles} />
          ))}
        </div>
      </section>

      {/* The Lab — hands-on experiments, run in your browser */}
      <section className="mx-auto max-w-6xl px-4 py-14" aria-label="The Lab">
        <SectionHeader
          eyebrow="The Lab"
          title="Step into the Lab"
          subhead="Three hands-on experiments you run yourself — no sign-up, no tracking, nothing you type ever leaves your browser."
          href="/tools"
          linkLabel="Enter the Lab"
        />
        <ol className="mt-8 grid gap-6 sm:grid-cols-3">
          <li className="group border-t-2 border-blue-600 pt-4">
            <span className="text-3xl font-black leading-none tabular-nums text-blue-200" aria-hidden="true">01</span>
            <h3 className="font-display mt-3 text-lg font-black leading-snug tracking-tight text-[#111827]">
              <Link href="/tools/ai-cost-calculator" className="transition group-hover:text-blue-700">
                AI Subscription Cost Calculator
              </Link>
            </h3>
            <p className="mt-2 text-sm italic leading-relaxed text-slate-500">
              What do my AI subscriptions really add up to?
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Add up ChatGPT Plus, Claude Pro, Google AI Pro and more — monthly and yearly, with the maths shown.
            </p>
          </li>
          <li className="group border-t-2 border-blue-600 pt-4">
            <span className="text-3xl font-black leading-none tabular-nums text-blue-200" aria-hidden="true">02</span>
            <h3 className="font-display mt-3 text-lg font-black leading-snug tracking-tight text-[#111827]">
              <Link href="/tools/password-strength" className="transition group-hover:text-blue-700">
                Password Strength Checker
              </Link>
            </h3>
            <p className="mt-2 text-sm italic leading-relaxed text-slate-500">
              Would my password survive a real attack?
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              An honest score with a checklist of what to fix — checked only in your browser, never sent anywhere.
            </p>
          </li>
          <li className="group border-t-2 border-blue-600 pt-4">
            <span className="text-3xl font-black leading-none tabular-nums text-blue-200" aria-hidden="true">03</span>
            <h3 className="font-display mt-3 text-lg font-black leading-snug tracking-tight text-[#111827]">
              <Link href="/tools/reading-time" className="transition group-hover:text-blue-700">
                Reading Time Calculator
              </Link>
            </h3>
            <p className="mt-2 text-sm italic leading-relaxed text-slate-500">
              How long will this actually take to read?
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Paste any text and get its word count and reading time at 200 words per minute.
            </p>
          </li>
        </ol>
      </section>

      {/* Newsletter — deep navy */}
      <section className="mx-auto max-w-6xl px-4 pb-4">
        <div className="rounded-3xl border border-white/10 bg-[#111827] px-6 py-10 shadow-sm sm:px-10">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-400">
            <span aria-hidden="true" className="h-px w-5 bg-blue-500" />
            Newsletter
          </p>
          <h2 className="font-display mt-2 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Get one useful tech guide a week</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
            Join readers who want practical AI and tech advice without the hype.
            No spam, unsubscribe anytime.
          </p>
          <div className="mt-5 max-w-xl [&_input]:bg-white [&_input]:border-slate-300 [&_p]:text-slate-300">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </div>
  );
}
