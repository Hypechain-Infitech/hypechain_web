const block = "rounded bg-[var(--hype-surface2)]";
const card =
  "rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5";

export default function AdminDisputesLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading admin disputes"
      className="mx-auto min-h-screen max-w-[1500px] p-5 motion-safe:animate-pulse md:p-8"
    >
      <div aria-hidden="true">
        <div className="space-y-3">
          <div className={`${block} h-3 w-40`} />
          <div className={`${block} h-9 w-40`} />
          <div className={`${block} h-4 w-96 max-w-full`} />
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 md:gap-6">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className={`${card} space-y-3`}>
              <div className={`${block} h-4 w-32`} />
              <div className={`${block} h-9 w-24`} />
              <div className={`${block} h-3 w-40 max-w-full`} />
            </div>
          ))}
        </div>
        <div className="mt-6 sm:rounded-lg sm:border sm:border-[var(--hype-line)] sm:bg-[var(--hype-surface)] sm:p-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="w-full space-y-3 sm:max-w-xs">
              <div className={`${block} h-3 w-32`} />
              <div className={`${block} h-11 w-full`} />
              <div className={`${block} h-3 w-24`} />
            </div>
            <div className="flex w-full flex-wrap gap-3 sm:w-auto">
              <div className={`${block} h-10 w-full sm:w-28`} />
              <div className={`${block} h-10 w-full sm:w-20`} />
              <div className={`${block} h-10 w-full sm:w-20`} />
            </div>
          </div>
          <div className="mt-5 space-y-4 sm:hidden">
            {Array.from({ length: 4 }, (_, index) => (
              <div
                key={index}
                className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4"
              >
                <div className="flex justify-between gap-3">
                  <div className={`${block} h-5 w-40`} />
                  <div className={`${block} h-6 w-16`} />
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {Array.from({ length: 3 }, (_, field) => (
                    <div
                      key={field}
                      className={
                        field === 0 ? "col-span-2 space-y-2" : "space-y-2"
                      }
                    >
                      <div className={`${block} h-3 w-20`} />
                      <div className={`${block} h-4 w-28 max-w-full`} />
                    </div>
                  ))}
                </div>
                <div className={`${block} mt-4 h-10 w-full`} />
              </div>
            ))}
          </div>
          <div className="mt-5 hidden overflow-hidden sm:block">
            <div className={`${block} h-10 min-w-[760px] w-full`} />
            {Array.from({ length: 6 }, (_, index) => (
              <div
                key={index}
                className="grid min-w-[760px] grid-cols-6 gap-4 border-b border-[var(--hype-line)] px-3 py-5"
              >
                {Array.from({ length: 6 }, (_, field) => (
                  <div key={field} className={`${block} h-4 w-full max-w-32`} />
                ))}
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className={`${block} h-3 w-44`} />
            <div className="flex gap-3">
              <div className={`${block} h-10 w-24`} />
              <div className={`${block} h-10 w-20`} />
            </div>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap justify-between gap-2">
          <div className={`${block} h-3 w-64 max-w-full`} />
          <div className={`${block} h-3 w-20`} />
        </div>
      </div>
      <span className="sr-only">Loading admin disputes...</span>
    </div>
  );
}
