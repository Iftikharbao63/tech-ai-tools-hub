import type { Metadata } from "next";
import "./globals.css";
import { Footer, Header } from "@/components/Layout";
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
  other: { "google-adsense-account": "ca-pub-1483823735360561" },
};

export const viewport = {
  themeColor: "#111827",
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
