"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      <p className="flex items-center gap-2.5 font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-blue-700">
        <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-blue-600" />
        Something went wrong
        <span
          aria-hidden="true"
          className="h-px w-10 bg-gradient-to-r from-blue-600 to-violet-400"
        />
      </p>
      <h1 className="font-display mt-5 text-5xl font-black leading-[1.02] tracking-tight text-[#111827] sm:text-6xl">
        That didn&apos;t load.
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
        An unexpected error stopped this page from loading. Trying again
        usually fixes it — if it keeps happening, head back to the homepage
        and pick a guide from there.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex min-h-10 items-center rounded-full bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex min-h-10 items-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#111827] shadow-sm ring-1 ring-slate-200 transition hover:ring-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Go to homepage
        </Link>
      </div>
    </div>
  );
}
