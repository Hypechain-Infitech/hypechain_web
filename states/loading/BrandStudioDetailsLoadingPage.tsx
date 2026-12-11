const block = "rounded bg-[var(--hype-surface2)]";
const card =
  "rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)]";

export default function BrandStudioDetailsLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading submission details"
      className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 motion-safe:animate-pulse md:px-8"
    >
      <div aria-hidden="true" className="mx-auto max-w-[1500px]">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="space-y-3">
            <div className={`${block} h-3 w-40`} />
            <div className={`${block} h-9 w-48`} />
            <div className={`${block} h-4 w-64 max-w-full`} />
          </div>
          <div className={`${block} h-11 w-full sm:max-w-40`} />
        </div>
        <div className="mt-10 grid items-start gap-5 lg:grid-cols-[190px_minmax(0,0.9fr)_minmax(0,1fr)]">
          <div className={`${card} min-w-0 p-3`}>
            <div className={`${block} mx-2 my-1 h-4 w-28`} />
            <div className="mt-3 flex gap-2 overflow-hidden lg:flex-col">
              {Array.from({ length: 2 }, (_, index) => (
                <div
                  key={index}
                  className="w-32 shrink-0 space-y-2 p-3 lg:w-full"
                >
                  <div className={`${block} h-4 w-16`} />
                  <div className={`${block} h-3 w-20`} />
                </div>
              ))}
            </div>
          </div>
          <div className="min-w-0">
            <div
              className={`${block} min-h-[350px] w-full rounded-xl sm:min-h-[440px]`}
            />
            <div className={`${card} mt-6 p-5`}>
              <div className={`${block} h-4 w-36`} />
              <div className={`${block} mt-3 h-3 w-32`} />
            </div>
          </div>
          <div className={`${card} min-w-0 p-4 sm:p-6`}>
            <div className="flex items-center gap-4">
              <div className={`${block} h-11 w-11 rounded-lg`} />
              <div className="space-y-2">
                <div className={`${block} h-4 w-28`} />
                <div className={`${block} h-3 w-32`} />
              </div>
            </div>
            <div className={`${block} mt-9 h-6 w-40`} />
            <div className={`${block} mt-3 h-7 w-32`} />
            <div className={`${block} mt-8 h-3 w-28`} />
            <div className={`${block} mt-4 h-4 w-full`} />
            <div className={`${block} mt-2 h-4 w-3/4`} />
            <div className={`${block} mt-8 h-3 w-28`} />
            <div className="mt-4 space-y-3">
              {Array.from({ length: 3 }, (_, index) => (
                <div key={index} className={`${block} h-3 w-48 max-w-full`} />
              ))}
            </div>
            <div className={`${block} mt-9 h-4 w-36`} />
            <div className={`${block} mt-3 h-24 w-full`} />
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <div className={`${block} h-11 flex-1`} />
              <div className={`${block} h-11 flex-1`} />
            </div>
          </div>
        </div>
      </div>
      <span className="sr-only">Loading submission details...</span>
    </div>
  );
}
