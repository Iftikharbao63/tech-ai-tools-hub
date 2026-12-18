"use client";

/**
 * Newsletter — coming soon.
 *
 * There is no newsletter service connected to this site yet, so this
 * component deliberately collects no email address and shows no
 * subscription confirmation. When a newsletter service is added, replace
 * this placeholder with a real subscription form.
 *
 * Variants: "dark" (default — both current placements, the homepage and
 * article newsletter panels, sit on deep navy, so the card is dark
 * glass) and "light" for milky-white surfaces.
 */
export function NewsletterForm({
  variant = "dark",
}: {
  variant?: "light" | "dark";
}) {
  if (variant === "light") {
    return (
      <div className="rounded-2xl border border-[#E5E7EB] bg-[#F1F5F9] px-5 py-5 sm:px-6">
        <p className="flex items-center gap-2 text-sm font-bold text-[#111827]">
          <span className="h-2 w-2 rounded-full bg-[#2563EB]" aria-hidden="true" />
          Newsletter — coming soon
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          We are working on a short weekly roundup of our newest AI and tech
          guides. It is not available yet, so we are not collecting email
          addresses for it. Until then, you can follow every new guide with
          our free RSS feed — no account needed.
        </p>
        <a
          href="/feed.xml"
          className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-bold text-blue-700 transition hover:border-blue-400 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 motion-reduce:transition-none"
        >
          Follow via RSS <span aria-hidden="true">→</span>
        </a>
      </div>
    );
  }
  return (
    <div className="rounded-2xl bg-white/[0.06] px-5 py-5 ring-1 ring-inset ring-white/15 backdrop-blur-sm sm:px-6">
      <p className="flex items-center gap-2 text-sm font-bold text-white">
        <span className="h-2 w-2 rounded-full bg-blue-400" aria-hidden="true" />
        Newsletter — coming soon
      </p>
      <p className="mt-2 text-sm leading-relaxed text-slate-300">
        We are working on a short weekly roundup of our newest AI and tech
        guides. It is not available yet, so we are not collecting email
        addresses for it. Until then, you can follow every new guide with
        our free RSS feed — no account needed.
      </p>
      <a
        href="/feed.xml"
        className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-bold text-white transition hover:border-blue-300 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] motion-reduce:transition-none"
      >
        Follow via RSS <span aria-hidden="true">→</span>
      </a>
    </div>
  );
}
