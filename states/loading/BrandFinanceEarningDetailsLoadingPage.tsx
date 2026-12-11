import {
  block,
  card,
  FinanceLoadingHeader,
  FinanceLoadingRows,
  FinanceLoadingShell,
} from "./BrandFinanceLoadingParts";

export default function BrandFinanceEarningDetailsLoadingPage() {
  return (
    <FinanceLoadingShell label="Loading payout details">
      <FinanceLoadingHeader />
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <div className={`${block} h-7 w-24`} />
        <div className={`${block} h-11 w-44`} />
      </div>
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <div className={`${card} lg:min-h-[380px]`}>
            <div className={`${block} h-12 w-36`} />
            <div className={`${block} mt-4 h-4 w-64 max-w-full`} />
            <div className="mt-12">
              <FinanceLoadingRows />
            </div>
          </div>
          <div className={card}>
            <div className={`${block} h-6 w-40`} />
            <div className="mt-7 space-y-2">
              <div className={`${block} h-4 w-48`} />
              <div className={`${block} h-4 w-40`} />
              <div className={`${block} h-4 w-56 max-w-full`} />
            </div>
            <div className="mt-4 flex justify-end">
              <div className={`${block} h-11 w-36`} />
            </div>
          </div>
        </div>
        <div className={`${card} lg:min-h-[545px]`}>
          <div className={`${block} h-6 w-44`} />
          <div className="mt-9 space-y-5">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className={`${block} h-4 w-40`} />
            ))}
          </div>
          <div className={`${block} mt-12 h-4 w-full`} />
        </div>
      </div>
      <div className={`${block} mt-5 h-3 w-56`} />
    </FinanceLoadingShell>
  );
}
