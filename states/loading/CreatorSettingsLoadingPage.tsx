const block = "rounded bg-[var(--hype-surface2)]";

export default function CreatorSettingsLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading creator settings"
      className="mx-auto w-full max-w-[1200px] animate-pulse p-5 motion-reduce:animate-none md:p-8"
    >
      <span className="sr-only">Loading creator settings...</span>
      <div aria-hidden="true">
        <div className="mb-10">
          <div className={`${block} mb-3 h-4 w-16`} />
          <div className={`${block} h-9 w-72 max-w-full md:h-10`} />
          <div className={`${block} mt-2 h-5 w-56`} />
        </div>
        <div className="mb-8 flex flex-wrap gap-x-7 gap-y-3">
          <div className={`${block} h-5 w-20`} />
          <div className={`${block} h-5 w-16`} />
          <div className={`${block} h-5 w-14`} />
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 lg:col-span-2">
            <div className={`${block} h-7 w-60 max-w-full`} />
            <div className="mt-6 divide-y divide-[var(--hype-line)]">
              {[0, 1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between gap-4 py-5 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0 flex-1">
                    <div className={`${block} h-5 w-36 max-w-full`} />
                    <div className={`${block} mt-1.5 h-5 w-64 max-w-full`} />
                  </div>
                  <div className={`${block} h-8 w-16 shrink-0 rounded-full`} />
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
            <div className={`${block} h-7 w-44`} />
            <div className={`${block} mt-7 h-5 w-48 max-w-full`} />
            <div className={`${block} mt-4 h-6 w-32`} />
            <div className={`${block} mt-7 h-5 w-52 max-w-full`} />
            <div className={`${block} mt-8 h-10 w-full lg:mt-auto`} />
          </div>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {[0, 1].map((item) => (
            <div key={item}>
              <div className={`${block} h-5 w-28`} />
              <div className={`${block} mt-2 h-11 w-full`} />
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <div className={`${block} h-10 w-40`} />
          <div className={`${block} h-10 w-32`} />
          <div className={`${block} h-4 w-64 max-w-full`} />
        </div>
      </div>
    </div>
  );
}
