const block = "rounded bg-[var(--hype-surface2)]";

export default function BrandMyStoreLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading my store"
      className="min-h-screen border-t-[7px] border-[var(--hype-pink)] bg-[var(--hype-bg)] px-4 pb-12 pt-7 motion-safe:animate-pulse sm:px-8 lg:px-12"
    >
      <div aria-hidden="true" className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <div
            className={`${block} h-24 w-24 shrink-0 rounded-full sm:h-28 sm:w-28`}
          />
          <div className="min-w-0 flex-1 space-y-3">
            <div className="flex justify-between gap-3">
              <div className={`${block} h-6 w-36`} />
              <div className={`${block} hidden h-10 w-32 sm:block`} />
            </div>
            <div className={`${block} h-3 w-56 max-w-full`} />
            <div className="flex gap-2 pt-2">
              <div className={`${block} h-10 w-28`} />
              <div className={`${block} h-10 w-32`} />
            </div>
          </div>
        </div>
        <div className="mt-7 flex gap-6 border-b border-[var(--hype-line)] pb-3">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className={`${block} h-4 w-20`} />
          ))}
        </div>
        <div className="mt-6 flex gap-2">
          <div className={`${block} h-11 flex-1`} />
          <div className={`${block} h-11 w-24`} />
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }, (_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-sm bg-[var(--hype-surface)] p-1.5"
            >
              <div className={`${block} aspect-[2/1] w-full`} />
              <div className="space-y-2 px-1 pb-1 pt-3">
                <div className={`${block} h-3 w-3/4`} />
                <div className={`${block} h-8 w-full`} />
                <div className={`${block} h-3 w-1/2`} />
                <div className={`${block} h-7 w-full`} />
                <div className={`${block} h-7 w-full`} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">Loading my store...</span>
    </div>
  );
}
