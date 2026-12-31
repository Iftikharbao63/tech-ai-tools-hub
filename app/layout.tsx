import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";
import {
  FloatingBackToTop,
  Header,
  ShortcutHelpButton,
} from "@/components/Layout";
import { getAllArticles, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/articles";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — AI Tools, Tech Guides & Reviews`,
    // Short brand suffix: article titles run 45 chars median / 60 max, so
    // " | Tech & AI Tools Hub" (+22) pushed most SERP titles past the
    // ~60-char truncation point. "+14" keeps the median title (59) whole;
    // full brand still appears in schema, og:site_name and the homepage.
    template: `%s | TechAITools`,
  },
  description: SITE_TAGLINE,
  alternates: {
    canonical: `${SITE_URL}/`,
    types: { "application/rss+xml": `${SITE_URL}/feed.xml` },
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/apple-touch-icon.png", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Practical AI Tools, Tech Guides & Reviews`,
    description: SITE_TAGLINE,
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — Practical AI Tools, Tech Guides & Reviews`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Practical AI Tools, Tech Guides & Reviews`,
    description: SITE_TAGLINE,
    images: [`${SITE_URL}/og-image.png`],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, address: false, email: false },
  other: { "google-adsense-account": "ca-pub-1483823735360561" },
};

export const viewport: Viewport = {
  themeColor: "#111827",
  // The design is light-only; declaring it stops browsers applying
  // dark-mode form-control/scrollbar styling over it.
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: "TechAITools",
        url: SITE_URL,
        description: SITE_TAGLINE,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/icon-512.png`,
          width: 512,
          height: 512,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        alternateName: "TechAITools",
        description: SITE_TAGLINE,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-GB",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/blog?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
  const articleCount = getAllArticles().length;
  return (
    <html lang="en-GB">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-screen bg-[#fafbfd] text-[#111827] antialiased">
        <Header articleCount={articleCount} />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer articleCount={articleCount} />
      </body>
    </html>
  );
}

/* ------------------------------------------------------------------ */
/* Footer — a server component, so its markup ships as HTML only and   */
/* adds nothing to the client JS bundle. Its two interactive pieces    */
/* (ShortcutHelpButton, FloatingBackToTop) are tiny client islands    */
/* imported from components/Layout.tsx.                                */
/* ------------------------------------------------------------------ */

/* Mirrors CATEGORIES/NAV_TOPICS in components/Layout.tsx (client),     */
/* which a server component cannot import values from. Keep in sync.   */
const FOOTER_CATEGORIES = [
  "AI Tools",
  "Tech Guides",
  "Software & Apps",
  "How-To",
  "Reviews",
  "Tech News",
] as const;

const FOOTER_TOPICS = FOOTER_CATEGORIES.map((cat) => ({
  href: `/blog?category=${encodeURIComponent(cat)}`,
  label: cat,
}));

/* Mirrors statsFor() in components/Layout.tsx. */
function footerStatsFor(articleCount: number): readonly string[] {
  return [`${articleCount} articles`, "6 topics", "10 free Lab tools"];
}

const FOOTER_EXPLORE = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "All articles" },
  { href: "/saved", label: "Saved articles" },
  { href: "/feed.xml", label: "RSS feed" },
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
  { href: "/free-ai-tools-limits-tracker", label: "Free AI Tools Limits Tracker" },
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
    note: "New practical guides, most days.",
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

const FOCUS_RING_DARK =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827]";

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

function Footer({ articleCount }: { articleCount: number }) {
  const STATS = footerStatsFor(articleCount);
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
                Follow new guides
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                A newsletter is in the works and is not collecting email
                addresses yet. Until then, the{" "}
                <a
                  href="/feed.xml"
                  className="font-bold text-white underline decoration-blue-400 decoration-2 underline-offset-4 transition hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  RSS feed
                </a>{" "}
                carries every new guide as it publishes.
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
              items={FOOTER_TOPICS.map((t) => ({ href: t.href, label: t.label }))}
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
            Practical AI &amp; tech guides · Updated most days
          </p>
          <div className="flex items-center gap-2.5">
            <ShortcutHelpButton />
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
