const block = "rounded bg-[var(--hype-surface2)]";

export default function CreatorDiscoverLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading campaign discovery"
      className="mx-auto min-h-screen w-full max-w-[1500px] p-5 motion-safe:animate-pulse md:p-8"
    >
      <div aria-hidden="true">
        <div className="space-y-3">
          <div className={`${block} h-3 w-24`} />
          <div className={`${block} h-9 w-96 max-w-full`} />
          <div className={`${block} h-4 w-56`} />
        </div>
        <div className="mt-8 flex flex-wrap items-end gap-4">
          <div className="min-w-0 flex-1 basis-72 space-y-2">
            <div className={`${block} h-4 w-36`} />
            <div className={`${block} h-12 w-full`} />
          </div>
          <div className={`${block} h-12 min-w-40 flex-1 lg:flex-none`} />
          <div className={`${block} h-12 min-w-40 flex-1 lg:flex-none`} />
        </div>
        <div className={`${block} mb-5 mt-7 h-4 w-40`} />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <div
              key={index}
              className="flex flex-col overflow-hidden rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)]"
            >
              <div className="flex min-h-[164px] flex-col justify-between rounded-lg bg-[var(--hype-soft)] p-6">
                <div className="h-3 w-24 rounded bg-[var(--hype-surface)]" />
                <div className="h-9 w-48 max-w-full rounded bg-[var(--hype-surface)]" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className={`${block} h-3 w-36`} />
                <div className={`${block} mt-4 h-6 w-40`} />
                <div className={`${block} mt-2 h-4 w-full`} />
                <div className={`${block} mt-2 h-4 w-3/4`} />
                <div className={`${block} mt-10 h-6 w-32`} />
                <div className={`${block} mt-3 h-3 w-36`} />
                <div className={`${block} mt-7 h-11 w-full`} />
              </div>
            </div>
          ))}
        </div>
        <div className={`${block} mt-8 h-3 w-full max-w-xl`} />
      </div>
      <span className="sr-only">Loading campaign discovery...</span>
    </div>
  );
}
