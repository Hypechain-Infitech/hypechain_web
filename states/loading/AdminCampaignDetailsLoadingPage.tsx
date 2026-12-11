const block = "rounded bg-[var(--hype-surface2)]";
const card =
  "rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6";

export default function AdminCampaignDetailsLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading campaign details"
      className="mx-auto min-h-screen max-w-[1500px] p-5 motion-safe:animate-pulse md:p-8"
    >
      <div aria-hidden="true">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="space-y-3">
            <div className={`${block} h-3 w-40`} />
            <div className={`${block} h-9 w-64 max-w-full`} />
            <div className={`${block} h-4 w-96 max-w-full`} />
          </div>
          <div className={`${block} h-10 w-full sm:w-40`} />
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className={card}>
            <div className={`${block} h-3 w-36`} />
            <div className={`${block} mt-5 h-6 w-48 max-w-full`} />
            <div className={`${block} mt-3 h-4 w-32`} />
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
              <div className={`${block} h-3 w-56 max-w-full`} />
            </div>
          </div>
          <div className="space-y-6 lg:col-span-2">
            <div className={card}>
              <div className={`${block} h-6 w-44`} />
              <div className={`${block} mt-3 h-3 w-full max-w-lg`} />
              <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {Array.from({ length: 3 }, (_, index) => (
                  <div key={index} className="space-y-2">
                    <div className={`${block} h-3 w-24`} />
                    <div className={`${block} h-8 w-20`} />
                  </div>
                ))}
              </div>
              <div className="mt-4 space-y-4 border-t border-[var(--hype-line)] pt-5">
                <div className={`${block} h-5 w-36`} />
                <div className={`${block} h-4 w-full`} />
                <div className={`${block} h-4 w-3/4`} />
              </div>
            </div>
            <div className="sm:rounded-lg sm:border sm:border-[var(--hype-line)] sm:bg-[var(--hype-surface)] sm:p-6">
              <div className={`${block} h-6 w-52`} />
              <div className={`${block} mt-3 h-3 w-72 max-w-full`} />
              <div className="mt-5 space-y-4 sm:hidden">
                {Array.from({ length: 3 }, (_, index) => (
                  <div
                    key={index}
                    className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4"
                  >
                    <div className="flex justify-between gap-3">
                      <div className={`${block} h-4 w-32`} />
                      <div className={`${block} h-4 w-20`} />
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      {Array.from({ length: 2 }, (_, field) => (
                        <div key={field} className="space-y-2">
                          <div className={`${block} h-3 w-24`} />
                          <div className={`${block} h-4 w-28 max-w-full`} />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 hidden overflow-hidden sm:block">
                {Array.from({ length: 4 }, (_, index) => (
                  <div
                    key={index}
                    className="grid min-w-[560px] grid-cols-4 gap-4 border-b border-[var(--hype-line)] py-4"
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
              <div className={`${block} mt-5 h-9 w-full sm:w-48`} />
            </div>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap justify-between gap-2">
          <div className={`${block} h-3 w-64 max-w-full`} />
          <div className={`${block} h-3 w-20`} />
        </div>
      </div>
      <span className="sr-only">Loading campaign details...</span>
    </div>
  );
}
