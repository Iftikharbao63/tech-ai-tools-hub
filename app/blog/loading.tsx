export default function BlogLoading() {
  return (
    <div
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
      role="status"
      aria-busy="true"
      aria-label="Loading articles"
    >
      <div className="max-w-3xl">
        <div className="h-4 w-32 animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
        <div className="mt-5 h-12 w-3/4 animate-pulse rounded bg-slate-200 motion-reduce:animate-none sm:h-14" />
        <div className="mt-4 h-5 w-full max-w-2xl animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
        <div className="mt-2 h-5 w-2/3 max-w-xl animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
      </div>

      <div className="mt-10 h-12 w-full animate-pulse rounded-full bg-slate-200 motion-reduce:animate-none" />
      <div className="mt-4 flex flex-wrap gap-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-9 w-24 animate-pulse rounded-full bg-slate-200 motion-reduce:animate-none"
          />
        ))}
      </div>

      <div className="mt-6 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/80"
          >
            <div className="aspect-[16/9] animate-pulse bg-slate-200 motion-reduce:animate-none" />
            <div className="p-5">
              <div className="h-4 w-24 animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
              <div className="mt-3 h-6 w-full animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
              <div className="mt-2 h-6 w-4/5 animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
              <div className="mt-4 h-4 w-full animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
              <div className="mt-2 h-4 w-3/5 animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
