import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/articles";
import PasswordStrengthChecker from "@/components/tools/PasswordStrengthChecker";

export const metadata: Metadata = {
  title: "Password Strength Checker — Private, In-Browser Test",
  description:
    "Check how strong a password is, estimate its entropy, and generate a random passphrase. Everything runs in your browser — nothing is sent, stored, or logged.",
  alternates: { canonical: `${SITE_URL}/tools/password-strength` },
  openGraph: {
    title: `Password Strength Checker — Private, In-Browser Test | ${SITE_NAME}`,
    description:
      "Check a password's strength with an honest checklist. It never leaves your browser — nothing is sent, stored, or logged.",
    url: `${SITE_URL}/tools/password-strength`,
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
    title: `Password Strength Checker — Private, In-Browser Test | ${SITE_NAME}`,
    description: "Check a password's strength with an honest checklist. It never leaves your browser — nothing is sent, stored, or logged.",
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
    question: "Is it safe to type my real password here?",
    answer:
      "Yes — the check happens only in your browser, and this page makes no network requests with your input. Still, the safest habit is to test a password with the same shape as yours (same length and character mix) rather than the exact one you use somewhere important.",
  },
  {
    question: "What makes a password strong?",
    answer:
      "Length first, then variety, then unpredictability. A passphrase made of several randomly chosen words is easier to remember than a short password with a symbol swapped in. Avoid names, dates, and anything on a common-password list.",
  },
  {
    question: "Can I reuse a strong password on several accounts?",
    answer:
      "No. Strength does not protect a reused password: if one site leaks it, attackers try it everywhere else. Use a different password for every important account, turn on two-factor authentication where it is offered, and let a password manager remember them for you.",
  },
  {
    question: "Why does my long password still score badly?",
    answer:
      "Usually because it is a common password or a predictable pattern — “password12345678” is long, but it is also one of the first things an attacker tries. The checklist above shows exactly which rule failed.",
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
    { "@type": "ListItem", position: 3, name: "Password Strength Checker", item: `${SITE_URL}/tools/password-strength` },
  ],
};

export default function PasswordStrengthPage() {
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
        <span className="text-slate-500">Experiment 02</span>
      </p>
      <h1 className="font-display mt-5 text-balance text-4xl font-black leading-[1.05] tracking-tight text-[#111827] sm:text-5xl">
        Password Strength Checker
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-slate-600">
        A strong password is long, varied, and not something anyone else would guess. Type one below and get an
        honest score — with a checklist showing exactly what to improve.
      </p>
      <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-slate-600 shadow-sm ring-1 ring-slate-200/80">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
        Last updated: 12 December 2026 · Private by design
      </p>

      <div className="relative mt-10 overflow-hidden rounded-[2rem] bg-white px-5 py-7 pt-8 shadow-[0_24px_55px_-26px_rgba(17,24,39,0.4)] ring-1 ring-slate-200/80 sm:px-9 sm:py-9 sm:pt-10">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400" />
        <PasswordStrengthChecker />
      </div>
      <p className="mt-4 flex items-center gap-2.5 px-1 text-[13px] font-medium text-slate-500">
        <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-blue-600 to-violet-500" />
        Runs entirely in your browser — nothing you type leaves this tab.
      </p>

      <div className="article-body relative mt-8 overflow-hidden rounded-[1.75rem] bg-white px-5 py-7 pt-8 shadow-[0_18px_45px_-24px_rgba(17,24,39,0.35)] ring-1 ring-slate-200/80 sm:px-9 sm:py-9 sm:pt-10">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#111827] via-[#2563eb] to-violet-400" />
        <h2>How this checker works</h2>
        <p>
          Your password is checked only in your browser tab. There is no network request, no storage, and no log
          — close the tab and it is gone. The score is an explainable checklist: length counts most, then using
          all four character types (lowercase, uppercase, numbers, symbols), minus deductions for common passwords
          and obvious patterns like “123” or “qwerty”. The entropy figure is an upper-bound estimate based on
          length and character set, while the crack-time figure assumes an offline attack at 10 billion guesses per
          second; both are explained next to the numbers. The passphrase generator uses your browser&apos;s
          cryptographic random generator and also stores nothing.
        </p>
        <p>
          No checker can prove a password is safe. A strong password is one layer; turn on{" "}
          <Link href="/blog/how-to-set-up-two-factor-authentication-2026">two-factor authentication</Link>{" "}
          wherever it is offered, use a different password for every important account, and consider
          a password manager — our guide to the{" "}
          <Link href="/blog/best-free-password-managers-2026">best free password managers</Link> explains how
          they work.
        </p>
        <h2>Frequently asked questions</h2>
        <p>
          <strong>Can I reuse a strong password on several accounts?</strong> No.
          Strength does not protect a reused password: if one site leaks it,
          attackers try it everywhere else. Use a different password for every
          important account, turn on two-factor authentication where it is
          offered, and let a password manager remember them for you.
        </p>
        <p>
          <strong>Is it safe to type my real password here?</strong> Yes — the check happens only in your
          browser, and this page makes no network requests with your input. Still, the safest habit is to test a
          password with the same shape as yours (same length and character mix) rather than the exact one you use
          somewhere important.
        </p>
        <p>
          <strong>What makes a password strong?</strong> Length first, then variety, then unpredictability. A
          passphrase made of several randomly chosen words is easier to remember than a short password with a symbol
          swapped in. Avoid names, dates, and anything on a common-password list.
        </p>
        <p>
          <strong>Why does my long password still score badly?</strong> Usually because it is a common password
          or a predictable pattern — “password12345678” is long, but it is also one of the first things an
          attacker tries. The checklist above shows exactly which rule failed.
        </p>
      </div>
    </div>
  );
}
