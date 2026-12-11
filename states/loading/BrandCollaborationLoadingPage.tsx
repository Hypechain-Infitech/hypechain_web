const block = "rounded bg-[var(--hype-surface2)]";

export default function BrandCollaborationLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading collaborations"
      className="min-h-[calc(100vh-72px)] min-w-0 bg-[var(--hype-bg)] px-4 pb-16 pt-6 motion-safe:animate-pulse sm:px-6 md:px-9 md:pb-20 md:pt-9"
    >
      <div aria-hidden="true" className="mx-auto min-w-0 max-w-[1400px]">
        <div className="space-y-3">
          <div className={`${block} h-3 w-28`} />
          <div className={`${block} h-9 w-80 max-w-full`} />
          <div className={`${block} h-4 w-56 max-w-full`} />
        </div>
        <div className="mt-8 flex max-w-full gap-6 overflow-hidden border-b border-[var(--hype-line)] pb-3 pt-2 sm:mt-12 sm:gap-8">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className={`${block} h-4 w-24 shrink-0`} />
          ))}
        </div>
        <div className="mt-7 grid min-w-0 gap-4 sm:mt-11 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <div
              key={index}
              className="flex min-w-0 flex-col rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5 sm:min-h-[478px] sm:p-6"
            >
              <div className={`${block} h-3 w-24`} />
              <div className={`${block} mt-7 h-7 w-28`} />
              <div className={`${block} mt-6 h-7 w-48 max-w-full sm:mt-9`} />
              <div className={`${block} mt-6 h-4 w-48 max-w-full`} />
              <div className={`${block} mt-7 h-1.5 w-full rounded-full`} />
              <div className={`${block} mt-10 h-4 w-40`} />
              <div className={`${block} mt-7 h-4 w-24`} />
              <div className={`${block} mt-8 h-11 w-full sm:mt-auto`} />
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">Loading collaborations...</span>
    </div>
  );
}
