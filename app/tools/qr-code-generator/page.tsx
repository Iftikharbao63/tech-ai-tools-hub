import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/articles";
import QrCodeGenerator from "@/components/tools/QrCodeGenerator";

export const metadata: Metadata = {
  title: "QR Code Generator — Free, No Sign-Up",
  description:
    "Make QR codes for links, Wi-Fi, email, and phone numbers. Free, no sign-up, no expiry — generated entirely in your browser, nothing is uploaded.",
  alternates: { canonical: `${SITE_URL}/tools/qr-code-generator` },
  openGraph: {
    title: `QR Code Generator | ${SITE_NAME}`,
    description:
      "Make QR codes for links, Wi-Fi, email, and phone numbers. Free and private — generated entirely in your browser.",
    url: `${SITE_URL}/tools/qr-code-generator`,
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
    title: `QR Code Generator | ${SITE_NAME}`,
    description:
      "Make QR codes for links, Wi-Fi, email, and phone numbers. Free and private — generated entirely in your browser.",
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
    question: "Is this QR code generator really free?",
    answer:
      "Yes. There is no sign-up, no watermark, and no scan limit. The code is drawn in your browser and the content is baked directly into the pattern, so it never expires and there is nothing for anyone to switch off later.",
  },
  {
    question: "Is my Wi-Fi password safe if I make a Wi-Fi QR code?",
    answer:
      "The password never leaves your browser while you create the code — nothing is uploaded or stored. But the finished QR code itself contains the password in readable form, because that is how phones join the network. Anyone who can scan or photograph the code can join, so only share it with people you would give the password to.",
  },
  {
    question: "Why won't my QR code scan?",
    answer:
      "The usual causes are low contrast between the code and its background, printing it too small, or cropping the white border around it. Keep the code dark on a light background, leave the quiet border intact, and print at least 2–3 cm wide for close-range scanning. This tool warns you when your colour choices are too low-contrast to scan reliably.",
  },
  {
    question: "What does error correction mean?",
    answer:
      "Error correction lets a QR code keep working when part of it is damaged, dirty, or covered. Level L tolerates about 7% damage and makes the simplest code; level H tolerates about 30% but produces a denser pattern. Medium (M) is a sensible default, and higher levels are worth it for codes printed outdoors or on packaging.",
  },
  {
    question: "How much text can a QR code hold?",
    answer:
      "A QR code can hold at most a few thousand characters, and less at higher error-correction levels. Short links and short messages scan fastest and most reliably. If your content is too long, this tool tells you instead of producing a broken code — shorten the text or pick a lower error-correction level.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "The Lab", item: `${SITE_URL}/tools` },
    { "@type": "ListItem", position: 3, name: "QR Code Generator", item: `${SITE_URL}/tools/qr-code-generator` },
  ],
};

export default function QrCodeGeneratorPage() {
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <p className="flex flex-wrap items-center gap-2.5 font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-700">
        <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-blue-600" />
        <Link href="/tools" className="inline-flex min-h-[44px] items-center rounded transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">The Lab</Link>
        <span aria-hidden="true" className="text-slate-500">/</span>
        <span className="text-slate-500">Experiment 06</span>
      </p>
      <h1 className="font-display mt-5 text-balance text-4xl font-black leading-[1.05] tracking-tight text-[#111827] sm:text-5xl">
        QR Code Generator
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-slate-600">
        Turn a link, your Wi-Fi details, an email, or a phone number into a QR code you can download and print.
        Free, no sign-up, and the code never expires — because it is generated entirely in your browser.
      </p>
      <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-slate-600 shadow-sm ring-1 ring-slate-200/80">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
        Last updated: 15 December 2026 · Private by design
      </p>

      <div className="relative mt-10 overflow-hidden rounded-[2rem] bg-white px-5 py-7 pt-8 shadow-[0_24px_55px_-26px_rgba(17,24,39,0.4)] ring-1 ring-slate-200/80 sm:px-9 sm:py-9 sm:pt-10">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400" />
        <QrCodeGenerator />
      </div>
      <p className="mt-4 flex items-center gap-2.5 px-1 text-[13px] font-medium text-slate-500">
        <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-blue-600 to-violet-500" />
        Runs entirely in your browser — nothing you type leaves this tab.
      </p>

      <div className="article-body relative mt-8 overflow-hidden rounded-[1.75rem] bg-white px-5 py-7 pt-8 shadow-[0_18px_45px_-24px_rgba(17,24,39,0.35)] ring-1 ring-slate-200/80 sm:px-9 sm:py-9 sm:pt-10">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400" />
        <h2>How this generator works</h2>
        <p>
          Pick a content type, fill in the fields, and the QR code updates live. The pattern is drawn locally in
          your browser tab — there is no upload, no account, and no tracking of scans. That also means the code is
          a <strong>static</strong> QR code: the link or text is encoded directly in the pattern, so it keeps
          working forever and cannot be redirected or switched off by a third-party service. The trade-off is that
          you cannot edit where it points after printing, and you get no scan statistics.
        </p>
        <p>
          For Wi-Fi codes, the network name and password are encoded in the standard format phones understand, so
          guests can join without typing a long password. If your network itself is struggling, our guide on{" "}
          <Link href="/blog/how-to-improve-home-wifi-speed-2026">how to improve home Wi-Fi speed</Link> covers
          placement, channels, and the settings that actually matter. And because a printed Wi-Fi code is only as
          safe as the password inside it, pair it with a strong one — the{" "}
          <Link href="/tools/password-strength">Password Strength Checker</Link> in The Lab can test it, and our{" "}
          <Link href="/blog/how-to-set-up-two-factor-authentication-2026">two-factor authentication guide</Link>{" "}
          shows how to protect the accounts behind it.
        </p>
        <h2>Privacy note</h2>
        <p>
          Everything on this page happens in your browser. Your link, Wi-Fi password, email address, and phone
          number are never sent to a server, stored, or logged — close the tab and they are gone. Just remember
          the finished code contains that information in readable form, so share the image only with people who
          should have it.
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
