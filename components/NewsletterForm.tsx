"use client";

/**
 * Newsletter — coming soon.
 *
 * There is no newsletter service connected to this site yet, so this
 * component deliberately collects no email address and shows no
 * subscription confirmation. When a newsletter service is added, replace
 * this placeholder with a real subscription form.
 */
export function NewsletterForm() {
  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-[#F1F5F9] px-5 py-5 sm:px-6">
      <p className="flex items-center gap-2 text-sm font-bold text-[#111827]">
        <span className="h-2 w-2 rounded-full bg-[#2563EB]" aria-hidden="true" />
        Newsletter — coming soon
      </p>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        We are working on a short weekly roundup of our newest AI and tech
        guides. It is not available yet, so we are not collecting email
        addresses for it. Please check back soon.
      </p>
    </div>
  );
}
