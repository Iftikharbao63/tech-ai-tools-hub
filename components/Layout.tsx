"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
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
  { href: "/blog", label: "Blog" },
  { href: "/tools", label: "The Lab" },
  { href: "/blog", label: "Categories" },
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

function isNavActive(item: NavItem, pathname: string, category: string | null): boolean {
  if (item.category) return pathname === "/blog" && category === item.category;
  if (item.href === "/") return pathname === "/";
  if (item.href === "/blog") return pathname === "/blog";
  if (item.href === "/tools") return pathname === "/tools" || pathname.startsWith("/tools/");
  return pathname === item.href;
}

function NavLink({
  item,
  active,
  onNavigate,
  block = false,
}: {
  item: NavItem;
  active: boolean;
  onNavigate?: () => void;
  block?: boolean;
}) {
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
      className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
        block ? "block" : ""
      } ${
        active
          ? "bg-blue-50 text-blue-700 shadow-[inset_0_-2px_0_0_#2563eb]"
          : "text-slate-700 hover:bg-[#f1f5f9] hover:text-[#111827]"
      }`}
    >
      {item.label}
    </Link>
  );
}

/** Nav links with an active-section highlight (reads the current route). */
function NavLinks({
  items,
  onNavigate,
  block = false,
}: {
  items: NavItem[];
  onNavigate?: () => void;
  block?: boolean;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const category = searchParams.get("category");
  return (
    <>
      {items.map((item) => (
        <NavLink
          key={item.href + item.label}
          item={item}
          active={isNavActive(item, pathname, category)}
          onNavigate={onNavigate}
          block={block}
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
          className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700"
        >
          {item.label}
        </Link>
      ))}
    </>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      id="top"
      className={`sticky top-0 z-40 border-b bg-[#fafbfd]/95 backdrop-blur transition-shadow duration-300 ${
        scrolled
          ? "border-[#dfe3e8] shadow-[0_6px_24px_-12px_rgba(17,24,39,0.25)]"
          : "border-[#e5e7eb] shadow-[0_1px_2px_rgba(17,24,39,0.04)]"
      }`}
    >
      {/* Masthead — logo lockup, dateline, search shortcut */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <a href="/" className="flex min-w-0 items-center gap-3" aria-label="Tech & AI Tools Hub — home">
          <img src="/logo.svg" alt="Tech & AI Tools Hub" width="400" height="96" className="h-11 w-auto sm:h-12" />
          <span className="hidden border-l border-[#e5e7eb] pl-3 md:block">
            <span className="block text-xs font-bold uppercase tracking-widest text-blue-600">Practical AI &amp; tech guides</span>
            <span className="mt-0.5 block text-xs font-medium text-slate-500">New articles, every day</span>
          </span>
        </a>

        <div className="flex items-center gap-3">
          {/* Dateline — newspaper touch, desktop only */}
          <p className="hidden text-xs font-semibold uppercase tracking-widest text-slate-500 lg:block">
            <DateLine />
          </p>
          <Link
            href="/blog"
            className="hidden items-center gap-2 rounded-full border border-[#e5e7eb] bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm hover:border-blue-300 hover:text-blue-700 hover:shadow md:flex"
          >
            <svg width="15" height="15" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.8" />
              <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            Search articles
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="main-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="rounded-lg border border-slate-200 bg-white p-2 text-slate-700 shadow-sm hover:bg-slate-100 active:bg-slate-100 lg:hidden"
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

      {/* Desktop nav — the five publication sections */}
      <nav aria-label="Main navigation" className="hidden border-t border-[#eef0f3] lg:block">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-0.5 px-4 py-1">
          <Suspense fallback={<NavLinksFallback items={NAV_MAIN} />}>
            <NavLinks items={NAV_MAIN} />
          </Suspense>
        </div>
      </nav>

      {/* Mobile nav — grouped: sections, then topics */}
      {open && (
        <nav id="main-nav" aria-label="Mobile navigation" className="border-t border-slate-100 bg-white shadow-lg lg:hidden">
          <div className="mx-auto max-w-6xl px-4 py-3">
            <p className="px-3 pb-1.5 pt-1 text-[11px] font-bold uppercase tracking-widest text-slate-400">Sections</p>
            <div className="space-y-0.5">
              <Suspense fallback={null}>
                <NavLinks items={NAV_MAIN} onNavigate={() => setOpen(false)} block />
              </Suspense>
            </div>
            <p className="px-3 pb-1.5 pt-4 text-[11px] font-bold uppercase tracking-widest text-slate-400">Topics</p>
            <div className="space-y-0.5 pb-1">
              <Suspense fallback={null}>
                <NavLinks items={NAV_TOPICS} onNavigate={() => setOpen(false)} block />
              </Suspense>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <p className="text-sm font-bold uppercase tracking-wider text-white">{children}</p>
      <span aria-hidden="true" className="mt-2 block h-0.5 w-7 rounded-full bg-blue-600" />
    </div>
  );
}

function FooterLinkList({ items }: { items: { href: string; label: string }[] }) {
  return (
    <ul className="mt-4 space-y-2.5 text-sm">
      {items.map((item) => (
        <li key={item.href + item.label}>
          <Link href={item.href} className="text-slate-400 transition hover:text-white">
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 bg-[#111827] text-slate-300">
      <div className="h-1 bg-blue-600" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:py-14">
        {/* Masthead band */}
        <div className="flex flex-wrap items-end justify-between gap-5 border-b border-white/10 pb-9">
          <div>
            <p className="font-display text-3xl font-black leading-tight text-white sm:text-4xl">
              Tech &amp; AI Tools Hub
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
              {SITE_TAGLINE}
            </p>
          </div>
          <Link
            href="/blog"
            className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-500"
          >
            Browse all articles →
          </Link>
        </div>

        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* About this site */}
          <div className="lg:col-span-5">
            <FooterHeading>About this site</FooterHeading>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Tech &amp; AI Tools Hub is an independent publication covering
              practical AI tools, tech guides and honest software reviews —
              written in plain language, with real sources and no hype.
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              <span className="font-semibold text-slate-300">Newsletter — coming soon.</span>{" "}
              We are working on a short weekly roundup of our newest guides.
              It is not available yet, so we are not collecting email
              addresses for it.
            </p>
          </div>
          <nav aria-label="Footer explore" className="lg:col-span-2">
            <FooterHeading>Explore</FooterHeading>
            <FooterLinkList items={FOOTER_EXPLORE} />
          </nav>
          <nav aria-label="Footer about" className="lg:col-span-2">
            <FooterHeading>About</FooterHeading>
            <FooterLinkList items={FOOTER_ABOUT} />
          </nav>
          <nav aria-label="Footer legal" className="lg:col-span-3">
            <FooterHeading>Legal</FooterHeading>
            <FooterLinkList items={FOOTER_LEGAL} />
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <p>Made with care — practical AI &amp; tech guides, updated daily.</p>
          <a href="#top" className="font-semibold text-slate-300 transition hover:text-white">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
