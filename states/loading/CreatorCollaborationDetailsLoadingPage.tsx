const block = "rounded bg-[var(--hype-surface2)]";
const card =
  "rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6";

export default function CreatorCollaborationDetailsLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading collaboration details"
      className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 motion-safe:animate-pulse md:px-9"
    >
      <div aria-hidden="true" className="mx-auto max-w-[1400px]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-3">
            <div className={`${block} h-3 w-28`} />
            <div className={`${block} h-9 w-80 max-w-full`} />
            <div className={`${block} h-4 w-56 max-w-full`} />
          </div>
          <div className={`${block} h-11 w-48`} />
        </div>
        <div className={`${block} mt-8 h-7 w-36`} />
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-b border-[var(--hype-line)] pb-4">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className={`${block} h-4 w-20`} />
          ))}
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[var(--hype-soft)] p-5">
          <div className="space-y-2">
            <div className="h-4 w-40 rounded bg-[var(--hype-surface)]" />
            <div className="h-4 w-64 max-w-full rounded bg-[var(--hype-surface)]" />
          </div>
          <div className="h-11 w-40 rounded bg-[var(--hype-surface)]" />
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className={`${card} lg:min-h-[288px]`}>
            <div className={`${block} h-6 w-52`} />
            <div className="mt-8 flex flex-wrap gap-5">
              {Array.from({ length: 5 }, (_, index) => (
                <div key={index} className={`${block} h-4 w-20`} />
              ))}
            </div>
            <div className="mt-12 grid grid-cols-2 gap-6">
              {Array.from({ length: 2 }, (_, index) => (
                <div key={index} className="space-y-2">
                  <div className={`${block} h-9 w-24`} />
                  <div className={`${block} h-4 w-36 max-w-full`} />
                </div>
              ))}
            </div>
          </div>
          <div className={`${card} lg:min-h-[288px]`}>
            <div className={`${block} h-6 w-40`} />
            <div className={`${block} mt-8 h-4 w-36`} />
            <div className={`${block} mt-4 h-3 w-48 max-w-full`} />
            <div className={`${block} mt-10 h-11 w-full`} />
          </div>
        </div>
        <div className="mt-10">
          <div className={`${block} h-6 w-32`} />
          <div className="mt-4 space-y-4 sm:hidden">
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className={`${card} space-y-4 !p-4`}>
                <div className={`${block} h-4 w-40`} />
                <div className={`${block} h-4 w-full`} />
              </div>
            ))}
          </div>
          <div className="mt-4 hidden overflow-hidden rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] sm:block">
            {Array.from({ length: 4 }, (_, index) => (
              <div
                key={index}
                className="grid min-w-[650px] grid-cols-4 gap-4 p-5"
              >
                {Array.from({ length: 4 }, (_, field) => (
                  <div key={field} className={`${block} h-4 w-full max-w-28`} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <span className="sr-only">Loading collaboration details...</span>
    </div>
  );
}
