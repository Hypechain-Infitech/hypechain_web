const block = "rounded bg-[var(--hype-surface2)]";
const card =
  "rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)]";

export default function CreatorInvitationDetailsLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading invitation details"
      className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 motion-safe:animate-pulse md:px-9"
    >
      <div aria-hidden="true" className="mx-auto max-w-[1400px]">
        <div className="relative sm:pr-44">
          <div
            className={`${block} mb-5 h-10 w-40 sm:absolute sm:right-0 sm:top-0 sm:mb-0`}
          />
          <div className="space-y-3">
            <div className={`${block} h-3 w-24`} />
            <div className={`${block} h-9 w-80 max-w-full`} />
            <div className={`${block} h-4 w-56`} />
          </div>
        </div>
        <div className={`${block} mt-8 h-7 w-36`} />
        <div className="mt-7 grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
          <div className={`${card} p-7 lg:min-h-[650px]`}>
            <div className={`${block} h-3 w-24`} />
            <div className={`${block} mt-7 h-9 w-64 max-w-full`} />
            <div className={`${block} mt-7 h-5 w-full`} />
            <div className={`${block} mt-2 h-5 w-3/4`} />
            <div className={`${block} mt-10 h-3 w-32`} />
            <div className={`${block} mt-12 h-3 w-24`} />
            <div className={`${block} mt-6 h-4 w-full`} />
            <div className={`${block} mt-2 h-4 w-3/4`} />
            <div className="mt-16 space-y-2">
              {Array.from({ length: 3 }, (_, index) => (
                <div key={index} className={`${block} h-4 w-56 max-w-full`} />
              ))}
            </div>
            <div className={`${block} mt-20 h-3 w-80 max-w-full`} />
          </div>
          <div className={`${card} p-6 lg:min-h-[485px]`}>
            <div className={`${block} h-8 w-44`} />
            <div className={`${block} mt-6 h-4 w-40`} />
            <div className={`${block} mt-14 h-4 w-full`} />
            <div className={`${block} mt-2 h-4 w-3/4`} />
            <div className="mt-16 space-y-4">
              <div className={`${block} h-11 w-full`} />
              <div className={`${block} h-11 w-full`} />
            </div>
            <div className={`${block} mt-9 h-3 w-36`} />
            <div className={`${block} mt-4 h-3 w-40`} />
          </div>
        </div>
      </div>
      <span className="sr-only">Loading invitation details...</span>
    </div>
  );
}
