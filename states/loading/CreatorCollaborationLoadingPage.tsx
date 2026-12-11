const block = "rounded bg-[var(--hype-surface2)]";

export default function CreatorCollaborationLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading collaborations"
      className="min-h-[calc(100vh-72px)] min-w-0 bg-[var(--hype-bg)] px-5 pb-20 pt-9 motion-safe:animate-pulse md:px-9"
    >
      <div aria-hidden="true" className="mx-auto min-w-0 max-w-[1400px]">
        <div className="space-y-3">
          <div className={`${block} h-3 w-28`} />
          <div className={`${block} h-9 w-80 max-w-full`} />
          <div className={`${block} h-4 w-56 max-w-full`} />
        </div>
        <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3">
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
