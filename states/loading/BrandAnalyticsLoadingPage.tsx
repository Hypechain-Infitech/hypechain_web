const block = "rounded bg-[var(--hype-surface2)]";
const card =
  "rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6";

export default function BrandAnalyticsLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading brand analytics"
      className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 motion-safe:animate-pulse md:px-9"
    >
      <div aria-hidden="true" className="mx-auto max-w-[1400px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-3">
            <div className={`${block} h-3 w-28`} />
            <div className={`${block} h-9 w-40`} />
            <div className={`${block} h-4 w-64 max-w-full`} />
          </div>
          <div className={`${block} h-11 w-40`} />
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <div className={`${block} h-11 w-36`} />
          <div className={`${block} h-11 w-48`} />
          <div className={`${block} h-3 w-32`} />
        </div>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className={`${card} space-y-3 !p-5`}>
              <div className={`${block} h-4 w-28`} />
              <div className={`${block} h-9 w-24`} />
              <div className={`${block} h-3 w-32`} />
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className={card}>
            <div className={`${block} h-5 w-40`} />
            <div className={`${block} mt-2 h-3 w-64 max-w-full`} />
            <div className={`${block} mt-7 h-40 w-full`} />
            <div className="mt-4 flex justify-between gap-2">
              {Array.from({ length: 5 }, (_, index) => (
                <div key={index} className={`${block} h-3 w-10`} />
              ))}
            </div>
          </div>
          <div className={card}>
            <div className={`${block} h-5 w-48`} />
            <div className={`${block} mt-2 h-3 w-32`} />
            <div className="mt-7 space-y-5">
              {Array.from({ length: 4 }, (_, index) => (
                <div key={index}>
                  <div className="flex justify-between gap-3">
                    <div className={`${block} h-3 w-24`} />
                    <div className={`${block} h-3 w-12`} />
                  </div>
                  <div className={`${block} mt-2 h-1.5 w-full rounded-full`} />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-9">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className={`${block} h-6 w-56`} />
            <div className={`${block} h-9 w-40`} />
          </div>
          <div className="mt-4 space-y-4 sm:hidden">
            {Array.from({ length: 3 }, (_, index) => (
              <div
                key={index}
                className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4"
              >
                <div className={`${block} h-4 w-36`} />
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {Array.from({ length: 4 }, (_, field) => (
                    <div key={field} className="space-y-2">
                      <div className={`${block} h-3 w-20`} />
                      <div className={`${block} h-4 w-24`} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 hidden overflow-hidden rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] sm:block">
            <div className={`${block} h-12 min-w-[650px]`} />
            {Array.from({ length: 3 }, (_, index) => (
              <div
                key={index}
                className="grid min-w-[650px] grid-cols-5 gap-4 border-t border-[var(--hype-line)] px-5 py-5"
              >
                {Array.from({ length: 5 }, (_, field) => (
                  <div key={field} className={`${block} h-4 w-full max-w-28`} />
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className={`${block} mt-5 h-3 w-full max-w-xl`} />
      </div>
      <span className="sr-only">Loading brand analytics...</span>
    </div>
  );
}
