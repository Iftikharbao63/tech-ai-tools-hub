import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/articles";
import PasswordStrengthChecker from "@/components/tools/PasswordStrengthChecker";

export const metadata: Metadata = {
  title: "Password Strength Checker",
  description:
    "Check how strong a password is, with a clear checklist of what to fix. Checked only in your browser — your password is never sent, stored, or logged.",
  alternates: { canonical: `${SITE_URL}/tools/password-strength` },
  openGraph: {
    title: `Password Strength Checker | ${SITE_NAME}`,
    description:
      "Check a password's strength with an honest checklist. It never leaves your browser — nothing is sent, stored, or logged.",
    url: `${SITE_URL}/tools/password-strength`,
    type: "website",
  },
};

export default function PasswordStrengthPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2563EB]">
        <Link href="/tools" className="hover:underline">The Lab</Link> · Experiment 02
      </p>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
        Password Strength Checker
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-600">
        A strong password is long, varied, and not something anyone else would guess. Type one below and get an
        honest score — with a checklist showing exactly what to improve.
      </p>
      <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-xs font-semibold text-slate-600 shadow-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
        Last updated: 11 December 2026 · Private by design
      </p>

      <div className="mt-8 rounded-2xl border border-[#E5E7EB] bg-white px-5 py-6 shadow-sm sm:px-8 sm:py-8">
        <PasswordStrengthChecker />
      </div>

      <div className="article-body mt-8 rounded-2xl border border-[#E5E7EB] bg-white px-5 py-6 shadow-sm sm:px-8 sm:py-8">
        <h2>How this checker works</h2>
        <p>
          Your password is checked only in your browser tab. There is no network request, no storage, and no log
          — close the tab and it is gone. The score is an explainable checklist: length counts most, then using
          all four character types (lowercase, uppercase, numbers, symbols), minus deductions for common passwords
          and obvious patterns like “123” or “qwerty”. The crack-time figure is a rough estimate that assumes an
          offline attack at 10 billion guesses per second, and the page says so next to the number.
        </p>
        <p>
          No checker can prove a password is safe. A strong password is one layer; turn on two-factor
          authentication wherever it is offered, use a different password for every important account, and consider
          a password manager — our guide to the{" "}
          <Link href="/blog/best-free-password-managers-2026">best free password managers</Link> explains how
          they work.
        </p>
        <h2>Frequently asked questions</h2>
        <p>
          <strong>Is it safe to type my real password here?</strong> Yes — the check happens only in your
          browser, and this page makes no network requests with your input. Still, the safest habit is to test a
          password with the same shape as yours (same length and character mix) rather than the exact one you use
          somewhere important.
        </p>
        <p>
          <strong>What makes a password strong?</strong> Length first, then variety, then unpredictability. A
          16-character password made of random words beats a short one with a symbol swapped in. Avoid names,
          dates, and anything on a common-password list.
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
