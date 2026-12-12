"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { DateLine } from "@/components/DateLine";

/* NOTE: this is a client component (mobile menu state), so it must not
 * import "@/lib/articles" — that module uses Node's `fs` and is
 * server-only. These values mirror the ones in lib/articles.ts. */
const SITE_NAME = "Tech & AI Tools Hub";
const SITE_TAGLINE =
  "Practical guides, honest reviews and simple explanations of the AI tools and technology shaping everyday work.";
const CATEGORIES = [
  "AI Tools",
  "Tech Guides",
  "Software & Apps",
  "How-To",
  "Reviews",
  "Tech News",
] as const;

/* Honest, checkable publication stats. The article count is computed on
 * the server (app/layout.tsx) and passed in as a prop, so it stays correct
 * as new articles are published daily. */
function statsFor(articleCount: number): readonly string[] {
  return [`${articleCount} in-depth articles`, "6 topics", "3 free Lab tools"];
}

type NavItem = {
  href: string;
  label: string;
  /** Category slug used to match /blog?category=... for the active state. */
  category?: string;
};

/** Main nav: the five publication sections. */
const NAV_MAIN: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/tools", label: "Lab" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** Topic links shown in the mobile menu and the footer. */
const NAV_TOPICS: NavItem[] = CATEGORIES.map((cat) => ({
  href: `/blog?category=${encodeURIComponent(cat)}`,
  label: cat,
  category: cat,
}));

const FOOTER_EXPLORE = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "All articles" },
  { href: "/tools", label: "The Lab" },
  { href: "/author", label: "Author" },
];

const FOOTER_LAB = [
  { href: "/tools/ai-cost-calculator", label: "AI Cost Calculator" },
  { href: "/tools/password-strength", label: "Password Strength" },
  { href: "/tools/reading-time", label: "Reading Time" },
  { href: "/tools", label: "All experiments" },
];

const FOOTER_ABOUT = [
  { href: "/about", label: "About" },
  { href: "/editorial-policy", label: "Editorial Policy" },
  { href: "/author", label: "Author" },
];

const FOOTER_LEGAL = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/contact", label: "Contact" },
];

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#fafbfd]";
const FOCUS_RING_DARK =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827]";

function isNavActive(item: NavItem, pathname: string, category: string | null): boolean {
  if (item.category) return pathname === "/blog" && category === item.category;
  if (item.href === "/") return pathname === "/";
  if (item.href === "/blog") return pathname === "/blog";
  if (item.href === "/tools") return pathname === "/tools" || pathname.startsWith("/tools/");
  return pathname === item.href;
}

/**
 * Desktop nav link: mono small-caps label with a signal-gradient
 * underline that sweeps in on hover and stays for the active section.
 * The Lab gets a tasteful accent pill instead.
 */
