import {
  block,
  card,
  FinanceLoadingHeader,
  FinanceLoadingShell,
} from "./BrandFinanceLoadingParts";

export default function BrandCampaignFinanceLoadingDetails() {
  return (
    <FinanceLoadingShell label="Loading campaign finances">
      <FinanceLoadingHeader />
      <div className="mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className={`${card} !p-5`}>
            <div className={`${block} h-4 w-32`} />
            <div className={`${block} mt-4 h-9 w-28`} />
            <div className={`${block} mt-2 h-3 w-36 max-w-full`} />
          </div>
        ))}
      </div>
      <div className="mt-6 grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-6">
          <div className={card}>
            <div className="flex flex-wrap justify-between gap-4">
              <div className="space-y-2">
                <div className={`${block} h-6 w-36`} />
                <div className={`${block} h-4 w-72 max-w-full`} />
              </div>
              <div className={`${block} h-7 w-24 rounded-full`} />
            </div>
            <div className={`${block} mt-8 h-2.5 w-full rounded-full`} />
            <div className="mt-4 flex justify-between gap-3">
              <div className={`${block} h-4 w-24`} />
              <div className={`${block} h-4 w-24`} />
            </div>
          </div>
          <div className="overflow-hidden rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)]">
            <div className="flex flex-wrap justify-between gap-3 p-6">
              <div className="space-y-2">
                <div className={`${block} h-6 w-48`} />
                <div className={`${block} h-4 w-64 max-w-full`} />
              </div>
              <div className={`${block} h-7 w-28 rounded-full`} />
            </div>
            <div className="overflow-hidden">
              <div className={`${block} h-12 min-w-[620px]`} />
              {Array.from({ length: 3 }, (_, index) => (
                <div
                  key={index}
                  className="grid min-w-[620px] grid-cols-4 gap-4 border-b border-[var(--hype-line)] px-6 py-5"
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
            <div className={`${block} m-6 h-3 w-80 max-w-full`} />
          </div>
        </div>
        <div className="space-y-6">
          <div className={card}>
            <div className={`${block} h-6 w-36`} />
            <div className={`${block} mt-5 h-20 w-full`} />
            <div className={`${block} mt-5 h-11 w-full`} />
            <div className={`${block} mt-5 h-4 w-full`} />
            <div className="mt-5 space-y-5">
              {Array.from({ length: 2 }, (_, index) => (
                <div key={index} className="space-y-2">
                  <div className={`${block} h-3 w-36`} />
                  <div className={`${block} h-11 w-full`} />
                </div>
              ))}
            </div>
            <div className={`${block} mt-5 h-11 w-full`} />
          </div>
          <div className={card}>
            <div className={`${block} h-10 w-10`} />
            <div className={`${block} mt-5 h-5 w-36`} />
            <div className={`${block} mt-3 h-4 w-full`} />
            <div className={`${block} mt-2 h-4 w-3/4`} />
            <div className={`${block} mt-6 h-4 w-32`} />
          </div>
        </div>
      </div>
      <div className={`${block} mt-6 h-3 w-56`} />
    </FinanceLoadingShell>
  );
}
