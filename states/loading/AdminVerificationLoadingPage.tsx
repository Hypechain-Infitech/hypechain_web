const block = "rounded bg-[var(--hype-surface2)]";
const card =
  "rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)]";

export default function AdminVerificationLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading verification"
      className="mx-auto w-full max-w-[1500px] p-5 motion-safe:animate-pulse md:p-8"
    >
      <div aria-hidden="true">
        <div className="mb-8 space-y-3">
          <div className={`${block} h-3 w-40`} />
          <div className={`${block} h-9 w-48`} />
          <div className={`${block} h-4 w-96 max-w-full`} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 md:gap-6">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className={`${card} space-y-3 p-5`}>
              <div className={`${block} h-4 w-28`} />
              <div className={`${block} h-9 w-24`} />
              <div className={`${block} h-3 w-36 max-w-full`} />
            </div>
          ))}
        </div>
        <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-[minmax(280px,1fr)_minmax(0,1.9fr)]">
          <div className={`${card} flex flex-col p-4 sm:p-5`}>
            <div className={`${block} h-6 w-44`} />
            <div className="mt-3 flex flex-wrap gap-3">
              {Array.from({ length: 3 }, (_, index) => (
                <div key={index} className={`${block} h-3 w-20`} />
              ))}
            </div>
            <div className="mt-6 space-y-1">
              {Array.from({ length: 5 }, (_, index) => (
                <div key={index} className="space-y-2 p-3">
                  <div className={`${block} h-4 w-32`} />
                  <div className={`${block} h-3 w-36`} />
                  <div className={`${block} h-3 w-28`} />
                </div>
              ))}
            </div>
            <div className={`${block} mt-5 h-11 w-full lg:mt-auto`} />
            <div className={`${block} mt-2 h-3 w-48 max-w-full`} />
          </div>
          <div className={`${card} min-w-0 p-5 sm:p-6`}>
            <div className="flex flex-wrap justify-between gap-3">
              <div className="space-y-2">
                <div className={`${block} h-8 w-40`} />
                <div className={`${block} h-3 w-56 max-w-full`} />
              </div>
              <div className={`${block} h-7 w-28`} />
            </div>
            <div className="mt-7 grid gap-6 sm:grid-cols-2">
              <div className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface2)] p-5">
                <div className="h-3 w-32 rounded bg-[var(--hype-surface)]" />
                <div className="mt-5 h-6 w-36 rounded bg-[var(--hype-surface)]" />
                <div className="mt-4 space-y-2">
                  {Array.from({ length: 4 }, (_, index) => (
                    <div
                      key={index}
                      className="h-4 w-full max-w-48 rounded bg-[var(--hype-surface)]"
                    />
                  ))}
                </div>
                <div className="mt-4 h-10 w-full rounded bg-[var(--hype-surface)]" />
              </div>
              <div>
                <div className={`${block} h-6 w-36`} />
                <div className="mt-4 space-y-3">
                  {Array.from({ length: 4 }, (_, index) => (
                    <div key={index} className="space-y-2">
                      <div className={`${block} h-4 w-36`} />
                      <div className={`${block} h-3 w-24`} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className={`${block} mt-7 h-4 w-32`} />
            <div className={`${block} mt-3 h-24 w-full`} />
            <div className={`${block} mt-3 h-3 w-full max-w-lg`} />
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {Array.from({ length: 3 }, (_, index) => (
                <div key={index} className={`${block} h-11 w-full`} />
              ))}
            </div>
            <div className={`${block} mt-3 h-3 w-64 max-w-full`} />
          </div>
        </div>
        <div className="mt-8 flex flex-wrap justify-between gap-3">
          <div className={`${block} h-3 w-56 max-w-full`} />
          <div className={`${block} h-3 w-20`} />
        </div>
      </div>
      <span className="sr-only">Loading verification...</span>
    </div>
  );
}