function NavLink({ item, active }: { item: NavItem; active: boolean }) {
  if (item.href === "/tools") {
    return (
      <Link
        href={item.href}
        aria-current={active ? "page" : undefined}
        className={`group relative ml-1 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] transition-all duration-300 ${FOCUS_RING} ${
          active
            ? "bg-gradient-to-r from-[#111827] via-[#2563eb] to-[#7c3aed] text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,0.7)]"
            : "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200 hover:bg-blue-100 hover:ring-blue-300"
        }`}
      >
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 rounded-full transition ${active ? "bg-white" : "bg-blue-600 group-hover:scale-125"}`}
        />
        {item.label}
      </Link>
    );
  }
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={`group relative px-3 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] transition-colors duration-300 ${FOCUS_RING} ${
        active ? "text-blue-700" : "text-slate-600 hover:text-[#111827]"
      }`}
    >
      {item.label}
      <span
        aria-hidden="true"
        className={`absolute inset-x-3 -bottom-px h-[2.5px] origin-left rounded-full bg-gradient-to-r from-[#111827] via-[#2563eb] to-[#7c3aed] transition-transform duration-300 ease-out ${
          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
        }`}
      />
    </Link>
  );
}

/** Mobile nav row: big tap target, numbered like the homepage Shortlist. */
function MobileNavLink({
  item,
  active,
  index,
  onNavigate,
}: {
  item: NavItem;
  active: boolean;
  index: number;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
      className={`group flex items-baseline gap-3 rounded-xl px-3 py-3 transition-colors ${FOCUS_RING} ${
        active ? "bg-blue-50" : "hover:bg-[#f1f5f9]"
      }`}
    >
      <span className="font-mono text-[11px] font-bold tracking-widest text-blue-600">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span
        className={`font-display text-xl font-bold leading-none ${
          active ? "text-blue-700" : "text-[#111827]"
        }`}
      >
        {item.label}
      </span>
      {item.href === "/tools" && (
        <span className="rounded-full bg-blue-600 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-white">
          3 free tools
        </span>
      )}
      <span
        aria-hidden="true"
        className="ml-auto text-slate-300 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-blue-600"
      >
        →
      </span>
    </Link>
  );
}

/** Nav links with an active-section highlight (reads the current route). */
function NavLinks({
  items,
  onNavigate,
  variant = "desktop",
}: {
  items: NavItem[];
  onNavigate?: () => void;
  variant?: "desktop" | "mobile" | "chips";
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const category = searchParams.get("category");
  if (variant === "mobile") {
    return (
      <>
        {items.map((item, i) => (
          <MobileNavLink
            key={item.href + item.label}
            item={item}
            index={i}
            active={isNavActive(item, pathname, category)}
            onNavigate={onNavigate}
          />
        ))}
      </>
    );
  }
  if (variant === "chips") {
    return (
      <>
        {items.map((item) => {
          const active = isNavActive(item, pathname, category);
          return (
            <Link
              key={item.href + item.label}
              href={item.href}
              aria-current={active ? "page" : undefined}
              onClick={onNavigate}
              className={`rounded-full px-3.5 py-2 text-[13px] font-semibold ring-1 ring-inset transition ${FOCUS_RING} ${
                active
                  ? "bg-[#111827] text-white ring-[#111827]"
                  : "bg-white text-slate-700 ring-[#e5e7eb] hover:text-blue-700 hover:ring-blue-300"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </>
    );
  }
  return (
    <>
      {items.map((item) => (
        <NavLink
          key={item.href + item.label}
          item={item}
          active={isNavActive(item, pathname, category)}
        />
      ))}
    </>
  );
}

/** Plain links shown while the active-state nav is loading (no JS yet). */
function NavLinksFallback({ items }: { items: NavItem[] }) {
  return (
    <>
      {items.map((item) => (
        <Link
          key={item.href + item.label}
          href={item.href}
          className="px-3 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-slate-600"
        >
          {item.label}
        </Link>
      ))}
    </>
  );
}

