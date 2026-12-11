const block = "rounded bg-[var(--hype-surface2)]";
const card =
  "rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)]";

export default function CreatorOfferLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading offers"
      className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 motion-safe:animate-pulse md:px-9"
    >
      <div aria-hidden="true" className="mx-auto max-w-[1400px]">
        <div className="space-y-3">
          <div className={`${block} h-3 w-20`} />
          <div className={`${block} h-9 w-96 max-w-full`} />
          <div className={`${block} h-4 w-56`} />
        </div>
        <div className="mt-12 flex flex-wrap gap-7">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className={`${block} h-4 w-24`} />
          ))}
        </div>
        <div
          className={`${card} mt-11 flex flex-col gap-8 p-6 md:min-h-[240px] md:flex-row md:justify-between`}
        >
          <div>
            <div className={`${block} h-7 w-44`} />
            <div className={`${block} mt-7 h-8 w-64 max-w-full`} />
            <div className={`${block} mt-4 h-4 w-72 max-w-full`} />
            <div className={`${block} mt-10 h-3 w-40`} />
          </div>
          <div className="md:w-[260px] md:shrink-0">
            <div className={`${block} h-10 w-32`} />
            <div className={`${block} mt-2 h-3 w-36`} />
            <div className={`${block} mt-12 h-11 w-full`} />
          </div>
        </div>
        <div className="mt-14">
          <div className={`${block} h-6 w-48`} />
          <div className="mt-5 space-y-4 sm:hidden">
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className={`${card} p-4`}>
                <div className={`${block} h-4 w-36`} />
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {Array.from({ length: 2 }, (_, field) => (
                    <div key={field} className="space-y-2">
                      <div className={`${block} h-3 w-20`} />
                      <div className={`${block} h-4 w-24`} />
                    </div>
                  ))}
                </div>
                <div className={`${block} mt-4 h-10 w-full`} />
              </div>
            ))}
          </div>
          <div className={`${card} mt-5 hidden overflow-hidden sm:block`}>
            <div className={`${block} h-12 min-w-[650px]`} />
            {Array.from({ length: 3 }, (_, index) => (
              <div
                key={index}
                className="grid min-w-[650px] grid-cols-5 gap-4 px-5 py-7"
              >
                {Array.from({ length: 5 }, (_, field) => (
                  <div key={field} className={`${block} h-4 w-full max-w-28`} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <span className="sr-only">Loading offers...</span>
    </div>
  );
}
