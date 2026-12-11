const block = "rounded bg-[var(--hype-surface2)]";
const card = "rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4 sm:p-6";

export default function AdminSettingsLoadingPage() {
  return (
    <div role="status" aria-label="Loading admin settings" className="mx-auto w-full max-w-[1500px] p-5 motion-safe:animate-pulse md:p-8">
      <div aria-hidden="true">
        <div className="mb-8 space-y-3"><div className={`${block} h-3 w-40`} /><div className={`${block} h-9 w-36`} /><div className={`${block} h-4 w-96 max-w-full`} /></div>
        <div className="grid items-stretch gap-6 lg:grid-cols-[256px_minmax(0,1fr)]">
          <div className="flex min-w-0 flex-col rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-3">
            <div className={`${block} mx-2 my-3 h-3 w-32`} />
            <div className="mt-3 grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-1">
              {Array.from({ length: 6 }, (_, index) => <div key={index} className="px-3 py-3"><div className={`${block} h-4 w-full max-w-36`} /></div>)}
            </div>
            <div className="mt-8 space-y-2 px-2 pb-4 lg:mt-auto"><div className={`${block} h-4 w-full`} /><div className={`${block} h-4 w-3/4`} /></div>
          </div>
          <div className="min-w-0 space-y-6">
            <div className={card}>
              <div className={`${block} h-6 w-40`} />
              <div className={`${block} mt-3 h-4 w-80 max-w-full`} />
              <div className={`${block} mt-3 h-3 w-72 max-w-full`} />
              <div className="mt-7 grid gap-x-8 gap-y-7 sm:grid-cols-2">
                {Array.from({ length: 4 }, (_, index) => <div key={index} className="space-y-2"><div className={`${block} h-3 w-28`} /><div className={`${block} h-11 w-full`} /><div className={`${block} h-3 w-44 max-w-full`} /></div>)}
              </div>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:justify-end"><div className={`${block} h-11 w-full sm:w-36`} /><div className={`${block} h-11 w-full sm:w-36`} /></div>
            </div>
            <div className={card}>
              <div className={`${block} h-6 w-56 max-w-full`} />
              <div className={`${block} mt-2 h-3 w-64 max-w-full`} />
              <div className="mt-7 space-y-6">
                {Array.from({ length: 3 }, (_, index) => <div key={index} className="flex flex-wrap items-center justify-between gap-3"><div className="space-y-2"><div className={`${block} h-4 w-36`} /><div className={`${block} h-3 w-64 max-w-full`} /></div><div className={`${block} h-7 w-36`} /></div>)}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap justify-between gap-3"><div className={`${block} h-3 w-56 max-w-full`} /><div className={`${block} h-3 w-20`} /></div>
      </div>
      <span className="sr-only">Loading admin settings...</span>
    </div>
  );
}
