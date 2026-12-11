import {
  block,
  card,
  FinanceLoadingHeader,
  FinanceLoadingRows,
  FinanceLoadingShell,
} from "./BrandFinanceLoadingParts";

export default function CreatorEarningWithdrawLoadingPage() {
  return (
    <FinanceLoadingShell label="Loading withdrawal">
      <FinanceLoadingHeader />
      <div className="mt-10 grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
        <div className={card}>
          <div className={`${block} h-6 w-32`} />
          <div className={`${block} mt-8 h-24 w-full`} />
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2">
              <div className={`${block} h-4 w-28`} />
              <div className={`${block} h-4 w-40`} />
            </div>
            <div className={`${block} h-11 w-36`} />
          </div>
          <div className="mt-8 space-y-5">
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className="space-y-2">
                <div className={`${block} h-4 w-32`} />
                <div className={`${block} h-11 w-full`} />
              </div>
            ))}
          </div>
          <div className={`${block} mt-5 h-3 w-64 max-w-full`} />
          <div className={`${block} mt-9 h-11 w-full`} />
        </div>
        <div className="space-y-6">
          <div className={card}>
            <div className={`${block} h-6 w-36`} />
            <div className="mt-8">
              <FinanceLoadingRows count={2} />
            </div>
            <div className={`${block} mt-8 h-4 w-full`} />
            <div className={`${block} mt-6 h-4 w-40`} />
          </div>
          <div className={`${card} flex justify-between gap-4`}>
            <div className="space-y-2">
              <div className={`${block} h-4 w-28`} />
              <div className={`${block} h-3 w-40`} />
            </div>
            <div className={`${block} h-7 w-16`} />
          </div>
        </div>
      </div>
    </FinanceLoadingShell>
  );
}
