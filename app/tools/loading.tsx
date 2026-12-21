export default function ToolsLoading() {
  return (
    <div
      className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16"
      role="status"
      aria-busy="true"
      aria-label="Loading The Lab"
    >
      <div className="h-4 w-44 animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
      <div className="mt-5 h-14 w-56 animate-pulse rounded bg-slate-200 motion-reduce:animate-none sm:h-16" />
      <div className="mt-5 h-5 w-full animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
      <div className="mt-2 h-5 w-4/5 animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
      <div className="mt-5 h-8 w-52 animate-pulse rounded-full bg-slate-200 motion-reduce:animate-none" />

      <div className="mt-10 h-12 w-full animate-pulse rounded-full bg-slate-200 motion-reduce:animate-none" />
      <div className="mt-4 flex flex-wrap gap-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="h-9 w-28 animate-pulse rounded-full bg-slate-200 motion-reduce:animate-none"
          />
        ))}
      </div>

      <div className="mt-6 space-y-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200/80"
          >
            <div className="h-4 w-24 animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
            <div className="mt-3 h-6 w-2/3 animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
            <div className="mt-2 h-4 w-full animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
          </div>
        ))}
      </div>
    </div>
  );
}
