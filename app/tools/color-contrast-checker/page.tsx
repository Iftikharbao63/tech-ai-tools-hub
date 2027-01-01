import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/articles";
import ColorContrastChecker from "@/components/tools/ColorContrastChecker";

export const metadata: Metadata = {
  title: "Color Contrast Checker — WCAG AA/AAA Ratio Calculator",
  description:
    "Check text and background colours against WCAG AA and AAA contrast ratios, preview them live, and get the nearest passing shade. Runs in your browser.",
  alternates: { canonical: `${SITE_URL}/tools/color-contrast-checker` },
  openGraph: {
    title: `Color Contrast Checker — WCAG AA/AAA Ratio Calculator | ${SITE_NAME}`,
    description:
      "Check text and background colours against WCAG AA and AAA contrast ratios, preview them live, and get the nearest passing shade.",
    url: `${SITE_URL}/tools/color-contrast-checker`,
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
    title: `Color Contrast Checker — WCAG AA/AAA Ratio Calculator | ${SITE_NAME}`,
    description:
      "Check text and background colours against WCAG AA and AAA contrast ratios, preview them live, and get the nearest passing shade.",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        alt: `${SITE_NAME} — Practical AI Tools, Tech Guides & Reviews`,
      },
    ],
  },
};

const FAQS = [
  {
    question: "What contrast ratio do I actually need?",
    answer:
      "For normal body text, WCAG AA asks for at least 4.5 : 1 and AAA asks for 7 : 1. Large text — roughly 24px and up, or 18.66px bold — needs 3 : 1 for AA and 4.5 : 1 for AAA. AA is the level most websites and accessibility laws aim for; AAA is a stricter, optional target that is hard to reach with colourful brand palettes.",
  },
  {
    question: "How is the contrast ratio calculated?",
    answer:
      "Each colour's relative luminance is worked out from its red, green, and blue channels: every channel is linearised to undo sRGB gamma, then combined as L = 0.2126R + 0.7152G + 0.0722B, because human eyes are most sensitive to green. The ratio is (lighter luminance + 0.05) divided by (darker luminance + 0.05). Pure black on pure white gives the maximum, 21 : 1; identical colours give 1 : 1.",
  },
  {
    question: "My brand colour fails AA. Do I have to abandon it?",
    answer:
      "Usually not. Small shifts in lightness often fix a failing pair while keeping the same hue — that is what the nearest-passing-shade suggestion above does. You can also keep the brand colour for large headings, buttons with bold labels, or decorative elements, and use a darker or lighter relative of it for body text.",
  },
  {
    question: "Does passing WCAG guarantee everyone can read my text?",
    answer:
      "No. The ratio measures brightness difference only. It does not account for colour-vision deficiency (where some hues become hard to tell apart), tiny font sizes, thin font weights, glare, or low-quality screens. Passing AA is a solid, testable baseline — then still check real text at real sizes, like the live preview above, and avoid using colour alone to carry meaning.",
  },
  {
    question: "Is anything I enter here sent anywhere?",
    answer:
      "No. The checker runs entirely in your browser tab: there is no network request, no storage, and no log. The colour values exist only on this page until you close it.",
  },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "The Lab", item: `${SITE_URL}/tools` },
    {
      "@type": "ListItem",
      position: 3,
      name: "Color Contrast Checker",
      item: `${SITE_URL}/tools/color-contrast-checker`,
    },
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function ColorContrastCheckerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <p className="flex flex-wrap items-center gap-2.5 font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-700">
        <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-blue-600" />
        <Link href="/tools" className="inline-flex min-h-[44px] items-center rounded transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">The Lab</Link>
        <span aria-hidden="true" className="text-slate-500">/</span>
        <span className="text-slate-500">Experiment 08</span>
      </p>
      <h1 className="font-display mt-5 text-balance text-4xl font-black leading-[1.05] tracking-tight text-[#111827] sm:text-5xl">
        Color Contrast Checker
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-slate-600">
        Pale grey text on white looks elegant in a design mockup and unreadable on a phone in daylight. Pick a
        text colour and a background below to see their WCAG contrast ratio, whether they pass AA and AAA, and —
        if they fail — the nearest shade that passes.
      </p>
      <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-slate-600 shadow-sm ring-1 ring-slate-200/80">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
        Last updated: 15 December 2026 · Private by design
      </p>

      <div className="relative mt-10 overflow-hidden rounded-[2rem] bg-white px-5 py-7 pt-8 shadow-[0_24px_55px_-26px_rgba(17,24,39,0.4)] ring-1 ring-slate-200/80 sm:px-9 sm:py-9 sm:pt-10">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400" />
        <ColorContrastChecker />
      </div>
      <p className="mt-4 flex items-center gap-2.5 px-1 text-[13px] font-medium text-slate-500">
        <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-blue-600 to-violet-500" />
        Runs entirely in your browser — nothing you enter leaves this tab.
      </p>

      <div className="article-body relative mt-8 overflow-hidden rounded-[1.75rem] bg-white px-5 py-7 pt-8 shadow-[0_18px_45px_-24px_rgba(17,24,39,0.35)] ring-1 ring-slate-200/80 sm:px-9 sm:py-9 sm:pt-10">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400" />
        <h2>How this checker works</h2>
        <p>
          The Web Content Accessibility Guidelines (WCAG) define contrast from relative luminance — roughly, how
          bright a colour appears to human eyes. Each colour&apos;s red, green, and blue channels are linearised
          to undo sRGB gamma, then combined as L = 0.2126R + 0.7152G + 0.0722B, weighting green most because
          eyes are most sensitive to it. The contrast ratio is (lighter luminance + 0.05) ÷ (darker luminance +
          0.05), which runs from 1 : 1 for identical colours to 21 : 1 for black on white. This tool applies
          that formula exactly, in your browser, and compares the result with the four WCAG thresholds: AA needs
          4.5 : 1 for normal text and 3 : 1 for large text; AAA needs 7 : 1 and 4.5 : 1.
        </p>
        <p>
          When a pair fails AA, the suggestion darkens or lightens the text colour in small steps — keeping the
          same hue — until it passes, then shows the closest shade that works. That is a starting point, not a
          design verdict: the formula only measures brightness difference, so it says nothing about whether two
          colours look good together or remain distinguishable for readers with colour-vision deficiency. Always
          judge the live preview at real text sizes too.
        </p>
        <p>
          For the plain-English version — what the ratios mean, which
          thresholds apply to your text, and how to fix a failing pair —
          read our guide to{" "}
          <Link href="/blog/what-is-colour-contrast-readable-text-guide">colour contrast and readable text</Link>.
          Colour choices sit alongside the rest of your visual toolkit. If you are editing images for a page, our
          guide to the{" "}
          <Link href="/blog/best-free-photo-editing-apps-beginners-2026">best free photo editing apps for beginners</Link>{" "}
          covers tools that let you sample and adjust colours, and{" "}
          <Link href="/blog/ai-image-generators-compared-free-tools-that-work">AI image generators compared</Link>{" "}
          is worth a read before generating artwork whose text still needs to stay readable. For another
          readability experiment, try the <Link href="/tools/reading-time">Reading Time Calculator</Link> in the
          Lab.
        </p>
        <h2>Frequently Asked Questions</h2>
        {FAQS.map((faq) => (
          <div key={faq.question}>
            <h3>{faq.question}</h3>
            <p>{faq.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
