const block = "rounded bg-[var(--hype-surface2)]";
const card =
  "rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6";

export default function CreatorPerformanceLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading performance"
      className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 motion-safe:animate-pulse md:px-9"
    >
      <div aria-hidden="true" className="mx-auto max-w-[1400px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-3">
            <div className={`${block} h-3 w-24`} />
            <div className={`${block} h-9 w-96 max-w-full`} />
            <div className={`${block} h-4 w-56`} />
          </div>
          <div className="flex flex-wrap gap-3">
            <div className={`${block} h-11 w-56`} />
            <div className={`${block} h-11 w-36`} />
          </div>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className={`${card} space-y-3 !p-5`}>
              <div className={`${block} h-3 w-24`} />
              <div className={`${block} h-9 w-28`} />
              <div className={`${block} h-3 w-32`} />
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className={card}>
            <div className={`${block} h-6 w-64 max-w-full`} />
            <div className={`${block} mt-2 h-3 w-36`} />
            <div className="mt-8 flex h-40 items-end gap-2 border-b border-[var(--hype-line)]">
              {[30, 45, 35, 55, 50, 65, 58, 75, 67, 85, 78, 100].map(
                (height, index) => (
                  <div
                    key={index}
                    className={`${block} min-w-0 flex-1 rounded-t`}
                    style={{ height: `${height}%` }}
                  />
                ),
              )}
            </div>
            <div className="mt-3 flex justify-between">
              {Array.from({ length: 4 }, (_, index) => (
                <div key={index} className={`${block} h-3 w-12`} />
              ))}
            </div>
          </div>
          <div className={card}>
            <div className={`${block} h-6 w-48`} />
            <div className="mt-8 space-y-5">
              {Array.from({ length: 4 }, (_, index) => (
                <div key={index}>
                  <div className="flex justify-between">
                    <div className={`${block} h-4 w-28`} />
                    <div className={`${block} h-4 w-12`} />
                  </div>
                  <div className={`${block} mt-2 h-1.5 w-full rounded-full`} />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-10">
          <div className={`${block} h-6 w-48`} />
          <div className="mt-4 space-y-4 sm:hidden">
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className={`${card} !p-4`}>
                <div className={`${block} h-4 w-36`} />
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {Array.from({ length: 3 }, (_, field) => (
                    <div key={field} className="space-y-2">
                      <div className={`${block} h-3 w-20`} />
                      <div className={`${block} h-4 w-24`} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className={`${card} mt-4 hidden overflow-hidden !p-0 sm:block`}>
            <div className={`${block} h-12 min-w-[650px]`} />
            {Array.from({ length: 3 }, (_, index) => (
              <div
                key={index}
                className="grid min-w-[650px] grid-cols-4 gap-4 px-5 py-6"
              >
                {Array.from({ length: 4 }, (_, field) => (
                  <div key={field} className={`${block} h-4 w-full max-w-28`} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <span className="sr-only">Loading performance...</span>
    </div>
  );
}
