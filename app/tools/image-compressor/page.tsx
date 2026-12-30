import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/articles";
import ImageCompressor from "@/components/tools/ImageCompressor";

export const metadata: Metadata = {
  title: "Image Compressor — Resize JPG, PNG & WebP, No Upload",
  description:
    "Compress and resize JPG, PNG, and WebP images free in your browser — no upload, no sign-up. Choose quality, max width, and format, then download.",
  alternates: { canonical: `${SITE_URL}/tools/image-compressor` },
  openGraph: {
    title: `Image Compressor — Resize JPG, PNG & WebP, No Upload | ${SITE_NAME}`,
    description:
      "Shrink image file sizes privately in your browser — quality, width, and format controls, with before/after sizes. No upload, no sign-up.",
    url: `${SITE_URL}/tools/image-compressor`,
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
    title: `Image Compressor — Resize JPG, PNG & WebP, No Upload | ${SITE_NAME}`,
    description:
      "Shrink image file sizes privately in your browser — quality, width, and format controls, with before/after sizes. No upload, no sign-up.",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        alt: `${SITE_NAME} — Practical AI Tools, Tech Guides & Reviews`,
      },
    ],
  },
};

const FAQ = [
  {
    question: "Which format should I choose?",
    answer:
      "JPEG for photographs, WebP for the smallest files on modern websites, and PNG when you need transparency or crisp text and logos — though PNG files are usually larger.",
  },
  {
    question: "Will compressing ruin my image?",
    answer:
      "At 80% quality most people cannot see a difference. Very low quality settings can add visible blur and blockiness, so check the preview before downloading, and keep your original file.",
  },
  {
    question: "Should I resize, compress, or both?",
    answer:
      "Both, in that order. First reduce the maximum width to what the destination actually needs — a web page or email rarely needs a 4000px photo — then compress at around 80% quality. Resizing removes pixels you were never going to display, which usually saves more than quality settings alone.",
  },
  {
    question: "What happens to transparency if I choose JPEG?",
    answer:
      "JPEG does not support transparency, so transparent areas are flattened. If your image needs a transparent background — a logo, for example — choose PNG or WebP instead.",
  },
  {
    question: "Is my image uploaded to a server?",
    answer:
      "No. There is no server involved — the compression runs in your browser tab, which is also why it works instantly and why the only limits are the ones that keep your tab responsive: 30 MB and 60 megapixels.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "The Lab", item: `${SITE_URL}/tools` },
    { "@type": "ListItem", position: 3, name: "Image Compressor", item: `${SITE_URL}/tools/image-compressor` },
  ],
};

export default function ImageCompressorPage() {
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
        <span aria-hidden="true" className="text-slate-300">/</span>
        <span className="text-slate-500">Experiment 04</span>
      </p>
      <h1 className="font-display mt-5 text-balance text-4xl font-black leading-[1.05] tracking-tight text-[#111827] sm:text-5xl">
        Image Compressor
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-slate-600">
        Shrink a photo or screenshot before you email it, upload it, or put it on a website.
        Pick the quality, maximum width, and format — and see the before-and-after sizes
        before you download.
      </p>
      <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-slate-600 shadow-sm ring-1 ring-slate-200/80">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
        Last updated: 12 December 2026
      </p>

      <div className="relative mt-10 overflow-hidden rounded-[2rem] bg-white px-5 py-7 pt-8 shadow-[0_24px_55px_-26px_rgba(17,24,39,0.4)] ring-1 ring-slate-200/80 sm:px-9 sm:py-9 sm:pt-10">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400" />
        <ImageCompressor />
      </div>
      <p className="mt-4 flex items-center gap-2.5 px-1 text-[13px] font-medium text-slate-500">
        <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-blue-600 to-violet-500" />
        Runs entirely in your browser — your image is never uploaded anywhere.
      </p>

      <div className="article-body relative mt-8 overflow-hidden rounded-[1.75rem] bg-white px-5 py-7 pt-8 shadow-[0_18px_45px_-24px_rgba(17,24,39,0.35)] ring-1 ring-slate-200/80 sm:px-9 sm:py-9 sm:pt-10">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400" />
        <h2>How this compressor works</h2>
        <p>
          Your browser draws the image onto a canvas at the size you choose, then re-encodes it
          in the format you pick. For JPEG and WebP, the quality setting controls how much
          detail is traded for a smaller file — around 80% usually looks near-identical while
          cutting the size a lot. Reducing the maximum width helps even more: a 4000px phone
          photo rarely needs to stay 4000px wide for email or a web page. Nothing is uploaded —
          the whole process happens on your device, and closing the tab discards everything.
        </p>
        <p>
          Not sure which format to pick? Our guide to{" "}
          <Link href="/blog/jpg-vs-png-vs-webp-which-image-format">JPG vs PNG vs WebP</Link>{" "}
          explains the trade-offs, and if the real problem is a full phone,{" "}
          <Link href="/blog/how-to-free-up-storage-android-iphone-2026">how to free up storage on Android and iPhone</Link>{" "}
          covers the bigger wins. Editing rather than shrinking? See the{" "}
          <Link href="/blog/best-free-photo-editing-apps-beginners-2026">best free photo editing apps for beginners</Link>.
        </p>
        <h2>Frequently asked questions</h2>
        <p>
          <strong>Should I resize, compress, or both?</strong> Both, in that
          order. First reduce the maximum width to what the destination
          actually needs — a web page or email rarely needs a 4000px photo —
          then compress at around 80% quality. Resizing removes pixels you
          were never going to display, which usually saves more than quality
          settings alone.
        </p>
        <p>
          <strong>What happens to transparency if I choose JPEG?</strong> JPEG
          does not support transparency, so transparent areas are flattened.
          If your image needs a transparent background — a logo, for example —
          choose PNG or WebP instead.
        </p>
        <p>
          <strong>Which format should I choose?</strong> JPEG for photographs, WebP for the
          smallest files on modern websites, and PNG when you need transparency or crisp
          text and logos — though PNG files are usually larger.
        </p>
        <p>
          <strong>Will compressing ruin my image?</strong> At 80% quality most people cannot
          see a difference. Very low quality settings can add visible blur and blockiness,
          so check the preview before downloading, and keep your original file.
        </p>
        <p>
          <strong>Is my image uploaded to a server?</strong> No. There is no server involved —
          the compression runs in your browser tab, which is also why it works instantly and
          why the only limits are the ones that keep your tab responsive: 30 MB and 60 megapixels.
        </p>
      </div>
    </div>
  );
}
