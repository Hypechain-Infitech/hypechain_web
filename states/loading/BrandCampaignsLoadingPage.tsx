const block = "rounded bg-[var(--hype-surface2)]";

export default function BrandCampaignsLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading brand campaigns"
      className="min-h-screen bg-[var(--hype-bg)] px-5 py-8 motion-safe:animate-pulse md:px-8"
    >
      <div aria-hidden="true" className="mx-auto max-w-[1500px]">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div className="space-y-3">
            <div className={`${block} h-3 w-36`} />
            <div className={`${block} h-9 w-44`} />
            <div className={`${block} h-4 w-72 max-w-full`} />
          </div>
          <div className={`${block} h-11 w-full sm:w-44`} />
        </div>
        <div className="mt-8 flex flex-wrap gap-x-7 gap-y-4 py-3 sm:gap-x-10">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className={`${block} h-4 w-24`} />
          ))}
        </div>
        <div className="mb-6 mt-5 flex flex-wrap justify-between gap-3">
          <div className={`${block} h-11 w-full sm:max-w-[420px]`} />
          <div className="flex flex-wrap gap-3">
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className={`${block} h-11 w-[150px]`} />
            ))}
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <div
              key={index}
              className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-3"
            >
              <div className={`${block} h-44 w-full rounded-lg`} />
              <div className="px-2.5 pb-1.5 pt-6">
                <div className={`${block} h-3 w-24`} />
                <div className={`${block} mt-4 h-6 w-44 max-w-full`} />
                <div className={`${block} mt-1 h-3 w-32`} />
                <div className={`${block} mt-5 h-3 w-40`} />
                <div className={`${block} mt-8 h-1.5 w-full rounded-full`} />
                <div className="mt-3 flex justify-between gap-3">
                  <div className={`${block} h-3 w-24`} />
                  <div className={`${block} h-3 w-20`} />
                </div>
                <div className={`${block} mt-7 h-11 w-full`} />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
          <div className="space-y-2">
            <div className={`${block} h-4 w-40`} />
            <div className={`${block} h-3 w-48`} />
          </div>
          <div className={`${block} h-11 w-40`} />
        </div>
        <div className={`${block} mt-4 h-3 w-40`} />
      </div>
      <span className="sr-only">Loading brand campaigns...</span>
    </div>
  );
}
