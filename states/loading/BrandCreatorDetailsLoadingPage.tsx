const block = "rounded bg-[var(--hype-surface2)]";
const card =
  "rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5 sm:p-6";

export default function BrandCreatorDetailsLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading creator details"
      className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-4 pb-16 pt-8 motion-safe:animate-pulse sm:px-6 md:px-8"
    >
      <div aria-hidden="true" className="mx-auto max-w-[1500px]">
        <div className={`${block} h-4 w-44`} />
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className={`${block} h-8 w-44`} />
          <div className="flex w-full flex-wrap gap-3 sm:w-auto">
            <div className={`${block} h-11 flex-1 sm:w-32 sm:flex-none`} />
            <div className={`${block} h-11 flex-1 sm:w-40 sm:flex-none`} />
          </div>
        </div>
        <div
          className={`${card} mt-7 flex flex-col gap-6 lg:flex-row lg:items-center`}
        >
          <div className="flex flex-1 flex-col gap-4 sm:flex-row">
            <div className={`${block} h-44 w-40 shrink-0 rounded-xl`} />
            <div className="min-w-0 space-y-4">
              <div className={`${block} h-8 w-40`} />
              <div className={`${block} h-4 w-32`} />
              <div className={`${block} h-4 w-28`} />
              <div className={`${block} h-8 w-36 rounded-xl`} />
              <div className={`${block} h-5 w-16`} />
            </div>
          </div>
          <div className="w-full lg:max-w-md">
            <div className="flex justify-start lg:justify-end">
              <div className={`${block} h-8 w-32`} />
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {Array.from({ length: 4 }, (_, index) => (
                <div key={index} className="space-y-2">
                  <div className={`${block} h-8 w-16 max-w-full`} />
                  <div className={`${block} h-3 w-20 max-w-full`} />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
          <div className="space-y-6">
            <div className={card}>
              <div className={`${block} h-6 w-36`} />
              <div className={`${block} mt-4 h-4 w-full`} />
              <div className={`${block} mt-2 h-4 w-3/4`} />
              <div className={`${block} mt-5 h-4 w-56 max-w-full`} />
            </div>
            <div className={card}>
              <div className="flex justify-between gap-3">
                <div className={`${block} h-6 w-36`} />
                <div className={`${block} h-3 w-20`} />
              </div>
              <div className="mt-4">
                {Array.from({ length: 3 }, (_, index) => (
                  <div
                    key={index}
                    className="flex justify-between gap-3 border-t border-[var(--hype-line)] py-4"
                  >
                    <div className={`${block} h-4 w-24`} />
                    <div className={`${block} h-4 w-28`} />
                  </div>
                ))}
              </div>
            </div>
            <div className={card}>
              <div className={`${block} h-6 w-36`} />
              <div className={`${block} mt-4 h-4 w-64 max-w-full`} />
            </div>
          </div>
          <div className="space-y-6">
            <div className="rounded-xl bg-[var(--hype-soft)] p-6">
              <div className="h-6 w-48 rounded bg-[var(--hype-surface)]" />
              <div className="mt-3 h-4 w-40 rounded bg-[var(--hype-surface)]" />
              <div className="mt-4 space-y-2">
                <div className="h-4 w-28 rounded bg-[var(--hype-surface)]" />
                <div className="h-4 w-32 rounded bg-[var(--hype-surface)]" />
              </div>
            </div>
            <div className={card}>
              <div className={`${block} h-6 w-48`} />
              <div className={`${block} mt-4 h-8 w-32`} />
              <div className={`${block} mt-5 h-6 w-36`} />
              <div className={`${block} mt-2 h-3 w-28`} />
              <div className={`${block} mt-5 h-12 w-full`} />
              <div className={`${block} mt-6 h-11 w-full`} />
            </div>
          </div>
        </div>
      </div>
      <span className="sr-only">Loading creator details...</span>
    </div>
  );
}
