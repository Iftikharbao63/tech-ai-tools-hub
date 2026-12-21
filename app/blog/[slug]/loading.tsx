export default function ArticleLoading() {
  return (
    <div
      className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16"
      role="status"
      aria-busy="true"
      aria-label="Loading article"
    >
      <div className="h-9 w-72 max-w-full animate-pulse rounded-full bg-slate-200 motion-reduce:animate-none" />

      <div className="mt-10">
        <div className="h-4 w-40 animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
        <div className="mt-6 h-12 w-full animate-pulse rounded bg-slate-200 motion-reduce:animate-none sm:h-14" />
        <div className="mt-3 h-12 w-3/4 animate-pulse rounded bg-slate-200 motion-reduce:animate-none sm:h-14" />
      </div>

      <div className="mt-8 overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#111827] via-[#13233f] to-[#2a1e4f] p-6 shadow-[0_24px_50px_-24px_rgba(17,24,39,0.55)] ring-1 ring-white/10 sm:p-8">
        <div className="h-4 w-28 animate-pulse rounded bg-white/20 motion-reduce:animate-none" />
        <div className="mt-4 h-6 w-full animate-pulse rounded bg-white/20 motion-reduce:animate-none" />
        <div className="mt-2 h-6 w-5/6 animate-pulse rounded bg-white/20 motion-reduce:animate-none" />
        <div className="mt-2 h-6 w-2/3 animate-pulse rounded bg-white/20 motion-reduce:animate-none" />
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-9 gap-y-5 border-y border-slate-200/80 py-6">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 animate-pulse rounded-full bg-slate-200 motion-reduce:animate-none" />
          <div>
            <div className="h-4 w-32 animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
            <div className="mt-2 h-4 w-24 animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
          </div>
        </div>
        <div className="h-4 w-40 animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
      </div>

      <div className="mt-8 aspect-[16/9] w-full animate-pulse rounded-2xl bg-slate-200 motion-reduce:animate-none" />

      <div className="mt-10 space-y-3">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className={`h-5 animate-pulse rounded bg-slate-200 motion-reduce:animate-none ${
              i % 4 === 3 ? "w-3/5" : "w-full"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
