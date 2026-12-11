const block = "rounded bg-[var(--hype-surface2)]";
const card =
  "rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5";

export default function BrandStoreLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading store overview"
      className="min-h-screen bg-[var(--hype-bg)] px-4 py-7 motion-safe:animate-pulse sm:px-8 lg:px-12"
    >
      <div aria-hidden="true" className="mx-auto max-w-[1400px]">
        <div className="flex flex-wrap justify-between gap-4">
          <div className="space-y-2">
            <div className={`${block} h-8 w-48`} />
            <div className={`${block} h-4 w-36`} />
          </div>
          <div className="flex gap-3">
            <div className={`${block} h-10 w-32`} />
            <div className={`${block} h-10 w-24`} />
          </div>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className={card}>
              <div className="flex justify-between">
                <div className={`${block} h-10 w-10`} />
                <div className={`${block} h-7 w-20`} />
              </div>
              <div className={`${block} mt-5 h-8 w-24`} />
              <div className={`${block} mt-2 h-4 w-28`} />
              <div className={`${block} mt-2 h-3 w-36`} />
            </div>
          ))}
        </div>
        <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(220px,1fr)]">
          <div className={`${card} min-w-0`}>
            <div className={`${block} h-6 w-40`} />
            <div className={`${block} mt-3 h-3 w-56`} />
            <div className={`${block} mt-6 h-56 w-full`} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {Array.from({ length: 2 }, (_, index) => (
              <div key={index} className={card}>
                <div className={`${block} h-10 w-10`} />
                <div className={`${block} mt-5 h-9 w-20`} />
                <div className={`${block} mt-2 h-4 w-28`} />
                <div className={`${block} mt-2 h-3 w-32`} />
              </div>
            ))}
          </div>
        </div>
        <div className={`${card} mt-5`}>
          <div className="flex justify-between gap-4">
            <div className={`${block} h-5 w-32`} />
            <div className={`${block} h-9 w-20`} />
          </div>
          <div className="mt-5 space-y-4 sm:hidden">
            {Array.from({ length: 3 }, (_, index) => (
              <div
                key={index}
                className="space-y-3 rounded-lg border border-[var(--hype-line)] p-4"
              >
                <div className={`${block} h-4 w-32`} />
                <div className={`${block} h-4 w-full`} />
              </div>
            ))}
          </div>
          <div className="mt-5 hidden overflow-hidden sm:block">
            {Array.from({ length: 4 }, (_, index) => (
              <div
                key={index}
                className="grid min-w-[500px] grid-cols-4 gap-4 border-t border-[var(--hype-line)] py-4"
              >
                {Array.from({ length: 4 }, (_, field) => (
                  <div key={field} className={`${block} h-4 w-full max-w-28`} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <span className="sr-only">Loading store overview...</span>
    </div>
  );
}
