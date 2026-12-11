const block = "rounded bg-[var(--hype-surface2)]";
const card =
  "rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)]";

export default function BrandInvitationLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading invitations"
      className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 motion-safe:animate-pulse md:px-8"
    >
      <div aria-hidden="true" className="mx-auto max-w-[1500px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-3">
            <div className={`${block} h-3 w-36`} />
            <div className={`${block} h-9 w-44`} />
            <div className={`${block} h-4 w-80 max-w-full`} />
          </div>
          <div className={`${block} h-11 w-full sm:w-40`} />
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className={`${card} space-y-3 p-5`}>
              <div className={`${block} h-4 w-32`} />
              <div className={`${block} h-9 w-20`} />
              <div className={`${block} h-3 w-32`} />
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
          <div className="flex flex-wrap gap-8">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className={`${block} h-4 w-24`} />
            ))}
          </div>
          <div className={`${block} h-11 w-full sm:w-40`} />
        </div>
        <div className="mt-5 space-y-4 sm:hidden">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className={`${card} p-4`}>
              <div className="flex justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className={`${block} h-11 w-11`} />
                  <div className={`${block} h-4 w-28`} />
                </div>
                <div className={`${block} h-7 w-20`} />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {Array.from({ length: 3 }, (_, field) => (
                  <div key={field} className="space-y-2">
                    <div className={`${block} h-3 w-20`} />
                    <div className={`${block} h-4 w-24`} />
                  </div>
                ))}
              </div>
              <div className={`${block} mt-4 h-10 w-full`} />
            </div>
          ))}
        </div>
        <div className={`${card} mt-5 hidden overflow-hidden sm:block`}>
          <div className={`${block} h-12 min-w-[750px]`} />
          {Array.from({ length: 3 }, (_, index) => (
            <div
              key={index}
              className="grid min-w-[750px] grid-cols-6 gap-4 border-t border-[var(--hype-line)] p-5"
            >
              {Array.from({ length: 6 }, (_, field) => (
                <div key={field} className={`${block} h-5 w-full max-w-28`} />
              ))}
            </div>
          ))}
        </div>
        <div className="mt-7 rounded-xl bg-[var(--hype-soft)] p-6">
          <div className="h-6 w-64 max-w-full rounded bg-[var(--hype-surface)]" />
          <div className="mt-3 h-4 w-full max-w-xl rounded bg-[var(--hype-surface)]" />
        </div>
      </div>
      <span className="sr-only">Loading invitations...</span>
    </div>
  );
}
