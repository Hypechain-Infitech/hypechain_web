const block = "rounded bg-[var(--hype-surface2)]";

export default function CreatorIdentityLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading identity verification"
      className="mx-auto w-full max-w-[1200px] p-5 motion-safe:animate-pulse md:p-8"
    >
      <div aria-hidden="true">
        <div className="mb-10 space-y-3">
          <div className={`${block} h-3 w-16`} />
          <div className={`${block} h-9 w-72 max-w-full`} />
          <div className={`${block} h-4 w-56`} />
        </div>
        <div className="mb-8 flex flex-wrap gap-x-8 gap-y-3">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className={`${block} h-4 w-32`} />
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 lg:col-span-2">
            <div className="flex flex-wrap justify-between gap-4">
              <div className="space-y-3">
                <div className={`${block} h-6 w-48`} />
                <div className={`${block} h-4 w-72 max-w-full`} />
              </div>
              <div className={`${block} h-7 w-32`} />
            </div>
            <div className="mt-8 border-t border-[var(--hype-line)] pt-6">
              <div className={`${block} h-4 w-64 max-w-full`} />
              <div className={`${block} mt-5 h-10 w-36`} />
            </div>
          </div>
          <div className="rounded-lg bg-[var(--hype-soft)] p-6">
            <div className="h-6 w-6 rounded bg-[var(--hype-surface)]" />
            <div className="mt-5 h-6 w-48 rounded bg-[var(--hype-surface)]" />
            <div className="mt-4 h-4 w-full rounded bg-[var(--hype-surface)]" />
            <div className="mt-2 h-4 w-3/4 rounded bg-[var(--hype-surface)]" />
          </div>
        </div>
      </div>
      <span className="sr-only">Loading identity verification...</span>
    </div>
  );
}
