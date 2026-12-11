const block = "rounded bg-[var(--hype-surface2)]";

export default function BrandCampaignDetailsLoading() {
  return (
    <div
      role="status"
      aria-label="Loading campaign details"
      className="mx-auto min-h-screen w-full max-w-[1500px] p-5 motion-safe:animate-pulse md:p-8"
    >
      <div aria-hidden="true">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="space-y-3">
            <div className={`${block} h-3 w-48`} />
            <div className={`${block} h-9 w-64 max-w-full`} />
            <div className={`${block} h-4 w-72 max-w-full`} />
          </div>
          <div className="flex flex-wrap gap-3">
            <div className={`${block} h-10 w-40`} />
            <div className={`${block} h-10 w-32`} />
          </div>
        </div>
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-3">
          <div className="min-w-0 lg:col-span-2">
            <div className="flex min-h-[205px] flex-col justify-center rounded-xl bg-[var(--hype-soft)] p-7">
              <div className="h-3 w-36 rounded bg-[var(--hype-surface)]" />
              <div className="mt-7 h-10 w-full max-w-md rounded bg-[var(--hype-surface)]" />
            </div>
            <div className="mt-10 space-y-4">
              <div className={`${block} h-6 w-48`} />
              <div className={`${block} h-4 w-full`} />
              <div className={`${block} h-4 w-3/4`} />
            </div>
            <div className="mt-10 space-y-3">
              <div className={`${block} h-6 w-44`} />
              {Array.from({ length: 3 }, (_, index) => (
                <div key={index} className={`${block} h-4 w-full max-w-md`} />
              ))}
            </div>
            <div className="mt-10">
              <div className={`${block} h-6 w-44`} />
              <div className="mt-4 space-y-3">
                {Array.from({ length: 3 }, (_, index) => (
                  <div
                    key={index}
                    className="rounded-lg border border-[var(--hype-line)] p-4"
                  >
                    <div className="flex justify-between gap-3">
                      <div className={`${block} h-4 w-36`} />
                      <div className={`${block} h-6 w-20 rounded-full`} />
                    </div>
                    <div className={`${block} mt-2 h-4 w-full max-w-md`} />
                    <div className={`${block} mt-2 h-4 w-48 max-w-full`} />
                  </div>
                ))}
              </div>
            </div>
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className="mt-10 space-y-4">
                <div className={`${block} h-6 w-40`} />
                <div className={`${block} h-4 w-full`} />
                <div className={`${block} h-4 w-3/4`} />
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
            <div className={`${block} h-7 w-20`} />
            <div className={`${block} mt-7 h-9 w-28`} />
            <div className={`${block} mt-2 h-4 w-40`} />
            <div className={`${block} mt-7 h-1.5 w-full rounded-full`} />
            <div className={`${block} mt-2 h-3 w-32`} />
            <div className="mt-8 space-y-7">
              {Array.from({ length: 3 }, (_, index) => (
                <div key={index} className="space-y-2">
                  <div className={`${block} h-3 w-24`} />
                  <div className={`${block} h-4 w-36 max-w-full`} />
                </div>
              ))}
            </div>
            <div className={`${block} mt-10 h-11 w-full`} />
            <div className={`${block} mt-4 h-3 w-48 max-w-full`} />
            <div className={`${block} mt-8 h-11 w-full`} />
          </div>
        </div>
      </div>
      <span className="sr-only">Loading campaign details...</span>
    </div>
  );
}
