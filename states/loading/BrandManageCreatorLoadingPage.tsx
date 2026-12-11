const block = "rounded bg-[var(--hype-surface2)]";
const panel =
  "rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6";

export default function BrandManageCreatorLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading creator management"
      className="mx-auto min-h-screen max-w-[1500px] p-5 motion-safe:animate-pulse md:p-8"
    >
      <div aria-hidden="true">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="space-y-3">
            <div className={`${block} h-3 w-40`} />
            <div className={`${block} h-9 w-64 max-w-full`} />
            <div className={`${block} h-4 w-64 max-w-full`} />
          </div>
          <div className={`${block} h-10 w-40`} />
        </div>
        <div className="mt-8 flex gap-7 overflow-hidden border-b border-[var(--hype-line)] pb-4 sm:gap-10">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className={`${block} h-4 w-28 shrink-0`} />
          ))}
        </div>
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div className={panel}>
              <div className="flex flex-wrap items-center gap-4">
                <div className={`${block} h-16 w-16 shrink-0 rounded-full`} />
                <div className="min-w-0 flex-1 space-y-2">
                  <div className={`${block} h-6 w-36 max-w-full`} />
                  <div className={`${block} h-4 w-28 max-w-full`} />
                  <div className={`${block} h-3 w-32 max-w-full`} />
                </div>
                <div className={`${block} h-7 w-40 rounded-full`} />
              </div>
            </div>
            <div className={panel}>
              <div className={`${block} h-6 w-40`} />
              <div className={`${block} mt-2 h-4 w-full max-w-lg`} />
              <div className="mt-6 overflow-hidden rounded-lg border border-[var(--hype-line)]">
                <div className={`${block} h-10 min-w-[480px]`} />
                {Array.from({ length: 3 }, (_, index) => (
                  <div
                    key={index}
                    className="grid min-w-[480px] grid-cols-4 gap-4 border-t border-[var(--hype-line)] px-4 py-4"
                  >
                    {Array.from({ length: 4 }, (_, field) => (
                      <div
                        key={field}
                        className={`${block} h-4 w-full max-w-28`}
                      />
                    ))}
                  </div>
                ))}
              </div>
              <div className={`${block} mt-3 h-3 w-52 max-w-full`} />
            </div>
          </div>
          <div className={`${panel} space-y-5`}>
            <div className={`${block} h-6 w-28`} />
            <div className={`${block} h-4 w-52 max-w-full`} />
            <div className="space-y-4">
              {Array.from({ length: 3 }, (_, index) => (
                <div key={index} className="space-y-2">
                  <div className={`${block} h-3 w-24`} />
                  <div className={`${block} h-4 w-40 max-w-full`} />
                </div>
              ))}
            </div>
            <div className="space-y-3 border-t border-[var(--hype-line)] pt-5">
              <div className={`${block} h-5 w-36`} />
              <div className={`${block} h-3 w-full`} />
              <div className={`${block} h-10 w-full`} />
            </div>
          </div>
        </div>
      </div>
      <span className="sr-only">Loading creator management...</span>
    </div>
  );
}
