"use client";

import { Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { DateLine } from "@/components/DateLine";
import { SearchBox } from "@/components/SearchBox";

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
  return [`${articleCount} in-depth articles`, "6 topics", "10 free Lab tools"];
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
  { href: "/saved", label: "Saved articles" },
  { href: "/tools", label: "The Lab" },
  { href: "/author", label: "Author" },
];

const FOOTER_LAB = [
  { href: "/tools/ai-cost-calculator", label: "AI Cost Calculator" },
  { href: "/tools/password-strength", label: "Password Strength" },
  { href: "/tools/image-compressor", label: "Image Compressor" },
  { href: "/tools/word-counter", label: "Word Counter" },
  { href: "/tools/qr-code-generator", label: "QR Code Generator" },
  { href: "/tools/ai-token-counter", label: "AI Token Counter" },
  { href: "/tools", label: "All 10 experiments" },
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
  { href: "/sitemap.xml", label: "Sitemap" },
];

/** "Start here" entry points for first-time readers (all real pages). */
const FOOTER_START_HERE = [
  {
    href: "/blog",
    label: "Latest articles",
    note: "New practical guides, published every day.",
  },
  {
    href: "/tools",
    label: "The Lab",
    note: "Ten free experiments that run in your browser.",
  },
  {
    href: "/editorial-policy",
    label: "Editorial Policy",
    note: "How we research, write and correct our guides.",
  },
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
        className={`group relative ml-1 inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 py-2 font-mono text-sm font-bold uppercase tracking-[0.12em] transition-all duration-300 hover:-translate-y-px hover:shadow-[0_12px_24px_-10px_rgba(37,99,235,0.65)] active:translate-y-0 active:scale-[0.98] motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 ${FOCUS_RING} ${
          active
            ? "bg-gradient-to-r from-[#111827] via-[#2563eb] to-[#7c3aed] text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,0.7)]"
            : "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200 hover:bg-blue-100 hover:ring-blue-300"
        }`}
      >
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 rounded-full transition-transform duration-300 motion-safe:animate-pulse ${active ? "bg-white" : "bg-blue-600 group-hover:scale-150 motion-reduce:group-hover:scale-100"}`}
        />
        {item.label}
      </Link>
    );
  }
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={`group relative px-2.5 py-3 font-mono text-sm font-bold uppercase tracking-[0.12em] xl:px-3 transition-colors duration-300 active:scale-[0.98] motion-reduce:active:scale-100 ${FOCUS_RING} ${
        active ? "text-blue-700" : "text-slate-600 hover:text-[#111827]"
      }`}
    >
      {item.label}
      <span
        aria-hidden="true"
        className={`absolute inset-x-3 -bottom-px h-[3px] origin-left rounded-full bg-gradient-to-r from-[#111827] via-[#2563eb] to-[#7c3aed] transition-transform duration-300 ease-out ${
          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100"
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
  animate = false,
}: {
  item: NavItem;
  active: boolean;
  index: number;
  onNavigate?: () => void;
  /** Staggered entrance while the mobile menu is opening. */
  animate?: boolean;
}) {
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
      style={animate ? { animationDelay: `${index * 45}ms` } : undefined}
      className={`group flex items-baseline gap-3 rounded-xl px-3 py-3 transition-colors active:scale-[0.99] motion-reduce:active:scale-100 ${animate ? "animate-fade-up" : ""} ${FOCUS_RING} ${
        active ? "bg-blue-50" : "hover:bg-[#f1f5f9]"
      }`}
    >
      <span className="font-mono text-[13px] font-bold tracking-widest text-blue-700">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span
        className={`font-display text-xl font-bold leading-none transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0 ${
          active ? "text-blue-700" : "text-[#111827]"
        }`}
      >
        {item.label}
      </span>
      {item.href === "/tools" && (
        <span className="rounded-full bg-blue-700 px-2.5 py-1 font-mono text-[13px] font-bold uppercase tracking-[0.1em] text-white">
          10 free tools
        </span>
      )}
      <span
        aria-hidden="true"
        className="ml-auto text-slate-500 transition-all duration-300 group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:hover:translate-x-0 group-hover:text-blue-600"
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
  animate = false,
}: {
  items: NavItem[];
  onNavigate?: () => void;
  variant?: "desktop" | "mobile" | "chips";
  animate?: boolean;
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
            animate={animate}
          />
        ))}
      </>
    );
  }
  if (variant === "chips") {
    return (
      <>
        {items.map((item, i) => {
          const active = isNavActive(item, pathname, category);
          return (
            <Link
              key={item.href + item.label}
              href={item.href}
              aria-current={active ? "page" : undefined}
              onClick={onNavigate}
              style={animate ? { animationDelay: `${120 + i * 35}ms` } : undefined}
              className={`inline-flex min-h-10 items-center rounded-full px-4 py-2 text-sm font-semibold ring-1 ring-inset transition-all duration-300 hover:-translate-y-px hover:shadow-[0_8px_18px_-10px_rgba(37,99,235,0.6)] active:translate-y-0 active:scale-[0.98] motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 ${animate ? "animate-fade-up" : ""} ${FOCUS_RING} ${
                active
                  ? "bg-[#111827] text-white ring-[#111827]"
                  : "bg-white text-slate-700 ring-slate-300 hover:text-blue-700 hover:ring-blue-300"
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
          className="px-2.5 py-3 font-mono text-sm font-bold uppercase tracking-[0.12em] text-slate-600 xl:px-3"
        >
          {item.label}
        </Link>
      ))}
    </>
  );
}

const SHORTCUTS: { keys: string; action: string }[] = [
  { keys: "/", action: "Open search" },
  { keys: "?", action: "Open this shortcut help" },
  { keys: "Esc", action: "Close dialogs and menus" },
];

/**
 * Keyboard-shortcut help dialog. Opened with "?" or the header/footer
 * buttons (via the "open-shortcut-help" window event). Focus moves into
 * the dialog, Tab cycles inside it, Esc or the backdrop closes it, and
 * focus returns to whatever opened it.
 */
function ShortcutHelp() {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    returnFocusRef.current?.focus();
  }, []);

  useEffect(() => {
    const openHelp = () => {
      returnFocusRef.current = document.activeElement as HTMLElement | null;
      setOpen(true);
    };
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);
      if (e.key === "?" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        openHelp();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-shortcut-help", openHelp);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-shortcut-help", openHelp);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, close]);

  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      role="presentation"
      onClick={close}
    >
      <div aria-hidden="true" className="absolute inset-0 bg-[#111827]/60 backdrop-blur-sm" />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="shortcut-help-title"
        className="animate-dialog-in relative w-full max-w-sm rounded-3xl bg-white p-6 shadow-[0_32px_64px_-24px_rgba(17,24,39,0.55)] ring-1 ring-[#e5e7eb]"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-6 top-0 h-[3px] rounded-full bg-gradient-to-r from-[#111827] via-[#2563eb] to-[#7c3aed]"
        />
        <div className="flex items-start justify-between gap-4">
          <h2
            id="shortcut-help-title"
            className="font-display text-2xl font-black tracking-tight text-[#111827]"
          >
            Keyboard shortcuts
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="Close keyboard shortcut help"
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-600 transition hover:border-blue-300 hover:text-blue-700 ${FOCUS_RING}`}
          >
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <ul className="mt-5 space-y-3">
          {SHORTCUTS.map((s) => (
            <li key={s.keys} className="flex items-center justify-between gap-4 text-sm">
              <span className="text-slate-600">{s.action}</span>
              <kbd className="min-w-9 rounded-md border border-[#e5e7eb] bg-[#f8fafc] px-2 py-1 text-center font-mono text-[13px] font-bold text-slate-700 shadow-[0_2px_0_#e5e7eb]">
                {s.keys}
              </kbd>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm leading-relaxed text-slate-600">
          Shortcuts pause while you are typing in a form field.
        </p>
      </div>
    </div>
  );
}

/**
 * Floating back-to-top button with a scroll-progress ring. Appears after
 * the reader has scrolled a good way down, stays out of the tab order
 * while hidden, and honours prefers-reduced-motion.
 */
function FloatingBackToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setVisible(y > 600);
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const R = 20;
  const CIRC = 2 * Math.PI * R;
  return (
    <button
      type="button"
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      onClick={() => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      }}
      className={`group fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#111827] text-white shadow-[0_18px_36px_-14px_rgba(17,24,39,0.65)] transition-all duration-300 ease-out hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:bg-[#1f2937] active:scale-95 motion-reduce:active:scale-100 print:hidden ${FOCUS_RING} ${
        visible ? "visible translate-y-0 scale-100 opacity-100" : "invisible pointer-events-none translate-y-3 scale-90 opacity-0"
      }`}
    >
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="absolute inset-0 -rotate-90"
      >
        <circle cx="24" cy="24" r={R} stroke="rgba(255,255,255,0.18)" strokeWidth="2.5" />
        <circle
          cx="24"
          cy="24"
          r={R}
          stroke="#60a5fa"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={CIRC}
          strokeDashoffset={CIRC * (1 - progress)}
          className="transition-[stroke-dashoffset] duration-150 ease-linear"
        />
      </svg>
      <span aria-hidden="true" className="relative text-base leading-none transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-y-0">↑</span>
    </button>
  );
}

export function Header({ articleCount }: { articleCount: number }) {
  const STATS = statsFor(articleCount);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const mobileSearchButtonRef = useRef<HTMLButtonElement>(null);
  const searchPanelRef = useRef<HTMLDivElement>(null);
  /* Height of the EXPANDED header, reserved by the in-flow spacer below
     so condensing the fixed header never shifts page content (CLS). */
  const [spacerHeight, setSpacerHeight] = useState<number | null>(null);

  const measureHeader = useCallback(() => {
    const el = headerRef.current;
    /* Only the expanded, menu-closed header defines the reserved height. */
    if (!el || open || window.scrollY > 24) return;
    setSpacerHeight(el.offsetHeight);
  }, [open]);

  useLayoutEffect(() => {
    measureHeader();
  }, [measureHeader, open]);

  useEffect(() => {
    window.addEventListener("resize", measureHeader);
    document.fonts?.ready.then(measureHeader).catch(() => {});
    return () => window.removeEventListener("resize", measureHeader);
  }, [measureHeader]);

  /* Give the page's <main> a stable id so the skip link has a target. */
  useEffect(() => {
    const main = document.querySelector("main");
    if (main && !main.id) {
      main.id = "main-content";
      main.tabIndex = -1;
    }
  }, []);

  /* Close transient panels whenever the route changes. */
  useEffect(() => {
    setOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  /* Remember recently used Lab tools (local only) for the Lab index strip. */
  useEffect(() => {
    if (!pathname.startsWith("/tools/")) return;
    try {
      const raw = window.localStorage.getItem("recent-tools");
      const prev: unknown = raw ? JSON.parse(raw) : [];
      const list = Array.isArray(prev)
        ? prev.filter((h): h is string => typeof h === "string" && h !== pathname)
        : [];
      window.localStorage.setItem(
        "recent-tools",
        JSON.stringify([pathname, ...list].slice(0, 5)),
      );
    } catch {
      /* localStorage unavailable — tracking is best-effort only */
    }
  }, [pathname]);

  /* Esc closes the mobile menu / search panel. The SearchBox handles Esc
     first while its dropdown is open (and preventDefaults), so this only
     fires when focus is elsewhere in the panel or menu. */
  useEffect(() => {
    if (!open && !searchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      if (searchOpen) {
        setSearchOpen(false);
        (window.innerWidth >= 768
          ? searchButtonRef
          : mobileSearchButtonRef
        ).current?.focus();
      } else if (open) {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, searchOpen]);

  /* Clicking outside the search panel (and its toggle buttons) closes it. */
  useEffect(() => {
    if (!searchOpen) return;
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        searchPanelRef.current?.contains(target) ||
        searchButtonRef.current?.contains(target) ||
        mobileSearchButtonRef.current?.contains(target)
      ) {
        return;
      }
      setSearchOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [searchOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* "/" opens the header search and focuses its input, like a
     publication's keyboard shortcut. Pauses while typing in a field. */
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
      setOpen(false);
      setSearchOpen(true);
      requestAnimationFrame(() => {
        document.getElementById("header-search-input")?.focus();
      });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
    <a href="#main-content" className="skip-link">
      Skip to main content
    </a>
    {/* In-flow spacer reserving the expanded header height: the header
        itself is fixed, so condensing it on scroll moves nothing. */}
    <div
      id="top"
      aria-hidden="true"
      style={spacerHeight ? { height: spacerHeight } : undefined}
      className="h-[7.75rem] print:hidden sm:h-[8.75rem] lg:h-[11.75rem]"
    />
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-40 bg-[#fafbfd]/90 backdrop-blur-xl transition-shadow duration-500 print:hidden ${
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
          scrolled ? "max-h-0 opacity-0" : "max-h-20 opacity-100 sm:max-h-12"
        }`}
      >
        <div className={`mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2.5 font-mono text-[13px] font-semibold uppercase tracking-[0.12em] text-slate-200 transition-transform duration-500 ease-in-out ${scrolled ? "-translate-y-1" : "translate-y-0"}`}>
          <p className="flex items-center gap-2">
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-blue-500" />
            <DateLine />
          </p>
          <p className="hidden items-center gap-2 sm:flex">
            {STATS.map((stat, i) => (
              <span key={stat} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true" className="text-blue-400">·</span>}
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
        <Link
          href="/"
          className={`group flex min-w-0 items-center gap-3.5 rounded-xl ${FOCUS_RING}`}
          aria-label="Tech & AI Tools Hub — home"
        >
          <img
            src="/logo.svg"
            alt="Tech & AI Tools Hub"
            width="400"
            height="96"
            className={`w-auto origin-left transition-all duration-500 ease-in-out group-hover:scale-[1.02] motion-reduce:group-hover:scale-100 ${
              scrolled ? "h-9 sm:h-10" : "h-12 sm:h-14"
            }`}
          />
          <span
            className={`hidden border-l border-[#e5e7eb] pl-3.5 transition-opacity duration-500 md:block ${
              scrolled ? "opacity-0 lg:opacity-100" : "opacity-100"
            }`}
          >
            <span className="block font-mono text-[13px] font-bold uppercase tracking-[0.16em] text-blue-700">
              Practical AI &amp; tech guides
            </span>
            <span className="mt-1 block text-sm font-medium text-slate-600">
              New articles, every day
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-2.5">
          {/* Search — pill opens the live search panel (articles + Lab
              tools). Pressing "/" anywhere opens it too. */}
          <button
            ref={searchButtonRef}
            type="button"
            onClick={() => {
              setOpen(false);
              setSearchOpen((v) => !v);
            }}
            aria-expanded={searchOpen}
            aria-haspopup="true"
            aria-controls="header-search-panel"
            aria-label="Search guides and tools (or press / )"
            className={`hidden min-h-10 items-center gap-2.5 rounded-full border border-slate-300 bg-white py-2 pl-4 pr-2 text-sm font-semibold text-slate-600 shadow-[0_1px_3px_rgba(17,24,39,0.06)] transition-all duration-300 hover:-translate-y-px hover:border-blue-300 hover:text-blue-700 hover:shadow-[0_10px_24px_-12px_rgba(37,99,235,0.55)] active:translate-y-0 active:scale-[0.98] motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 md:flex ${FOCUS_RING}`}
          >
            <svg width="15" height="15" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.8" />
              <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            Search guides &amp; tools
            <kbd
              aria-hidden="true"
              className="rounded-md border border-[#e5e7eb] bg-[#f8fafc] px-2 py-0.5 font-mono text-[13px] font-bold text-slate-600"
            >
              /
            </kbd>
          </button>

          {/* Keyboard shortcut help */}
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("open-shortcut-help"))}
            aria-label="Keyboard shortcuts (press ? )"
            aria-haspopup="dialog"
            className={`hidden h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white font-mono text-base font-bold text-slate-600 shadow-[0_1px_3px_rgba(17,24,39,0.06)] transition-all duration-300 hover:-translate-y-px hover:border-blue-300 hover:text-blue-700 active:translate-y-0 active:scale-95 motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 md:flex ${FOCUS_RING}`}
          >
            ?
          </button>

          {/* Mobile search — opens the same live search panel, full-width */}
          <button
            ref={mobileSearchButtonRef}
            type="button"
            onClick={() => {
              setOpen(false);
              setSearchOpen((v) => !v);
            }}
            aria-expanded={searchOpen}
            aria-haspopup="true"
            aria-controls="header-search-panel"
            aria-label="Search guides and tools"
            className={`flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-sm transition-all duration-300 hover:border-blue-300 hover:text-blue-700 active:scale-95 motion-reduce:active:scale-100 md:hidden ${FOCUS_RING}`}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.8" />
              <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>

          {/* Mobile menu button */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => {
              setSearchOpen(false);
              setOpen((v) => !v);
            }}
            aria-expanded={open}
            aria-controls="main-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-sm transition-all duration-300 hover:border-blue-300 hover:text-blue-700 active:scale-95 motion-reduce:active:scale-100 lg:hidden ${FOCUS_RING}`}
          >
            <span className="sr-only">Menu</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" className={`transition-transform duration-300 ${open ? "rotate-90" : "rotate-0"}`}>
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
          <div className="hidden items-center gap-1 xl:flex" role="group" aria-label="Popular topics">
            <Suspense fallback={null}>
              <NavLinks items={NAV_TOPICS.slice(0, 3)} variant="chips" />
            </Suspense>
          </div>
        </div>
      </nav>

      {/* Signal rule — the brand gradient that signs off the masthead */}
      <div
        aria-hidden="true"
        className={`h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-[#7c3aed] bg-[length:200%_100%] transition-[background-position] duration-700 ease-out ${scrolled ? "[background-position:100%_0%]" : "[background-position:0%_0%]"}`}
      />

      {/* Live search panel — full-width on mobile, right-aligned card on
          desktop. Anchored below the whole header so it never collides
          with the masthead or nav. */}
      {searchOpen && (
        <div className="relative mx-auto max-w-6xl px-4">
          <div
            ref={searchPanelRef}
            id="header-search-panel"
            className="animate-dialog-in absolute inset-x-4 top-2 z-50 md:left-auto md:right-4 md:w-[28rem]"
          >
            <SearchBox
              variant="header"
              inputId="header-search-input"
              autoFocus
              onNavigate={() => setSearchOpen(false)}
              onRequestClose={() => {
                setSearchOpen(false);
                (window.innerWidth >= 768
                  ? searchButtonRef
                  : mobileSearchButtonRef
                ).current?.focus();
              }}
            />
          </div>
        </div>
      )}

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
          inert={!open}
          className="max-h-[calc(100dvh-7rem)] min-h-0 overflow-y-auto overscroll-contain bg-white/95 shadow-[0_24px_40px_-24px_rgba(17,24,39,0.35)] backdrop-blur-xl"
        >
          <div className="mx-auto max-w-6xl px-4 py-5">
            <p className="flex items-center gap-2 px-3 font-mono text-[13px] font-bold uppercase tracking-[0.16em] text-slate-600">
              <span aria-hidden="true" className="h-1.5 w-1.5 bg-blue-600" />
              Sections
            </p>
            <div className="mt-2 divide-y divide-[#f1f5f9]">
              <Suspense fallback={null}>
                <NavLinks items={NAV_MAIN} onNavigate={() => setOpen(false)} variant="mobile" animate={open} />
              </Suspense>
            </div>
            <p className="mt-5 flex items-center gap-2 px-3 font-mono text-[13px] font-bold uppercase tracking-[0.16em] text-slate-600">
              <span aria-hidden="true" className="h-1.5 w-1.5 bg-[#7c3aed]" />
              Topics
            </p>
            <div className="mt-3 flex flex-wrap gap-2 px-1 pb-2">
              <Suspense fallback={null}>
                <NavLinks items={NAV_TOPICS} onNavigate={() => setOpen(false)} variant="chips" animate={open} />
              </Suspense>
            </div>
          </div>
        </nav>
      </div>
    </header>
    <ShortcutHelp />
    </>
  );
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <h2 className="flex items-center gap-2 font-mono text-[13px] font-bold uppercase tracking-[0.16em] text-white">
        <span aria-hidden="true" className="h-1.5 w-1.5 bg-blue-500" />
        {children}
      </h2>
      <span
        aria-hidden="true"
        className="mt-3 block h-px w-full bg-gradient-to-r from-blue-600/70 via-white/15 to-transparent"
      />
    </div>
  );
}

function FooterLinkList({ items }: { items: { href: string; label: string }[] }) {
  const cls = `group inline-flex min-h-10 items-center gap-1.5 rounded-md py-2 text-slate-300 transition-all duration-300 hover:translate-x-0.5 focus-visible:translate-x-0.5 motion-reduce:hover:translate-x-0 motion-reduce:focus-visible:translate-x-0 hover:text-white ${FOCUS_RING_DARK}`;
  const arrow = (
    <span
      aria-hidden="true"
      className="text-blue-400 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-focus-visible:translate-x-0 group-hover:opacity-100 group-focus-visible:opacity-100"
    >
      →
    </span>
  );
  return (
    <ul className="mt-4 space-y-0.5 text-sm">
      {items.map((item) => (
        <li key={item.href + item.label}>
          {item.href.endsWith(".xml") ? (
            /* Plain anchor: the sitemap is a file, not an app route. */
            <a href={item.href} className={cls}>
              {item.label}
              {arrow}
            </a>
          ) : (
            <Link href={item.href} className={cls}>
              {item.label}
              {arrow}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Footer({ articleCount }: { articleCount: number }) {
  const STATS = statsFor(articleCount);
  return (
    <>
    <footer
      className="relative mt-20 overflow-hidden bg-[#111827] text-slate-300 print:hidden"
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
              loading="lazy"
              decoding="async"
              className="mt-1 hidden h-14 w-14 shrink-0 transition-transform duration-500 ease-out hover:rotate-3 hover:scale-105 motion-reduce:hover:rotate-0 motion-reduce:hover:scale-100 sm:block"
            />
            <div>
              <p className="font-mono text-[13px] font-bold uppercase tracking-[0.16em] text-blue-300">
                Independent · No hype · Real sources
              </p>
              <p className="mt-2 font-display text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl">
                Tech &amp; AI
                <br className="hidden sm:block" /> Tools Hub
              </p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">
                {SITE_TAGLINE}
              </p>
            </div>
          </div>
          <div className="flex flex-col items-start gap-4 sm:items-end">
            <div className="flex flex-wrap gap-2">
              {STATS.map((stat) => (
                <span
                  key={stat}
                  className="rounded-full bg-white/5 px-3.5 py-2 font-mono text-[13px] font-bold uppercase tracking-[0.1em] text-slate-200 ring-1 ring-inset ring-white/10 transition-all duration-300 hover:-translate-y-px hover:bg-white/10 hover:ring-blue-500/40 motion-reduce:hover:translate-y-0"
                >
                  {stat}
                </span>
              ))}
            </div>
            <Link
              href="/blog"
              className={`rounded-full bg-gradient-to-r from-blue-600 to-[#7c3aed] px-6 py-3 text-sm font-bold text-white shadow-[0_14px_30px_-12px_rgba(37,99,235,0.8)] transition-all duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:shadow-[0_18px_36px_-12px_rgba(124,58,237,0.8)] ${FOCUS_RING_DARK}`}
            >
              Browse all articles →
            </Link>
          </div>
        </div>

        {/* Start here — the three best entry points for new readers */}
        <nav aria-label="Start here" className="mt-12">
          <FooterHeading>Start here</FooterHeading>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {FOOTER_START_HERE.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                className={`group rounded-2xl bg-white/[0.04] p-5 ring-1 ring-inset ring-white/10 transition-all duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:bg-white/[0.07] hover:ring-blue-500/40 active:translate-y-0 active:scale-[0.99] motion-reduce:active:scale-100 ${FOCUS_RING_DARK}`}
              >
                <span className="font-mono text-[13px] font-bold tracking-widest text-blue-300">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-2 flex items-center justify-between gap-2 font-display text-xl font-bold text-white">
                  {item.label}
                  <span
                    aria-hidden="true"
                    className="text-blue-400 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:hover:translate-x-0"
                  >
                    →
                  </span>
                </span>
                <span className="mt-1.5 block text-sm leading-relaxed text-slate-300">
                  {item.note}
                </span>
              </Link>
            ))}
          </div>
        </nav>

        <div className="mt-12 grid gap-11 sm:grid-cols-2 lg:grid-cols-12">
          {/* About this site + honest newsletter note */}
          <div className="lg:col-span-4">
            <FooterHeading>About this site</FooterHeading>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Tech &amp; AI Tools Hub is an independent publication covering
              practical AI tools, tech guides and honest software reviews —
              written in plain language, with real sources and no hype.
            </p>
            <div className="mt-6 max-w-sm rounded-2xl bg-white/[0.04] p-5 ring-1 ring-inset ring-white/10">
              <p className="font-mono text-[13px] font-bold uppercase tracking-[0.16em] text-blue-300">
                The Weekly Signal — coming soon
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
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
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-slate-300 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.12em] text-slate-300">
            Practical AI &amp; tech guides · Updated daily
          </p>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("open-shortcut-help"))}
              aria-haspopup="dialog"
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white/5 px-4 py-2 font-semibold text-slate-300 ring-1 ring-inset ring-white/10 transition-all duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:bg-white/10 hover:text-white ${FOCUS_RING_DARK}`}
            >
              Shortcuts
              <kbd
                aria-hidden="true"
                className="rounded border border-white/20 bg-white/10 px-1.5 font-mono text-[13px] font-bold text-slate-200"
              >
                ?
              </kbd>
            </button>
            <a
              href="#top"
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white/5 px-4 py-2 font-semibold text-slate-300 ring-1 ring-inset ring-white/10 transition-all duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:bg-white/10 hover:text-white ${FOCUS_RING_DARK}`}
            >
              Back to top <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
    <FloatingBackToTop />
    </>
  );
}
