const block = "rounded bg-[var(--hype-surface2)]";
const card =
  "rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5 sm:p-6";

export default function BrandInvitationDetailsLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading invitation details"
      className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-4 pb-16 pt-8 motion-safe:animate-pulse sm:px-6 md:px-8"
    >
      <div aria-hidden="true" className="mx-auto max-w-[1500px]">
        <div className="flex justify-end">
          <div className={`${block} h-4 w-36`} />
        </div>
        <div className="mt-5 flex flex-wrap justify-between gap-4">
          <div className="space-y-3">
            <div className={`${block} h-8 w-48`} />
            <div className={`${block} h-4 w-96 max-w-full`} />
          </div>
          <div className={`${block} h-8 w-28`} />
        </div>
        <div
          className={`${card} mt-9 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between`}
        >
          <div className="flex items-center gap-4 lg:flex-1">
            <div className={`${block} h-16 w-16 shrink-0 rounded-xl`} />
            <div className="space-y-2">
              <div className={`${block} h-6 w-36`} />
              <div className={`${block} h-3 w-40`} />
              <div className={`${block} h-3 w-32`} />
            </div>
          </div>
          <div className="flex gap-10 lg:flex-1 lg:border-l lg:border-[var(--hype-line)] lg:pl-8">
            {Array.from({ length: 2 }, (_, index) => (
              <div key={index} className="space-y-2">
                <div className={`${block} h-6 w-16`} />
                <div className={`${block} h-3 w-20`} />
              </div>
            ))}
          </div>
          <div className={`${block} h-11 w-full lg:w-40`} />
        </div>
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
          <div className="space-y-6">
            <div className={card}>
              <div className={`${block} h-6 w-40`} />
              <div className={`${block} mt-6 h-8 w-48`} />
              <div className={`${block} mt-2 h-3 w-36`} />
              <div className="mt-5 grid gap-6 border-t border-[var(--hype-line)] pt-6 sm:grid-cols-2">
                {Array.from({ length: 2 }, (_, index) => (
                  <div key={index} className="space-y-3">
                    <div className={`${block} h-3 w-36`} />
                    <div className={`${block} h-8 w-28`} />
                    <div className={`${block} h-3 w-24`} />
                  </div>
                ))}
              </div>
              <div className={`${block} mt-6 h-3 w-64 max-w-full`} />
            </div>
            <div className={card}>
              <div className={`${block} h-6 w-40`} />
              <div className={`${block} mt-3 h-4 w-80 max-w-full`} />
            </div>
          </div>
          <div className="space-y-6">
            <div className={card}>
              <div className={`${block} h-6 w-48`} />
              <div className={`${block} mt-3 h-4 w-full`} />
              <div className={`${block} mt-5 h-4 w-full`} />
              <div className={`${block} mt-7 h-11 w-full`} />
              <div className={`${block} mt-3 h-11 w-full`} />
            </div>
            <div className={card}>
              <div className={`${block} h-6 w-24`} />
              <div className={`${block} mt-5 h-4 w-36`} />
              <div className={`${block} mt-2 h-3 w-24`} />
              <div className={`${block} mt-5 h-4 w-40`} />
              <div className={`${block} mt-3 h-4 w-full`} />
            </div>
          </div>
        </div>
      </div>
      <span className="sr-only">Loading invitation details...</span>
    </div>
  );
}
