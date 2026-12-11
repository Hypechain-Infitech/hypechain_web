const block = "rounded bg-[var(--hype-surface2)]";
const card =
  "rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)]";

export default function CreatorStudioDetailsLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading submission details"
      className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 motion-safe:animate-pulse md:px-9"
    >
      <div aria-hidden="true" className="mx-auto max-w-[1400px]">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="space-y-3">
            <div className={`${block} h-3 w-20`} />
            <div className={`${block} h-9 w-64 max-w-full`} />
            <div className={`${block} h-4 w-56`} />
          </div>
          <div className={`${block} h-11 w-full sm:w-36`} />
        </div>
        <div className="mt-7 flex flex-col justify-between gap-4 sm:flex-row">
          <div className={`${block} h-7 w-24`} />
          <div className={`${block} h-11 w-40`} />
        </div>
        <div className="mt-6 grid items-start gap-5 lg:grid-cols-[180px_minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div className={`${card} min-w-0 p-3`}>
            <div className={`${block} mx-2 my-1 h-4 w-20`} />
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
              className={`${block} min-h-[240px] w-full rounded-xl sm:min-h-[400px]`}
            />
            <div className={`${block} mt-5 h-3 w-48`} />
          </div>
          <div className={`${card} min-w-0 p-4 sm:p-6 lg:min-h-[540px]`}>
            <div className={`${block} h-6 w-44`} />
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {Array.from({ length: 4 }, (_, index) => (
                <div key={index} className="space-y-2">
                  <div className={`${block} h-3 w-20`} />
                  <div className={`${block} h-4 w-32 max-w-full`} />
                </div>
              ))}
            </div>
            {Array.from({ length: 2 }, (_, index) => (
              <div key={index} className="mt-9 space-y-4">
                <div className={`${block} h-6 w-36`} />
                <div className={`${block} h-4 w-full`} />
                <div className={`${block} h-4 w-3/4`} />
              </div>
            ))}
            <div className={`${block} mt-10 h-3 w-56 max-w-full`} />
          </div>
        </div>
      </div>
      <span className="sr-only">Loading submission details...</span>
    </div>
  );
}
