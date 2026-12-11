const block = "rounded bg-[var(--hype-surface2)]";
const card =
  "rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)]";

export default function BrandApplicationLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading brand applications"
      className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 motion-safe:animate-pulse md:px-8"
    >
      <div aria-hidden="true" className="mx-auto max-w-[1500px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-3">
            <div className={`${block} h-3 w-40`} />
            <div className={`${block} h-9 w-48`} />
            <div className={`${block} h-4 w-64 max-w-full`} />
          </div>
          <div className={`${block} h-11 w-44`} />
        </div>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-b border-[var(--hype-line)] pb-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className={`${block} h-4 w-24`} />
          ))}
        </div>
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <div className="flex flex-wrap gap-4">
              <div className={`${block} h-11 w-40`} />
              <div className={`${block} h-11 w-32`} />
            </div>
            <div className={`${block} mb-5 mt-7 h-3 w-32`} />
            <div className={`${card} p-2`}>
              {Array.from({ length: 4 }, (_, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 rounded-lg p-4"
                >
                  <div className={`${block} h-11 w-11 shrink-0 rounded-lg`} />
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className={`${block} h-4 w-32 max-w-full`} />
                    <div className={`${block} h-3 w-40 max-w-full`} />
                    <div className={`${block} h-3 w-48 max-w-full`} />
                  </div>
                  <div className={`${block} h-7 w-16 shrink-0`} />
                </div>
              ))}
            </div>
          </div>
          <div className={`${card} p-6`}>
            <div className="flex items-center gap-4">
              <div className={`${block} h-16 w-16 shrink-0 rounded-xl`} />
              <div className="space-y-2">
                <div className={`${block} h-6 w-36`} />
                <div className={`${block} h-3 w-48 max-w-full`} />
              </div>
            </div>
            <div className={`${block} mt-7 h-7 w-32`} />
            <div className="mt-8 space-y-3">
              <div className={`${block} h-3 w-20`} />
              <div className={`${block} h-4 w-36`} />
            </div>
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className="mt-7 space-y-3">
                <div className={`${block} h-3 w-28`} />
                <div className={`${block} h-4 w-full`} />
                <div className={`${block} h-4 w-3/4`} />
              </div>
            ))}
            <div className="mt-10 grid grid-cols-3 gap-3">
              {Array.from({ length: 3 }, (_, index) => (
                <div key={index} className="space-y-2">
                  <div className={`${block} h-6 w-16 max-w-full`} />
                  <div className={`${block} h-3 w-20 max-w-full`} />
                </div>
              ))}
            </div>
            <div className={`${block} mt-8 h-3 w-48 max-w-full`} />
            <div className="mt-8 flex gap-3">
              <div className={`${block} h-11 flex-1`} />
              <div className={`${block} h-11 flex-[2]`} />
            </div>
            <div className={`${block} mt-5 h-3 w-48 max-w-full`} />
          </div>
        </div>
      </div>
      <span className="sr-only">Loading brand applications...</span>
    </div>
  );
}
