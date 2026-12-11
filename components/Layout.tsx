"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

/* NOTE: this is a client component (mobile menu state), so it must not
 * import "@/lib/articles" — that module uses Node's `fs` and is
 * server-only. These values mirror the ones in lib/articles.ts. */
const SITE_NAME = "Tech & AI Tools Hub";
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
  /** Rendered as a filled blue button instead of a plain nav link. */
  accent?: boolean;
};

/** Browse sections: home + the six article categories. */
const NAV_BROWSE: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/blog?category=AI%20Tools", label: "AI Tools", category: "AI Tools" },
  { href: "/blog?category=Tech%20Guides", label: "Tech Guides", category: "Tech Guides" },
  { href: "/blog?category=Software%20%26%20Apps", label: "Software & Apps", category: "Software & Apps" },
  { href: "/blog?category=How-To", label: "How-To", category: "How-To" },
  { href: "/blog?category=Reviews", label: "Reviews", category: "Reviews" },
  { href: "/blog?category=Tech%20News", label: "Tech News", category: "Tech News" },
];

/** Site pages: about, contact and the reader dashboard. */
const NAV_SITE: NavItem[] = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/dashboard", label: "Dashboard", accent: true },
];

const NAV = [...NAV_BROWSE, ...NAV_SITE];

const LEGAL = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/editorial-policy", label: "Editorial Policy" },
  { href: "/sitemap.xml", label: "Sitemap" },
];

function isNavActive(item: NavItem, pathname: string, category: string | null): boolean {
  if (item.category) return pathname === "/blog" && category === item.category;
  if (item.href === "/") return pathname === "/";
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
  const tone = item.accent
    ? active
      ? "bg-blue-700 text-white shadow-sm ring-2 ring-blue-200"
      : "bg-blue-600 text-white shadow-sm hover:bg-blue-700"
    : active
      ? "bg-blue-50 text-blue-700"
      : "text-slate-700 hover:bg-[#f1f5f9] hover:text-[#111827]";
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
      className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
        item.accent ? "px-4" : ""
      } ${block ? "block" : ""} ${tone}`}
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
          key={item.href}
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
          key={item.href}
          href={item.href}
          className={
            item.accent
              ? "rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm"
              : "rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700"
          }
        >
          {item.label}
        </Link>
      ))}
    </>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header id="top" className="sticky top-0 z-40 border-b border-[#e5e7eb] bg-[#fafbfd]/95 shadow-[0_1px_2px_rgba(17,24,39,0.04)] backdrop-blur">
      {/* Brand bar */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <a href="/" className="flex items-center" aria-label="Tech & AI Tools Hub — home"><img src="/logo.svg" alt="Tech & AI Tools Hub" width="400" height="96" className="h-10 w-auto" /></a>

        {/* Desktop search shortcut */}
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

      {/* Desktop nav */}
      <nav aria-label="Main navigation" className="hidden border-t border-[#eef0f3] lg:block">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-0.5 px-4 py-1">
          <Suspense fallback={<NavLinksFallback items={NAV} />}>
            <NavLinks items={NAV} />
          </Suspense>
        </div>
      </nav>

      {/* Mobile nav — grouped, with a clear Dashboard action */}
      {open && (
        <nav id="main-nav" aria-label="Mobile navigation" className="border-t border-slate-100 bg-white shadow-lg lg:hidden">
          <div className="mx-auto max-w-6xl px-4 py-3">
            <p className="px-3 pb-1.5 pt-1 text-[11px] font-bold uppercase tracking-widest text-slate-400">Browse</p>
            <div className="space-y-0.5">
              <Suspense fallback={null}>
                <NavLinks items={NAV_BROWSE} onNavigate={() => setOpen(false)} block />
              </Suspense>
            </div>
            <p className="px-3 pb-1.5 pt-4 text-[11px] font-bold uppercase tracking-widest text-slate-400">Site</p>
            <div className="space-y-0.5 pb-1">
              <Suspense fallback={null}>
                <NavLinks items={NAV_SITE} onNavigate={() => setOpen(false)} block />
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

export function Footer() {
  return (
    <footer className="mt-16 bg-[#111827] text-slate-300">
      <div className="h-1 bg-blue-600" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="flex items-center gap-2 text-base font-extrabold text-white">
              <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-sm font-black text-white">
                T
                <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-white ring-2 ring-[#111827]" aria-hidden="true" />
              </span>
              {SITE_NAME}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Practical guides, honest reviews and simple explanations of the
              AI tools and technology shaping everyday work.
            </p>
          </div>
          <nav aria-label="Footer categories" className="lg:col-span-2">
            <FooterHeading>Categories</FooterHeading>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/blog?category=${encodeURIComponent(cat)}`}
                    className="text-slate-400 transition hover:text-white"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Footer explore" className="lg:col-span-2">
            <FooterHeading>Explore</FooterHeading>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/" className="text-slate-400 transition hover:text-white">Home</Link></li>
              <li><Link href="/blog" className="text-slate-400 transition hover:text-white">All articles</Link></li>
              <li><Link href="/dashboard" className="font-semibold text-slate-300 transition hover:text-white">Dashboard</Link></li>
              <li><Link href="/about" className="text-slate-400 transition hover:text-white">About</Link></li>
              <li><Link href="/author" className="text-slate-400 transition hover:text-white">Author</Link></li>
              <li><Link href="/contact" className="text-slate-400 transition hover:text-white">Contact</Link></li>
            </ul>
          </nav>
          <nav aria-label="Footer legal" className="lg:col-span-3">
            <FooterHeading>Legal</FooterHeading>
            <ul className="mt-4 space-y-2.5 text-sm">
              {LEGAL.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-slate-400 transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <a href="#top" className="font-semibold text-slate-300 transition hover:text-white">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
