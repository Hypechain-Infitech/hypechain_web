const block = "rounded bg-[var(--hype-surface2)]";
const card =
  "rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6";

export default function BrandCollaborationXDetailsLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading collaboration details"
      className="mx-auto min-h-screen max-w-[1500px] p-5 motion-safe:animate-pulse md:p-8"
    >
      <div aria-hidden="true">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-3">
            <div className={`${block} h-9 w-80 max-w-full`} />
            <div className={`${block} h-4 w-96 max-w-full`} />
          </div>
          <div className={`${block} h-10 w-48`} />
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className={card}>
            <div className={`${block} h-3 w-40`} />
            <div className={`${block} mt-5 h-6 w-48 max-w-full`} />
            <div className={`${block} mt-3 h-4 w-48 max-w-full`} />
            <div className="mt-6 flex gap-3">
              <div className={`${block} h-7 w-20`} />
              <div className={`${block} h-7 w-24`} />
            </div>
            <div className="mt-8 space-y-5">
              {Array.from({ length: 5 }, (_, index) => (
                <div key={index} className="space-y-2">
                  <div className={`${block} h-3 w-24`} />
                  <div className={`${block} h-4 w-48 max-w-full`} />
                </div>
              ))}
            </div>
            <div className="space-y-3 pt-12">
              <div className={`${block} h-9 w-full`} />
              <div className={`${block} h-9 w-full`} />
              <div className={`${block} h-3 w-48 max-w-full`} />
              <div className={`${block} h-3 w-40`} />
            </div>
          </div>
          <div className="space-y-6 lg:col-span-2">
            <div className={card}>
              <div className={`${block} h-6 w-56 max-w-full`} />
              <div className={`${block} mt-3 h-3 w-80 max-w-full`} />
              <div className="mt-5 overflow-hidden">
                {Array.from({ length: 4 }, (_, index) => (
                  <div
                    key={index}
                    className="grid min-w-[520px] grid-cols-4 gap-4 border-b border-[var(--hype-line)] py-4"
                  >
                    {Array.from({ length: 4 }, (_, field) => (
                      <div
                        key={field}
                        className={`${block} h-4 w-full max-w-32`}
                      />
                    ))}
                  </div>
                ))}
              </div>
              <div className={`${block} mt-7 h-3 w-96 max-w-full`} />
            </div>
            <div className={card}>
              <div className={`${block} h-6 w-48`} />
              <div className="mt-8 space-y-7">
                {Array.from({ length: 4 }, (_, index) => (
                  <div
                    key={index}
                    className="grid gap-2 sm:grid-cols-[130px_1fr]"
                  >
                    <div className={`${block} h-3 w-20`} />
                    <div className="space-y-2">
                      <div className={`${block} h-4 w-48 max-w-full`} />
                      <div className={`${block} h-3 w-64 max-w-full`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <span className="sr-only">Loading collaboration details...</span>
    </div>
  );
}
