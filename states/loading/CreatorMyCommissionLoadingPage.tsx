const block = "rounded bg-[var(--hype-surface2)]";
const card =
  "rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5";

export default function CreatorMyCommissionLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading commissions"
      className="min-h-screen bg-[var(--hype-bg)] px-4 py-7 motion-safe:animate-pulse sm:px-8 lg:px-12"
    >
      <div aria-hidden="true" className="mx-auto max-w-[1400px]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className={`${block} h-6 w-40`} />
          <div className="flex gap-2">
            <div className={`${block} h-10 w-40`} />
            <div className={`${block} h-10 w-28`} />
          </div>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className={`${card} min-h-32`}>
              <div className={`${block} h-3 w-36 max-w-full`} />
              <div className={`${block} mt-2 h-8 w-28`} />
              <div className={`${block} ml-auto mt-4 h-6 w-24`} />
            </div>
          ))}
        </div>
        <div className="mt-6">
          <div className={`${block} h-6 w-32`} />
          <div className={`${block} mt-2 h-3 w-64 max-w-full`} />
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className={card}>
                <div className={`${block} h-3 w-40 max-w-full`} />
                <div className={`${block} mt-3 h-6 w-24`} />
              </div>
            ))}
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <div className={card}>
              <div className="flex justify-between gap-3">
                <div className={`${block} h-7 w-24`} />
                <div className={`${block} h-7 w-20`} />
              </div>
              <div className={`${block} mx-auto mt-4 h-28 w-28 rounded-full`} />
              <div className={`${block} mx-auto mt-4 h-3 w-64 max-w-full`} />
              <div className={`${block} mx-auto mt-2 h-3 w-48 max-w-full`} />
            </div>
            <div className={card}>
              <div className={`${block} h-4 w-36`} />
              <div className={`${block} mt-2 h-3 w-40`} />
              <div className="mt-5 flex flex-wrap items-center justify-center gap-6">
                <div className={`${block} h-36 w-36 rounded-full`} />
                <div className="min-w-48 flex-1 space-y-4">
                  {Array.from({ length: 3 }, (_, index) => (
                    <div key={index} className={`${block} h-4 w-full`} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6">
          <div className={`${block} h-6 w-36`} />
          <div className={`${card} mt-4`}>
            <div className="flex justify-between gap-4">
              <div className="space-y-2">
                <div className={`${block} h-4 w-36`} />
                <div className={`${block} h-6 w-24`} />
                <div className={`${block} h-3 w-12`} />
              </div>
              <div className={`${block} h-9 w-28`} />
            </div>
            <div className={`${block} mt-4 h-60 w-full`} />
          </div>
          <div className={`${block} mt-3 h-3 w-48`} />
        </div>
      </div>
      <span className="sr-only">Loading commissions...</span>
    </div>
  );
}
