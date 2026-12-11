const block = "rounded bg-[var(--hype-surface2)]";
const card =
  "rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6";

export default function CreatorApplicationDetailsLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading application details"
      className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 motion-safe:animate-pulse md:px-9"
    >
      <div aria-hidden="true" className="mx-auto max-w-[1400px]">
        <div className="relative sm:pr-44">
          <div
            className={`${block} mb-5 h-10 w-40 sm:absolute sm:right-0 sm:top-0 sm:mb-0`}
          />
          <div className="space-y-3">
            <div className={`${block} h-3 w-28`} />
            <div className={`${block} h-9 w-80 max-w-full`} />
            <div className={`${block} h-4 w-56 max-w-full`} />
          </div>
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <div className={`${block} h-7 w-24`} />
          <div className={`${block} h-11 w-40`} />
        </div>
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
          <div className={`${card} lg:min-h-[610px]`}>
            <div className={`${block} h-6 w-44`} />
            <div className={`${block} mt-4 h-3 w-48`} />
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className="mt-11 space-y-4">
                <div className={`${block} h-3 w-32`} />
                <div className={`${block} h-4 w-full`} />
                <div className={`${block} h-4 w-3/4`} />
              </div>
            ))}
            <div className={`${block} mt-16 h-4 w-full max-w-md`} />
          </div>
          <div>
            <div className={`${card} lg:min-h-[408px]`}>
              <div className={`${block} h-6 w-44`} />
              <div className="mt-8 space-y-5">
                {Array.from({ length: 4 }, (_, index) => (
                  <div key={index} className="space-y-2">
                    <div className={`${block} h-4 w-36`} />
                    <div className={`${block} h-3 w-48 max-w-full`} />
                  </div>
                ))}
              </div>
            </div>
            <div className={`${block} mt-7 h-11 w-full`} />
          </div>
        </div>
      </div>
      <span className="sr-only">Loading application details...</span>
    </div>
  );
}
