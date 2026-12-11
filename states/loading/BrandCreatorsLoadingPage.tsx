const block = "rounded bg-[var(--hype-surface2)]";

export default function BrandCreatorsLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading creators"
      className="mx-auto min-h-screen w-full max-w-[1500px] p-5 motion-safe:animate-pulse md:p-8"
    >
      <div aria-hidden="true">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div className="space-y-3">
            <div className={`${block} h-3 w-28`} />
            <div className={`${block} h-9 w-64 max-w-full`} />
            <div className={`${block} h-4 w-96 max-w-full`} />
          </div>
          <div className={`${block} h-11 w-40`} />
        </div>
        <div className="mt-8 flex gap-7 overflow-hidden border-b border-[var(--hype-line)] pb-4 sm:gap-10">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className={`${block} h-4 w-28 shrink-0`} />
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-2 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-2">
          <div className={`${block} h-11 min-w-0 flex-1 basis-48`} />
          <div className={`${block} h-11 w-40`} />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className={`${block} h-11 w-full`} />
          ))}
        </div>
        <div className="mb-5 mt-7 flex flex-wrap items-center justify-between gap-3">
          <div className={`${block} h-4 w-32`} />
          <div className={`${block} h-4 w-28`} />
        </div>
        <div className="grid gap-4">
          {Array.from({ length: 3 }, (_, index) => (
            <div
              key={index}
              className="flex flex-col rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] sm:flex-row"
            >
              <div className="flex shrink-0 flex-col items-center justify-center border-b border-[var(--hype-line)] px-6 py-5 sm:w-44 sm:border-b-0 sm:border-r">
                <div className={`${block} h-24 w-24 rounded-full`} />
                <div className={`${block} mt-3 h-4 w-16`} />
                <div className={`${block} mt-2 h-3 w-20`} />
              </div>
              <div className="min-w-0 flex-1 px-6 py-5">
                <div className={`${block} h-6 w-40`} />
                <div className={`${block} mt-2 h-4 w-full max-w-md`} />
                <div className="mt-3 flex gap-2">
                  <div className={`${block} h-6 w-16 rounded-full`} />
                  <div className={`${block} h-6 w-20 rounded-full`} />
                </div>
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {Array.from({ length: 3 }, (_, field) => (
                    <div key={field} className="space-y-2">
                      <div className={`${block} h-3 w-20 max-w-full`} />
                      <div className={`${block} h-4 w-16 max-w-full`} />
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex gap-2 border-t border-[var(--hype-line)] p-4 sm:w-36 sm:flex-col sm:justify-between sm:border-l sm:border-t-0">
                <div className={`${block} h-9 w-9`} />
                <div
                  className={`${block} h-9 flex-1 rounded-full sm:flex-none`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">Loading creators...</span>
    </div>
  );
}
