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
    <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-4">
      <p className="text-sm font-bold text-slate-900">
        Newsletter — coming soon
      </p>
      <p className="mt-1 text-sm leading-relaxed text-slate-600">
        We are working on a short weekly roundup of our newest AI and tech
        guides. It is not available yet, so we are not collecting email
        addresses for it. Please check back soon.
      </p>
    </div>
  );
}
