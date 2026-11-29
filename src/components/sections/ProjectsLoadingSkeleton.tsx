export function ProjectsLoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {[1, 2].map((i) => (
        <div
          key={i}
          className="animate-pulse rounded-2xl border border-white/10 bg-[#0E1626]/80 p-6 sm:p-7 shadow-xl"
        >
          <div className="flex items-center justify-between">
            <div className="h-3.5 w-24 rounded bg-white/10" />
            <div className="h-3.5 w-20 rounded bg-white/5" />
          </div>
          <div className="mt-4 h-7 w-3/4 rounded bg-white/10" />
          <div className="mt-3 space-y-2">
            <div className="h-3.5 w-full rounded bg-white/5" />
            <div className="h-3.5 w-5/6 rounded bg-white/5" />
          </div>
          <div className="mt-5 h-10 w-full rounded-xl bg-white/5" />
          <div className="mt-4 flex gap-2">
            <div className="h-5 w-16 rounded bg-white/10" />
            <div className="h-5 w-14 rounded bg-white/10" />
            <div className="h-5 w-20 rounded bg-white/10" />
          </div>
          <div className="mt-6 flex justify-between border-t border-white/10 pt-4">
            <div className="h-4 w-28 rounded bg-white/10" />
            <div className="h-4 w-12 rounded bg-white/10" />
          </div>
        </div>
      ))}
    </div>
  );
}
