const block = "rounded bg-[var(--hype-surface2)]";

export default function CreatorHypeTagLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading HypeTags"
      className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 motion-safe:animate-pulse md:px-9"
    >
      <div aria-hidden="true" className="mx-auto max-w-[1400px]">
        <div className="space-y-3">
          <div className={`${block} h-3 w-20`} />
          <div className={`${block} h-9 w-96 max-w-full`} />
          <div className={`${block} h-4 w-56`} />
        </div>
        <div className="mt-12 flex gap-7">
          <div className={`${block} h-4 w-20`} />
          <div className={`${block} h-4 w-24`} />
        </div>
        <div className="mt-10 space-y-4 sm:hidden">
          {Array.from({ length: 3 }, (_, index) => (
            <div
              key={index}
              className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4"
            >
              <div className="flex justify-between gap-3">
                <div className={`${block} h-4 w-36`} />
                <div className={`${block} h-4 w-16`} />
              </div>
              <div className="mt-4 space-y-3">
                {Array.from({ length: 2 }, (_, field) => (
                  <div key={field} className="space-y-2">
                    <div className={`${block} h-3 w-20`} />
                    <div className={`${block} h-4 w-48 max-w-full`} />
                  </div>
                ))}
              </div>
              <div className={`${block} mt-4 h-10 w-full`} />
            </div>
          ))}
        </div>
        <div className="mt-10 hidden overflow-hidden rounded-t-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] sm:block">
          <div className={`${block} h-12 min-w-[750px]`} />
          {Array.from({ length: 3 }, (_, index) => (
            <div
              key={index}
              className="grid min-w-[750px] grid-cols-5 gap-4 px-5 py-6"
            >
              {Array.from({ length: 5 }, (_, field) => (
                <div key={field} className={`${block} h-4 w-full max-w-28`} />
              ))}
            </div>
          ))}
        </div>
        <div className="mt-14 rounded-xl bg-[var(--hype-soft)] p-7">
          <div className="h-8 w-96 max-w-full rounded bg-[var(--hype-surface)]" />
          <div className="mt-6 h-4 w-full rounded bg-[var(--hype-surface)]" />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {Array.from({ length: 3 }, (_, index) => (
              <div
                key={index}
                className="h-5 w-40 rounded bg-[var(--hype-surface)]"
              />
            ))}
          </div>
          <div className="mt-11 h-3 w-72 max-w-full rounded bg-[var(--hype-surface)]" />
        </div>
      </div>
      <span className="sr-only">Loading HypeTags...</span>
    </div>
  );
}
