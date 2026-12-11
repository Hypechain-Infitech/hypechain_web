const block = "rounded bg-[var(--hype-surface2)]";
const card =
  "rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5";

export default function AdminAnalyticsLoading() {
  return (
    <div
      role="status"
      aria-label="Loading admin analytics"
      className="mx-auto w-full max-w-[1500px] p-5 motion-safe:animate-pulse md:p-8"
    >
      <div aria-hidden="true">
        <div className="mb-8 space-y-3">
          <div className={`${block} h-3 w-40`} />
          <div className={`${block} h-9 w-44`} />
          <div className={`${block} h-4 w-96 max-w-full`} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 md:gap-6">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className={`${card} space-y-3`}>
              <div className={`${block} h-4 w-28`} />
              <div className={`${block} h-9 w-24`} />
              <div className={`${block} h-3 w-36 max-w-full`} />
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className={card}>
            <div className={`${block} h-6 w-40`} />
            <div className={`${block} mt-2 h-3 w-64 max-w-full`} />
            <div className="mt-6 flex h-40 items-end justify-around gap-3 border-b border-[var(--hype-line)]">
              {[43, 51, 58, 65, 75, 81].map((height) => (
                <div
                  key={height}
                  className={`${block} w-full max-w-12 rounded-t`}
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
            <div className="mt-4 flex justify-around gap-3">
              {Array.from({ length: 6 }, (_, index) => (
                <div key={index} className={`${block} h-3 w-7`} />
              ))}
            </div>
          </div>
          <div className={card}>
            <div className={`${block} h-6 w-44`} />
            <div className={`${block} mt-2 h-3 w-36`} />
            <div className="mt-7 space-y-6">
              {Array.from({ length: 3 }, (_, index) => (
                <div key={index}>
                  <div className="flex justify-between gap-2">
                    <div className={`${block} h-4 w-24`} />
                    <div className={`${block} h-4 w-20`} />
                  </div>
                  <div className={`${block} mt-3 h-2 w-full rounded-full`} />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {[3, 4].map((rows) => (
            <div
              key={rows}
              className="sm:rounded-lg sm:border sm:border-[var(--hype-line)] sm:bg-[var(--hype-surface)] sm:p-5"
            >
              <div className={`${block} h-6 w-52 max-w-full`} />
              <div className="mt-6 space-y-4">
                {Array.from({ length: rows }, (_, index) => (
                  <div
                    key={index}
                    className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4 sm:flex sm:items-center sm:justify-between sm:gap-4 sm:border-0 sm:p-0 sm:py-3"
                  >
                    <div className={`${block} h-4 w-36 max-w-full`} />
                    <div className="mt-4 flex gap-8 sm:mt-0">
                      <div className={`${block} h-4 w-16`} />
                      <div className={`${block} h-4 w-16`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">Loading admin analytics...</span>
    </div>
  );
}