export function Header({ articleCount }: { articleCount: number }) {
  const STATS = statsFor(articleCount);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* "/" opens article search, like a publication's keyboard shortcut. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      e.preventDefault();
      router.push("/blog");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  return (
    <header
      id="top"
      className={`sticky top-0 z-40 bg-[#fafbfd]/90 backdrop-blur-xl transition-shadow duration-500 ${
        scrolled
          ? "shadow-[0_18px_40px_-24px_rgba(17,24,39,0.45)]"
          : "shadow-none"
      }`}
    >
      {/* Utility strip — dateline + honest publication stats.
          Collapses away once the reader starts scrolling. */}
      <div
        aria-hidden={scrolled}
        className={`overflow-hidden bg-[#111827] text-white transition-all duration-500 ease-in-out ${
          scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-300">
          <p className="flex items-center gap-2">
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-blue-500" />
            <DateLine />
          </p>
          <p className="hidden items-center gap-2 sm:flex">
            {STATS.map((stat, i) => (
              <span key={stat} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true" className="text-blue-500">·</span>}
                {stat}
              </span>
            ))}
          </p>
          <p className="sm:hidden">{STATS[0]}</p>
        </div>
      </div>

      {/* Masthead — logo lockup, tagline, search shortcut.
          Padding condenses gracefully on scroll. */}
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 transition-all duration-500 ease-in-out ${
          scrolled ? "py-2" : "py-4 sm:py-5"
        }`}
      >
        <a
          href="/"
          className={`group flex min-w-0 items-center gap-3.5 rounded-xl ${FOCUS_RING}`}
          aria-label="Tech & AI Tools Hub — home"
        >
          <img
            src="/logo.svg"
            alt="Tech & AI Tools Hub"
            width="400"
            height="96"
            className={`w-auto transition-all duration-500 ease-in-out ${
              scrolled ? "h-9 sm:h-10" : "h-12 sm:h-14"
            }`}
          />
          <span
            className={`hidden border-l border-[#e5e7eb] pl-3.5 transition-opacity duration-500 md:block ${
              scrolled ? "opacity-0 lg:opacity-100" : "opacity-100"
            }`}
          >
            <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-blue-600">
              Practical AI &amp; tech guides
            </span>
            <span className="mt-1 block text-xs font-medium text-slate-500">
              New articles, every day
            </span>
          </span>
        </a>

        <div className="flex items-center gap-2.5">
          <Link
            href="/blog"
            aria-label="Search articles (press / )"
            className={`hidden items-center gap-2.5 rounded-full border border-[#e5e7eb] bg-white py-2 pl-4 pr-2 text-sm font-semibold text-slate-600 shadow-[0_1px_3px_rgba(17,24,39,0.06)] transition-all duration-300 hover:-translate-y-px hover:border-blue-300 hover:text-blue-700 hover:shadow-[0_10px_24px_-12px_rgba(37,99,235,0.55)] md:flex ${FOCUS_RING}`}
          >
            <svg width="15" height="15" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.8" />
              <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            Search articles
            <kbd
              aria-hidden="true"
              className="rounded-md border border-[#e5e7eb] bg-[#f8fafc] px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-400"
            >
              /
            </kbd>
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="main-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`rounded-full border border-slate-200 bg-white p-2.5 text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-700 lg:hidden ${FOCUS_RING}`}
          >
            <span className="sr-only">Menu</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              {open ? (
                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Desktop nav — sections left, topics right, hairlines top and bottom */}
      <nav aria-label="Main navigation" className="hidden border-y border-[#e8ebef] lg:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4">
          <div className="flex items-center">
            <Suspense fallback={<NavLinksFallback items={NAV_MAIN} />}>
              <NavLinks items={NAV_MAIN} />
            </Suspense>
          </div>
          <div className="hidden items-center gap-1 xl:flex" aria-label="Topics">
            <Suspense fallback={null}>
              <NavLinks items={NAV_TOPICS.slice(0, 3)} variant="chips" />
            </Suspense>
          </div>
        </div>
      </nav>

      {/* Signal rule — the brand gradient that signs off the masthead */}
      <div
        aria-hidden="true"
        className="h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-[#7c3aed]"
      />

      {/* Mobile nav — elegant full-width panel, sections then topic chips */}
      <div
        className={`grid overflow-hidden transition-[grid-template-rows,opacity,visibility] duration-500 ease-in-out lg:hidden ${
          open ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
        }`}
      >
        <nav
          id="main-nav"
          aria-label="Mobile navigation"
          aria-hidden={!open}
          className="min-h-0 bg-white/95 shadow-[0_24px_40px_-24px_rgba(17,24,39,0.35)] backdrop-blur-xl"
        >
          <div className="mx-auto max-w-6xl px-4 py-5">
            <p className="flex items-center gap-2 px-3 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">
              <span aria-hidden="true" className="h-1.5 w-1.5 bg-blue-600" />
              Sections
            </p>
            <div className="mt-2 divide-y divide-[#f1f5f9]">
              <Suspense fallback={null}>
                <NavLinks items={NAV_MAIN} onNavigate={() => setOpen(false)} variant="mobile" />
              </Suspense>
            </div>
            <p className="mt-5 flex items-center gap-2 px-3 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">
              <span aria-hidden="true" className="h-1.5 w-1.5 bg-[#7c3aed]" />
              Topics
            </p>
            <div className="mt-3 flex flex-wrap gap-2 px-1 pb-2">
              <Suspense fallback={null}>
                <NavLinks items={NAV_TOPICS} onNavigate={() => setOpen(false)} variant="chips" />
              </Suspense>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <p className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-white">
        <span aria-hidden="true" className="h-1.5 w-1.5 bg-blue-500" />
        {children}
      </p>
      <span
        aria-hidden="true"
        className="mt-3 block h-px w-full bg-gradient-to-r from-blue-600/70 via-white/15 to-transparent"
      />
    </div>
  );
}

function FooterLinkList({ items }: { items: { href: string; label: string }[] }) {
  return (
    <ul className="mt-4 space-y-1 text-sm">
      {items.map((item) => (
        <li key={item.href + item.label}>
          <Link
            href={item.href}
            className={`group inline-flex items-center gap-1.5 rounded-md py-1 text-slate-400 transition-all duration-300 hover:translate-x-0.5 hover:text-white ${FOCUS_RING_DARK}`}
          >
            {item.label}
            <span
              aria-hidden="true"
              className="text-blue-400 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
            >
              →
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Footer({ articleCount }: { articleCount: number }) {
  const STATS = statsFor(articleCount);
  return (
    <footer
      className="relative mt-20 overflow-hidden bg-[#111827] text-slate-300"
      style={{
        backgroundImage:
          "radial-gradient(720px 320px at 12% -10%, rgba(37,99,235,0.22), transparent 60%), radial-gradient(640px 300px at 88% -10%, rgba(124,58,237,0.18), transparent 60%)",
      }}
    >
      {/* Signal stripe signing the top edge */}
      <div
        aria-hidden="true"
        className="h-1 bg-gradient-to-r from-[#111827] via-[#2563eb] to-[#7c3aed]"
      />
      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:py-16">
        {/* Masthead band */}
        <div className="flex flex-wrap items-end justify-between gap-7 border-b border-white/10 pb-10">
          <div className="flex items-start gap-4">
            <img
              src="/logo-mark.svg"
              alt=""
              width="120"
              height="120"
              className="mt-1 hidden h-14 w-14 shrink-0 sm:block"
            />
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-blue-400">
                Independent · No hype · Real sources
              </p>
              <p className="mt-2 font-display text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl">
                Tech &amp; AI
                <br className="hidden sm:block" /> Tools Hub
              </p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
                {SITE_TAGLINE}
              </p>
            </div>
          </div>
          <div className="flex flex-col items-start gap-4 sm:items-end">
            <div className="flex flex-wrap gap-2">
              {STATS.map((stat) => (
                <span
                  key={stat}
                  className="rounded-full bg-white/5 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-slate-300 ring-1 ring-inset ring-white/10"
                >
                  {stat}
                </span>
              ))}
            </div>
            <Link
              href="/blog"
              className={`rounded-full bg-gradient-to-r from-blue-600 to-[#7c3aed] px-6 py-3 text-sm font-bold text-white shadow-[0_14px_30px_-12px_rgba(37,99,235,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-12px_rgba(124,58,237,0.8)] ${FOCUS_RING_DARK}`}
            >
              Browse all articles →
            </Link>
          </div>
        </div>

        <div className="mt-12 grid gap-11 sm:grid-cols-2 lg:grid-cols-12">
          {/* About this site + honest newsletter note */}
          <div className="lg:col-span-4">
            <FooterHeading>About this site</FooterHeading>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Tech &amp; AI Tools Hub is an independent publication covering
              practical AI tools, tech guides and honest software reviews —
              written in plain language, with real sources and no hype.
            </p>
            <div className="mt-6 max-w-sm rounded-2xl bg-white/[0.04] p-5 ring-1 ring-inset ring-white/10">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-blue-400">
                The Weekly Signal — coming soon
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                We are working on a short weekly roundup of our newest
                guides. It is not available yet, so we are not collecting
                email addresses for it.
              </p>
            </div>
          </div>

          <nav aria-label="Footer explore" className="lg:col-span-2">
            <FooterHeading>Explore</FooterHeading>
            <FooterLinkList items={FOOTER_EXPLORE} />
          </nav>

          <nav aria-label="Footer topics" className="lg:col-span-2">
            <FooterHeading>Topics</FooterHeading>
            <FooterLinkList
              items={NAV_TOPICS.map((t) => ({ href: t.href, label: t.label }))}
            />
          </nav>

          <nav aria-label="Footer the lab" className="lg:col-span-2">
            <FooterHeading>The Lab</FooterHeading>
            <FooterLinkList items={FOOTER_LAB} />
          </nav>

          <div className="lg:col-span-2">
            <nav aria-label="Footer about">
              <FooterHeading>About</FooterHeading>
              <FooterLinkList items={FOOTER_ABOUT} />
            </nav>
            <nav aria-label="Footer legal" className="mt-8">
              <FooterHeading>Legal</FooterHeading>
              <FooterLinkList items={FOOTER_LEGAL} />
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            Practical AI &amp; tech guides · Updated daily
          </p>
          <a
            href="#top"
            className={`inline-flex items-center gap-1.5 rounded-full bg-white/5 px-4 py-2 font-semibold text-slate-300 ring-1 ring-inset ring-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10 hover:text-white ${FOCUS_RING_DARK}`}
          >
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
