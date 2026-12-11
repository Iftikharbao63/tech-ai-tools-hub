"use client";

import { useState } from "react";
import Link from "next/link";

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

/** Primary navigation: sections + About/Contact. Category items link to the
 *  filtered article listing (/blog?category=...). */
const NAV = [
  { href: "/", label: "Home" },
  { href: "/blog?category=AI%20Tools", label: "AI Tools" },
  { href: "/blog?category=Tech%20Guides", label: "Tech Guides" },
  { href: "/blog?category=Software%20%26%20Apps", label: "Software & Apps" },
  { href: "/blog?category=How-To", label: "How-To" },
  { href: "/blog?category=Reviews", label: "Reviews" },
  { href: "/blog?category=Tech%20News", label: "Tech News" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const LEGAL = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/editorial-policy", label: "Editorial Policy" },
  { href: "/sitemap.xml", label: "Sitemap" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#e5e7eb] bg-[#fafbfd]/95 shadow-[0_1px_0_rgba(17,24,39,0.02)] backdrop-blur">
      {/* Brand bar */}
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Tech & AI Tools Hub — home">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#111827] text-lg font-black text-white" aria-hidden="true">
            T
          </span>
          <span className="leading-none">
            <span className="block text-lg font-extrabold tracking-tight text-[#111827]">
              Tech &amp; AI Tools Hub
            </span>
            <span className="mt-0.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Practical tech, explained simply
            </span>
          </span>
        </Link>

        {/* Desktop search shortcut */}
        <Link
          href="/blog"
          className="hidden rounded-full border border-[#e5e7eb] bg-white px-4 py-2 text-sm font-semibold text-slate-600 hover:border-blue-300 hover:text-blue-700 md:block"
        >
          Search articles →
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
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
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-1 px-4">
          {NAV.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-[#f1f5f9] hover:text-[#111827]"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>

      {/* Mobile nav */}
      {open && (
        <nav id="main-nav" aria-label="Mobile navigation" className="border-t border-[#eef0f3] lg:hidden">
          <ul className="mx-auto max-w-6xl px-4 py-2">
            {NAV.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-[#f1f5f9] hover:text-[#111827]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[#111827] bg-[#111827] text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="flex items-center gap-2 text-base font-extrabold text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-sm font-black text-white">
                T
              </span>
              {SITE_NAME}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Practical guides, honest reviews and simple explanations of the
              AI tools and technology shaping everyday work.
            </p>
          </div>
          <nav aria-label="Footer categories">
            <p className="text-sm font-bold uppercase tracking-wider text-white">Categories</p>
            <ul className="mt-3 space-y-2 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/blog?category=${encodeURIComponent(cat)}`}
                    className="hover:text-white"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Footer explore">
            <p className="text-sm font-bold uppercase tracking-wider text-white">Explore</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li><Link href="/blog" className="hover:text-white">All articles</Link></li>
              <li><Link href="/about" className="hover:text-white">About</Link></li>
              <li><Link href="/author" className="hover:text-white">Author</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </nav>
          <nav aria-label="Footer legal">
            <p className="text-sm font-bold uppercase tracking-wider text-white">Legal</p>
            <ul className="mt-3 space-y-2 text-sm">
              {LEGAL.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-10 border-t border-white/10 pt-5 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
