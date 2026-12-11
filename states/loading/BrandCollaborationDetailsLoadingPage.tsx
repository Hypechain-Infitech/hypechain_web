const block = "rounded bg-[var(--hype-surface2)]";
const card =
  "rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6";

export default function BrandCollaborationDetailsLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading collaboration workspace"
      className="min-h-[calc(100vh-72px)] min-w-0 bg-[var(--hype-bg)] px-4 pb-16 pt-6 motion-safe:animate-pulse sm:px-6 md:px-9 md:pb-20 md:pt-9"
    >
      <div aria-hidden="true" className="mx-auto min-w-0 max-w-[1400px]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 space-y-3">
            <div className={`${block} h-3 w-28`} />
            <div className={`${block} h-9 w-80 max-w-full`} />
            <div className={`${block} h-4 w-56 max-w-full`} />
          </div>
          <div className={`${block} h-11 w-full sm:w-48`} />
        </div>
        <div className={`${block} mt-8 h-7 w-36`} />
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-4 border-b border-[var(--hype-line)] pb-3 pt-2 sm:mt-8 sm:gap-x-8">
          {Array.from({ length: 7 }, (_, index) => (
            <div key={index} className={`${block} h-4 w-20`} />
          ))}
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5"
            >
              <div className={`${block} h-4 w-24 max-w-full`} />
              <div className={`${block} mt-3 h-7 w-28 max-w-full`} />
            </div>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[var(--hype-soft)] p-5">
          <div className="space-y-2">
            <div className="h-4 w-40 rounded bg-[var(--hype-surface)]" />
            <div className="h-4 w-64 max-w-full rounded bg-[var(--hype-surface)]" />
          </div>
          <div className="h-11 w-full rounded bg-[var(--hype-surface)] sm:w-40" />
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className={`${card} lg:min-h-[288px]`}>
            <div className={`${block} h-6 w-52`} />
            <div className="mt-8 flex flex-wrap gap-5">
              {Array.from({ length: 5 }, (_, index) => (
                <div key={index} className={`${block} h-4 w-20`} />
              ))}
            </div>
            <div className="mt-12 grid grid-cols-2 gap-6">
              {Array.from({ length: 2 }, (_, index) => (
                <div key={index} className="space-y-2">
                  <div className={`${block} h-9 w-24`} />
                  <div className={`${block} h-4 w-36 max-w-full`} />
                </div>
              ))}
            </div>
          </div>
          <div className={`${card} lg:min-h-[288px]`}>
            <div className={`${block} h-6 w-40`} />
            <div className="mt-6 space-y-4">
              {Array.from({ length: 5 }, (_, index) => (
                <div key={index} className="flex justify-between gap-4">
                  <div className={`${block} h-4 w-28`} />
                  <div className={`${block} h-4 w-20`} />
                </div>
              ))}
            </div>
          </div>
          <div className={`${card} lg:col-span-2`}>
            <div className={`${block} h-6 w-48`} />
            <div className={`${block} mt-6 h-24 w-full`} />
            <div className="mt-5 space-y-3">
              {Array.from({ length: 3 }, (_, index) => (
                <div key={index} className={`${block} h-11 w-full`} />
              ))}
            </div>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-end">
              {Array.from({ length: 3 }, (_, index) => (
                <div key={index} className={`${block} h-11 w-full sm:w-36`} />
              ))}
            </div>
          </div>
        </div>
        <div className={`${block} mt-8 h-3 w-56`} />
      </div>
      <span className="sr-only">Loading collaboration workspace...</span>
    </div>
  );
}
