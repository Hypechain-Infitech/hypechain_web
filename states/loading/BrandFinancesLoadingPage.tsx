import {
  block,
  card,
  FinanceLoadingHeader,
  FinanceLoadingRows,
  FinanceLoadingShell,
} from "./BrandFinanceLoadingParts";

export default function BrandFinancesLoadingPage() {
  return (
    <FinanceLoadingShell label="Loading finances">
      <FinanceLoadingHeader />
      <div className="mt-7 flex flex-wrap justify-between gap-4">
        <div className={`${block} h-11 w-36`} />
        <div className={`${block} h-11 w-44`} />
      </div>
      <div className="mt-5 grid gap-6 md:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className={`${card} space-y-3`}>
            <div className={`${block} h-4 w-28`} />
            <div className={`${block} h-9 w-32`} />
            <div className={`${block} h-3 w-36`} />
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className={card}>
          <div className={`${block} h-5 w-40`} />
          <div className="mt-6">
            <FinanceLoadingRows />
          </div>
        </div>
        <div className={card}>
          <div className={`${block} h-5 w-40`} />
          <div className={`${block} mt-4 h-9 w-32`} />
          <div className={`${block} mt-4 h-4 w-40`} />
          <div className={`${block} mt-4 h-11 w-40`} />
        </div>
      </div>
      <div className="mt-9">
        <div className={`${block} h-6 w-36`} />
        <div className="mt-4 flex gap-4">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className={`${block} h-3 w-24`} />
          ))}
        </div>
        <div className="mt-6 space-y-4 sm:hidden">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className={card}>
              <div className={`${block} h-5 w-40`} />
              <div className="mt-4">
                <FinanceLoadingRows count={3} />
              </div>
              <div className={`${block} mt-4 h-10 w-full`} />
            </div>
          ))}
        </div>
        <div className="mt-6 hidden overflow-hidden rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] sm:block">
          <div className={`${block} h-12 min-w-[800px]`} />
          {Array.from({ length: 3 }, (_, index) => (
            <div
              key={index}
              className="grid min-w-[800px] grid-cols-6 gap-4 border-t border-[var(--hype-line)] p-5"
            >
              {Array.from({ length: 6 }, (_, field) => (
                <div key={field} className={`${block} h-4 w-full max-w-28`} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </FinanceLoadingShell>
  );
}
