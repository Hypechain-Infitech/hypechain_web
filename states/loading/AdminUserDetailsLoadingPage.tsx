const block = "rounded bg-[var(--hype-surface2)]";
const card =
  "rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6";

export default function AdminUserDetailsLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading user details"
      className="mx-auto min-h-screen max-w-[1500px] p-5 motion-safe:animate-pulse md:p-8"
    >
      <div aria-hidden="true">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="flex min-w-0 items-center gap-4">
            <div className={`${block} h-16 w-16 shrink-0 rounded-full`} />
            <div className="min-w-0 space-y-3">
              <div className={`${block} h-9 w-48 max-w-full`} />
              <div className={`${block} h-4 w-96 max-w-full`} />
            </div>
          </div>
          <div className={`${block} h-10 w-full`} />
        </div>
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-3">
          <div className={`${card} space-y-6`}>
            <div className={`${block} h-3 w-28`} />
            <div className="space-y-3">
              <div className={`${block} h-6 w-40`} />
              <div className={`${block} h-4 w-52 max-w-full`} />
            </div>
            <div className="flex gap-3">
              <div className={`${block} h-7 w-20`} />
              <div className={`${block} h-7 w-24`} />
            </div>
            <div className="space-y-5">
              {Array.from({ length: 6 }, (_, index) => (
                <div key={index} className="space-y-2">
                  <div className={`${block} h-3 w-24`} />
                  <div className={`${block} h-4 w-40 max-w-full`} />
                </div>
              ))}
            </div>
            <div className="space-y-3 pt-4">
              <div className={`${block} h-10 w-full`} />
              <div className={`${block} h-10 w-full`} />
              <div className={`${block} h-3 w-56 max-w-full`} />
            </div>
          </div>
          <div className="space-y-6 lg:col-span-2">
            <div className={card}>
              <div className={`${block} h-6 w-40`} />
              <div className="mt-5 flex flex-wrap gap-5">
                {Array.from({ length: 4 }, (_, index) => (
                  <div key={index} className={`${block} h-4 w-20`} />
                ))}
              </div>
              <div className="mt-9 grid gap-6 sm:grid-cols-3">
                {Array.from({ length: 3 }, (_, index) => (
                  <div key={index} className="space-y-2">
                    <div className={`${block} h-3 w-28`} />
                    <div className={`${block} h-9 w-20`} />
                  </div>
                ))}
              </div>
              <div className="mt-10 space-y-3">
                <div className={`${block} h-5 w-48`} />
                <div className={`${block} h-4 w-64 max-w-full`} />
                <div className={`${block} h-4 w-80 max-w-full`} />
                <div className={`${block} h-4 w-56 max-w-full`} />
              </div>
            </div>
            <div className={card}>
              <div className={`${block} h-6 w-36`} />
              <div className="mt-7 space-y-8">
                {Array.from({ length: 3 }, (_, index) => (
                  <div
                    key={index}
                    className="grid gap-2 sm:grid-cols-[160px_1fr]"
                  >
                    <div className={`${block} h-3 w-24`} />
                    <div className={`${block} h-4 w-64 max-w-full`} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <span className="sr-only">Loading user details...</span>
    </div>
  );
}
