import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, SITE_NAME, SITE_URL, getAllArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Tech & AI Tools Hub: who runs the site, what we write about, how articles are researched against official sources and reviewed by a human editor, and our free Lab tools.",
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: `About | ${SITE_NAME}`,
    description:
      "About Tech & AI Tools Hub: who runs the site, what we write about, how articles are researched against official sources and reviewed by a human editor, and our free Lab tools.",
    url: `${SITE_URL}/about`,
    type: "website",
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
    title: `About | ${SITE_NAME}`,
    description: "About Tech & AI Tools Hub: who runs the site, what we write about, how articles are researched against official sources and reviewed by a human editor, and our free Lab tools.",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        alt: `${SITE_NAME} — Practical AI Tools, Tech Guides & Reviews`,
      },
    ],
  },
};

export default function AboutPage() {
  const articleCount = getAllArticles().length;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${SITE_URL}/about#webpage`,
        url: `${SITE_URL}/about`,
        name: `About | ${SITE_NAME}`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-GB",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "About", item: `${SITE_URL}/about` },
        ],
      },
    ],
  };
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <p className="font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-700">About</p>
      <h1 className="font-display mt-5 text-balance text-4xl font-black leading-[1.05] tracking-tight text-[#111827] sm:text-5xl">About Tech &amp; AI Tools Hub</h1>
      <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-slate-600 ring-1 ring-slate-200/80 shadow-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
        Last updated: 23 December 2026
      </p>
      <nav aria-label="On this page" className="mt-6 rounded-2xl border border-[#E5E7EB] bg-white px-5 py-4 shadow-sm sm:px-6">
        <p className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-slate-600">On this page</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          <li><a href="#what-we-write-about" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">What we write about</a></li>
          <li><a href="#how-we-work" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">How we work</a></li>
          <li><a href="#editorial-standards" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Editorial standards</a></li>
          <li><a href="#what-we-do-not-do" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">What we do not do</a></li>
          <li><a href="#the-lab" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">The Lab: free tools</a></li>
          <li><a href="#check-our-work" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">How to check our work</a></li>
          <li><a href="#start-here" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Start here: reader essentials</a></li>
          <li><a href="#contact-us" className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#2563EB] hover:underline">Contact us</a></li>
        </ul>
      </nav>
      <div className="article-body mt-6 rounded-2xl border border-[#E5E7EB] bg-white px-5 py-6 shadow-sm sm:px-8 sm:py-8">
        <p>
          Tech &amp; AI Tools Hub is an independent blog about practical technology,
          founded and run by <strong>Iftikhar Ahmad</strong>. We write clear,
          honest guides about AI tools, software, and everyday tech — for
          beginners and busy professionals, not just experts. The site
          currently publishes {articleCount} articles across {CATEGORIES.length}{" "}
          categories, plus 10 free browser-based tools in The Lab.
        </p>
        <h2 id="what-we-write-about" className="scroll-mt-24">What we write about</h2>
        <ul>
          <li><strong>AI Tools:</strong> what the most useful AI assistants and apps can actually do, and how to use them well.</li>
          <li><strong>Tech Guides:</strong> simple explanations of technology, from artificial intelligence to online safety.</li>
          <li><strong>Software &amp; Apps:</strong> free and affordable tools for editing photos and videos, writing, and getting organised.</li>
          <li><strong>How-To:</strong> step-by-step tutorials you can follow in a few minutes.</li>
          <li><strong>Reviews:</strong> honest comparisons that focus on real use, not hype.</li>
          <li><strong>Tech News:</strong> what is changing in technology, and what it means for everyday work.</li>
        </ul>
        <h2 id="how-we-work" className="scroll-mt-24">How we work</h2>
        <p>
          Every article follows the same process, so readers can judge how
          much to trust it:
        </p>
        <ol>
          <li><strong>Research from official sources first.</strong> We read the tool&apos;s own documentation, pricing and help pages, and check its current free and paid plans and limits before writing.</li>
          <li><strong>Write for real use.</strong> Plain English, practical steps, worked examples, and clear statements of where a tool falls short or a free plan runs out.</li>
          <li><strong>Human editor review.</strong> A human editor reviews every article before publication, checking facts against the official sources and removing anything that cannot be verified.</li>
          <li><strong>Link the evidence.</strong> Articles end with a Sources &amp; Further Reading section linking to the official pages behind the claims, so you can check them yourself.</li>
          <li><strong>Update and correct.</strong> When tools change or a reader reports an error, we correct the article and update its updated date; significant corrections are noted in the article.</li>
        </ol>
        <p>
          We do not publish copied content, invent tests or credentials, or
          present advertising as editorial opinion. The full rules are in our{" "}
          <Link href="/editorial-policy">Editorial Policy</Link>.
        </p>
        <h2 id="editorial-standards" className="scroll-mt-24">Editorial standards</h2>
        <p>
          Articles are written by the{" "}
          <Link href="/author">Tech &amp; AI Tools Hub Editorial Team</Link> and
          reviewed by a human editor before publication. AI tools may help
          with drafting, but nothing is published on AI output alone. Our
          full standards — how we choose topics, check facts, and correct
          mistakes — are set out in our{" "}
          <Link href="/editorial-policy">Editorial Policy</Link>.
        </p>
        <h2 id="what-we-do-not-do" className="scroll-mt-24">What we do not do</h2>
        <p>
          This is a publishing site only. We do not sell products, accounts or
          services, and we do not offer financial advice. Any mention of a tool
          is editorial, not a recommendation to buy it.
        </p>
        <h2 id="the-lab" className="scroll-mt-24">The Lab: free tools</h2>
        <p>
          Alongside the articles, <Link href="/tools">The Lab</Link> offers 10
          free tools we built for readers — including a{" "}
          <Link href="/tools/password-strength">password strength checker</Link>,{" "}
          <Link href="/tools/word-counter">word counter</Link>,{" "}
          <Link href="/tools/qr-code-generator">QR code generator</Link> and{" "}
          <Link href="/tools/ai-cost-calculator">AI subscription cost calculator</Link>.
          They run entirely in your browser: nothing you type or upload is
          sent to us or stored.
        </p>
        <h2 id="check-our-work" className="scroll-mt-24">How to check our work</h2>
        <p>
          You do not have to take our word for anything on this site. Every
          article ends with a Sources &amp; Further Reading section linking to
          the official documentation, pricing or help pages behind its
          claims; prices and free-plan limits are stated as the provider
          publishes them, and where a feature may have changed we say so
          rather than guessing. If you find an error, report it through the{" "}
          <Link href="/contact">contact page</Link> and we will check it
          against the official source and correct confirmed mistakes — the
          full process is in our{" "}
          <Link href="/editorial-policy#corrections-policy">corrections policy</Link>.
        </p>
        <h2 id="start-here" className="scroll-mt-24">Start here: reader essentials</h2>
        <p>New to the site? These are the foundational guides we recommend first:</p>
        <ul>
          <li><Link href="/blog/what-is-artificial-intelligence-beginners-guide">What Is Artificial Intelligence? A Beginner&apos;s Guide</Link></li>
          <li><Link href="/blog/best-free-password-managers-2026">Best Free Password Managers</Link></li>
          <li><Link href="/blog/how-to-set-up-two-factor-authentication-2026">How to Set Up Two-Factor Authentication</Link></li>
          <li><Link href="/blog/chatgpt-vs-claude-vs-gemini-2026">ChatGPT vs Claude vs Gemini</Link></li>
          <li><Link href="/blog/what-is-a-vpn-beginners-guide-2026">What Is a VPN? A Beginner&apos;s Guide</Link></li>
        </ul>
        <h2 id="contact-us" className="scroll-mt-24">Contact us</h2>
        <p>
          Questions, corrections or suggestions for a future guide? Please use
          our <Link href="/contact">contact page</Link>. We read every message.
        </p>
      </div>
      <div className="mt-8 rounded-2xl border border-[#E5E7EB] bg-[#F1F5F9] px-5 py-5 sm:px-6">
        <p className="font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-slate-600">More from Tech &amp; AI Tools Hub</p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/author" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#111827] hover:text-[#2563EB]">About the author</Link>
          <Link href="/editorial-policy" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#111827] hover:text-[#2563EB]">Editorial Policy</Link>
          <Link href="/contact" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#111827] hover:text-[#2563EB]">Contact us</Link>
        </div>
      </div>
    </div>
  );
}
