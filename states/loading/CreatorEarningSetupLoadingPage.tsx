import {
  block,
  card,
  FinanceLoadingHeader,
  FinanceLoadingShell,
} from "./BrandFinanceLoadingParts";

export default function CreatorEarningSetupLoadingPage() {
  return (
    <FinanceLoadingShell label="Loading payout setup">
      <FinanceLoadingHeader />
      <div className="mt-11 flex flex-wrap gap-7">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className={`${block} h-4 w-24`} />
        ))}
      </div>
      <div className="mt-9 grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
        <div className={card}>
          <div className={`${block} h-8 w-40`} />
          <div className={`${block} mt-3 h-4 w-full max-w-md`} />
          <div className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2">
            {Array.from({ length: 6 }, (_, index) => (
              <div
                key={index}
                className={
                  index === 2 || index === 5
                    ? "space-y-2 sm:col-span-2"
                    : "space-y-2"
                }
              >
                <div className={`${block} h-3 w-32`} />
                <div className={`${block} h-12 w-full`} />
              </div>
            ))}
          </div>
          <div className={`${block} mt-9 h-4 w-80 max-w-full`} />
          <div className={`${block} mt-7 h-11 w-44`} />
        </div>
        <div className={`${card} lg:min-h-[430px]`}>
          <div className={`${block} h-6 w-52`} />
          <div className={`${block} mt-3 h-3 w-32`} />
          <div className="mt-7 space-y-5">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className={`${block} h-4 w-40`} />
            ))}
          </div>
          <div className={`${block} mt-16 h-4 w-full`} />
        </div>
      </div>
      <div className={`${card} mt-6`}>
        <div className={`${block} h-6 w-44`} />
        <div className={`${block} mt-2 h-4 w-72 max-w-full`} />
        <div className="mt-6 grid max-w-2xl gap-5 sm:grid-cols-2">
          {Array.from({ length: 2 }, (_, index) => (
            <div key={index} className="space-y-2">
              <div className={`${block} h-4 w-24`} />
              <div className={`${block} h-11 w-full`} />
            </div>
          ))}
        </div>
        <div className={`${block} mt-6 h-11 w-44`} />
      </div>
    </FinanceLoadingShell>
  );
}
