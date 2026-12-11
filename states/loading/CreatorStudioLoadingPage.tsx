const block = "rounded bg-[var(--hype-surface2)]";

export default function CreatorStudioLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading studio submissions"
      className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 motion-safe:animate-pulse md:px-9"
    >
      <div aria-hidden="true" className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-3">
            <div className={`${block} h-3 w-28`} />
            <div className={`${block} h-9 w-80 max-w-full`} />
            <div className={`${block} h-4 w-56 max-w-full`} />
          </div>
          <div className={`${block} h-11 w-full sm:w-44`} />
        </div>
        <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className={`${block} h-4 w-24`} />
          ))}
        </div>
        <div className="mt-10 space-y-4 sm:hidden">
          {Array.from({ length: 3 }, (_, index) => (
            <div
              key={index}
              className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4"
            >
              <div className="flex justify-between gap-3">
                <div className={`${block} h-4 w-36`} />
                <div className={`${block} h-4 w-20`} />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {Array.from({ length: 2 }, (_, field) => (
                  <div key={field} className="space-y-2">
                    <div className={`${block} h-3 w-24`} />
                    <div className={`${block} h-4 w-28 max-w-full`} />
                  </div>
                ))}
              </div>
              <div className={`${block} mt-4 h-10 w-full`} />
            </div>
          ))}
        </div>
        <div className="mt-10 hidden overflow-hidden rounded-t-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] sm:block">
          <div className={`${block} h-12 min-w-[650px]`} />
          {Array.from({ length: 3 }, (_, index) => (
            <div
              key={index}
              className="grid min-w-[650px] grid-cols-5 gap-4 px-5 py-6"
            >
              {Array.from({ length: 5 }, (_, field) => (
                <div key={field} className={`${block} h-4 w-full max-w-28`} />
              ))}
            </div>
          ))}
        </div>
        <div className="mt-10 rounded-xl bg-[var(--hype-soft)] p-6">
          <div className="h-6 w-64 max-w-full rounded bg-[var(--hype-surface)]" />
          <div className="mt-4 h-4 w-full rounded bg-[var(--hype-surface)]" />
        </div>
        <div className={`${block} mt-6 h-3 w-48`} />
      </div>
      <span className="sr-only">Loading studio submissions...</span>
    </div>
  );
}
