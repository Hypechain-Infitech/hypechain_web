const block = "rounded bg-[var(--hype-surface2)]";
const card =
  "rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6";

export default function BrandProfileLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading brand profile"
      className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 motion-safe:animate-pulse md:px-9"
    >
      <div aria-hidden="true" className="mx-auto max-w-[1400px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-3">
            <div className={`${block} h-3 w-36`} />
            <div className={`${block} h-9 w-48`} />
            <div className={`${block} h-4 w-96 max-w-full`} />
          </div>
          <div className={`${block} h-11 w-36`} />
        </div>
        <div className={`${block} mt-5 h-3 w-80 max-w-full`} />
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
          <div className={card}>
            <div className={`${block} h-6 w-36`} />
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <div className={`${block} h-[72px] w-32 rounded-xl`} />
              <div className={`${block} h-11 w-32`} />
              <div className={`${block} h-3 w-40`} />
            </div>
            <div className="mt-9 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {Array.from({ length: 4 }, (_, index) => (
                <div key={index} className="space-y-2">
                  <div className={`${block} h-3 w-24`} />
                  <div className={`${block} h-11 w-full`} />
                  <div className={`${block} h-3 w-40 max-w-full`} />
                </div>
              ))}
            </div>
            <div className={`${block} mt-10 h-4 w-36`} />
            <div className={`${block} mt-2 h-28 w-full`} />
            <div className={`${block} mt-8 h-4 w-28`} />
            <div className="mt-5 flex flex-wrap gap-3">
              {Array.from({ length: 3 }, (_, index) => (
                <div key={index} className={`${block} h-7 w-20`} />
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <div className={card}>
              <div className={`${block} h-3 w-44`} />
              <div className={`${block} mt-9 h-9 w-36`} />
              <div className={`${block} mt-4 h-7 w-36`} />
              <div className={`${block} mt-9 h-6 w-48`} />
              <div className={`${block} mt-4 h-4 w-full`} />
              <div className={`${block} mt-2 h-4 w-3/4`} />
              <div className={`${block} mt-4 h-3 w-40`} />
              <div className={`${block} mt-6 h-3 w-48`} />
              <div className={`${block} mt-10 h-11 w-full`} />
              <div className={`${block} mt-2 h-3 w-40`} />
            </div>
            <div className={card}>
              <div className={`${block} h-5 w-40`} />
              <div className="mt-7 space-y-6">
                {Array.from({ length: 3 }, (_, index) => (
                  <div key={index} className="flex justify-between gap-2">
                    <div className={`${block} h-4 w-40`} />
                    <div className={`${block} h-7 w-16`} />
                  </div>
                ))}
              </div>
              <div className={`${block} mt-8 h-11 w-full`} />
              <div className={`${block} mt-2 h-3 w-44`} />
            </div>
          </div>
        </div>
      </div>
      <span className="sr-only">Loading brand profile...</span>
    </div>
  );
}
