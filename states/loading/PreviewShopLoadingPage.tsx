const block = "rounded bg-[var(--hype-surface2)]";

export default function PreviewShopLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading shop"
      className="min-h-screen bg-[var(--hype-bg)] px-4 pb-28 motion-safe:animate-pulse sm:px-8 lg:px-12"
    >
      <div aria-hidden="true" className="mx-auto max-w-[1400px] pt-12">
        <div className="overflow-hidden rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)]">
          <div className="h-32 bg-[var(--hype-soft)]" />
          <div className="px-5 pb-7 sm:px-8">
            <div
              className={`${block} -mt-12 h-24 w-24 rounded-full border-4 border-[var(--hype-surface)] sm:h-28 sm:w-28`}
            />
            <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-2">
                <div className={`${block} h-3 w-36`} />
                <div className={`${block} h-8 w-56`} />
                <div className={`${block} h-4 w-80 max-w-full`} />
              </div>
              <div className={`${block} h-11 w-40`} />
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-5">
          <div className="space-y-2">
            <div className={`${block} h-3 w-28`} />
            <div className={`${block} h-8 w-48`} />
            <div className={`${block} h-4 w-64 max-w-full`} />
          </div>
          <div className={`${block} h-11 w-full sm:w-72`} />
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {Array.from({ length: 8 }, (_, index) => (
            <div
              key={index}
              className="flex flex-col overflow-hidden rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)]"
            >
              <div className={`${block} aspect-square w-full`} />
              <div className="space-y-3 p-4">
                <div className="flex gap-3">
                  <div className={`${block} h-9 w-9 shrink-0 rounded-full`} />
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className={`${block} h-4 w-28 max-w-full`} />
                    <div className={`${block} h-3 w-full`} />
                  </div>
                </div>
                <div className={`${block} h-8 w-full`} />
                <div className={`${block} h-4 w-20`} />
                <div className={`${block} h-10 w-full`} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">Loading shop...</span>
    </div>
  );
}
