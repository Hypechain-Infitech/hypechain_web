const block = "rounded bg-[var(--hype-surface2)]";
const card =
  "rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6";

export default function CreatorOfferDetailsLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading offer details"
      className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 motion-safe:animate-pulse md:px-9"
    >
      <div aria-hidden="true" className="mx-auto max-w-[1400px]">
        <div className="relative sm:pr-40">
          <div
            className={`${block} mb-5 h-10 w-32 sm:absolute sm:right-0 sm:top-0 sm:mb-0`}
          />
          <div className="space-y-3">
            <div className={`${block} h-3 w-20`} />
            <div className={`${block} h-9 w-72 max-w-full`} />
            <div className={`${block} h-4 w-56`} />
          </div>
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <div className={`${block} h-7 w-32`} />
          <div className="flex flex-wrap gap-3">
            <div className={`${block} h-11 w-36`} />
            <div className={`${block} h-11 w-48`} />
          </div>
        </div>
        <div className={`${block} ml-auto mt-2 h-3 w-64 max-w-full`} />
        <div className="mt-5 grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
          <div className={`${card} lg:min-h-[666px]`}>
            <div className={`${block} h-6 w-56`} />
            <div className={`${block} mt-4 h-3 w-64 max-w-full`} />
            <div className="mt-11 space-y-8">
              {Array.from({ length: 5 }, (_, index) => (
                <div
                  key={index}
                  className="grid gap-2 sm:grid-cols-[165px_1fr] sm:gap-7"
                >
                  <div className={`${block} h-3 w-28`} />
                  <div className={`${block} h-4 w-full max-w-md`} />
                </div>
              ))}
            </div>
            <div className={`${block} mt-16 h-4 w-full max-w-md`} />
          </div>
          <div className="space-y-6">
            <div className={card}>
              <div className={`${block} h-9 w-36`} />
              <div className={`${block} mt-3 h-4 w-48`} />
              <div className={`${block} mt-6 h-4 w-full`} />
              <div className={`${block} mt-2 h-4 w-3/4`} />
              <div className={`${block} mt-6 h-4 w-56 max-w-full`} />
              <div className={`${block} mt-6 h-11 w-full`} />
              <div className={`${block} mt-4 h-11 w-full`} />
              <div className={`${block} mt-6 h-3 w-28`} />
            </div>
            <div className={card}>
              <div className="space-y-6">
                {Array.from({ length: 4 }, (_, index) => (
                  <div key={index} className="space-y-2">
                    <div className={`${block} h-3 w-36`} />
                    <div className={`${block} h-4 w-full`} />
                    <div className={`${block} h-4 w-3/4`} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <span className="sr-only">Loading offer details...</span>
    </div>
  );
}
