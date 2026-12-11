const block = "rounded bg-[var(--hype-surface2)]";

export default function CreatorProfileLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading creator profile"
      className="mx-auto w-full max-w-[1200px] animate-pulse p-5 motion-reduce:animate-none md:p-8"
    >
      <span className="sr-only">Loading creator profile...</span>
      <div aria-hidden="true">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-5">
          <div>
            <div className={`${block} mb-3 h-4 w-16`} />
            <div className={`${block} h-9 w-72 max-w-full md:h-10`} />
            <div className={`${block} mt-2 h-5 w-56`} />
          </div>
          <div className={`${block} h-10 w-32`} />
        </div>
        <div className="mb-8 flex flex-wrap gap-x-8 gap-y-3">
          {["w-14", "w-36", "w-36", "w-36"].map((width, item) => (
            <div key={item} className={`${block} h-5 ${width}`} />
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          <section className="space-y-6 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 lg:col-span-2">
            <div>
              <div className={`${block} h-7 w-32`} />
              <div className={`${block} mt-1 h-5 w-72 max-w-full`} />
            </div>
            {["w-20", "w-24", "w-24", "w-7"].map((width, item) => (
              <div key={width + item}>
                <div className={`${block} h-5 ${width}`} />
                <div
                  className={`${block} mt-2 w-full rounded-lg border border-[var(--hype-line)] ${item === 3 ? "h-24" : "h-[46px]"}`}
                />
              </div>
            ))}
            <div className={`${block} h-4 w-64 max-w-full`} />
          </section>
          <aside className="space-y-6">
            <section className="rounded-lg bg-[var(--hype-soft)] p-6">
              <div className={`${block} h-7 w-56 max-w-full`} />
              <div className={`${block} mt-10 h-4 w-36`} />
              <div className={`${block} mt-3 h-7 w-48 max-w-full`} />
              <div className="mt-6 space-y-1">
                <div className={`${block} h-4 w-36`} />
                <div className={`${block} h-4 w-40`} />
              </div>
              <div className="mt-8 space-y-2">
                <div className={`${block} h-4 w-full`} />
                <div className={`${block} h-4 w-4/5`} />
              </div>
            </section>
            <div className="flex h-[42px] items-center justify-center rounded-lg border border-[var(--hype-line)]">
              <div className={`${block} h-5 w-48 max-w-full`} />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
