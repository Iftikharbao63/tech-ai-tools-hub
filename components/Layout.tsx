import Link from "next/link";
import { CATEGORIES, SITE_NAME } from "@/lib/articles";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-lg font-black text-white">
            T
          </span>
          <span className="text-lg font-extrabold tracking-tight text-slate-900">
            Tech &amp; AI Tools Hub
          </span>
        </Link>
        <nav aria-label="Main navigation" className="flex items-center gap-1 sm:gap-2">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-2 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-900 sm:px-3"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-slate-100 bg-slate-50">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-x-4 gap-y-1 overflow-x-auto px-4 py-2">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={`/blog?category=${encodeURIComponent(cat)}`}
              className="whitespace-nowrap text-xs font-semibold text-slate-500 hover:text-blue-600"
            >
              {cat}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <p className="text-base font-extrabold text-slate-900">{SITE_NAME}</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Practical guides, honest reviews and simple explanations of the
              AI tools and technology shaping everyday work.
            </p>
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">Explore</p>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
              <li><Link href="/" className="hover:text-blue-600">Home</Link></li>
              <li><Link href="/blog" className="hover:text-blue-600">All articles</Link></li>
              <li><Link href="/about" className="hover:text-blue-600">About</Link></li>
              <li><Link href="/contact" className="hover:text-blue-600">Contact</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">Legal</p>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
              <li><Link href="/privacy-policy" className="hover:text-blue-600">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-blue-600">Terms of Service</Link></li>
              <li><Link href="/disclaimer" className="hover:text-blue-600">Disclaimer</Link></li>
              <li><Link href="/sitemap.xml" className="hover:text-blue-600">Sitemap</Link></li>
            </ul>
          </div>
        </div>
        <p className="mt-8 border-t border-slate-200 pt-4 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
