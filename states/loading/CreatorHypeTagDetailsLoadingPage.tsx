const block = "rounded bg-[var(--hype-surface2)]";
const card =
  "rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 lg:min-h-[500px]";

export default function CreatorHypeTagDetailsLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading HypeTag details"
      className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 motion-safe:animate-pulse md:px-9"
    >
      <div aria-hidden="true" className="mx-auto max-w-[1400px]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-3">
            <div className={`${block} h-3 w-20`} />
            <div className={`${block} h-9 w-80 max-w-full`} />
            <div className={`${block} h-4 w-56`} />
          </div>
          <div className={`${block} h-11 w-36`} />
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <div className={`${block} h-7 w-40`} />
          <div className={`${block} h-11 w-40`} />
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className={card}>
            <div className={`${block} h-6 w-52`} />
            <div className={`${block} mt-6 h-9 w-48`} />
            <div className={`${block} mt-8 h-3 w-24`} />
            <div className={`${block} mt-2 h-12 w-full`} />
            <div className="mt-6 flex flex-wrap gap-4">
              <div className={`${block} h-11 w-44`} />
              <div className={`${block} h-11 w-44`} />
            </div>
            <div className={`${block} mt-7 h-3 w-36`} />
            <div className={`${block} mt-2 h-12 w-full`} />
            <div className={`${block} mt-7 h-4 w-64 max-w-full`} />
          </div>
          <div className={card}>
            <div className={`${block} h-6 w-56`} />
            <div className="mt-9 space-y-5">
              {Array.from({ length: 4 }, (_, index) => (
                <div key={index} className="space-y-2">
                  <div className={`${block} h-3 w-28`} />
                  <div className={`${block} h-4 w-40 max-w-full`} />
                </div>
              ))}
            </div>
            <div className={`${block} mt-12 h-3 w-56 max-w-full`} />
          </div>
        </div>
        <div className="mt-7 rounded-xl bg-[var(--hype-soft)] p-6">
          <div className="h-6 w-80 max-w-full rounded bg-[var(--hype-surface)]" />
          <div className="mt-5 h-4 w-full rounded bg-[var(--hype-surface)]" />
        </div>
        <div className={`${block} mt-5 h-3 w-48`} />
      </div>
      <span className="sr-only">Loading HypeTag details...</span>
    </div>
  );
}
