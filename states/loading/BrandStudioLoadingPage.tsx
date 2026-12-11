const block = "rounded bg-[var(--hype-surface2)]";

export default function BrandStudioLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading content review"
      className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 motion-safe:animate-pulse md:px-8"
    >
      <div aria-hidden="true" className="mx-auto max-w-[1500px]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-3">
            <div className={`${block} h-3 w-40`} />
            <div className={`${block} h-9 w-48`} />
            <div className={`${block} h-4 w-64 max-w-full`} />
          </div>
          <div className={`${block} h-8 w-32`} />
        </div>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-b border-[var(--hype-line)] pb-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className={`${block} h-4 w-28`} />
          ))}
        </div>
        <div className={`${block} mt-7 h-4 w-64 max-w-full`} />
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <div
              key={index}
              className="flex min-h-[190px] flex-col rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5"
            >
              <div className="flex items-center gap-3">
                <div className={`${block} h-11 w-11 rounded-lg`} />
                <div className="space-y-2">
                  <div className={`${block} h-4 w-28`} />
                  <div className={`${block} h-3 w-32`} />
                </div>
              </div>
              <div className={`${block} mt-6 h-6 w-40`} />
              <div className={`${block} mt-2 h-3 w-48 max-w-full`} />
              <div className={`${block} mt-5 h-4 w-32`} />
            </div>
          ))}
        </div>
        <div className={`${block} mt-8 h-3 w-48`} />
      </div>
      <span className="sr-only">Loading content review...</span>
    </div>
  );
}
