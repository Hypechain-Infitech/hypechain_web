import {
  block,
  card,
  FinanceLoadingHeader,
  FinanceLoadingShell,
} from "./BrandFinanceLoadingParts";

export default function BrandAddFundsLoadingPage() {
  return (
    <FinanceLoadingShell label="Loading funds management">
      <FinanceLoadingHeader />
      <div className="mt-10 grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
        <div className={card}>
          <div className={`${block} grid grid-cols-2 gap-2 p-1`}>
            <div className="h-11 rounded bg-[var(--hype-surface)]" />
            <div className="h-11 rounded bg-[var(--hype-surface)]" />
          </div>
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="mt-8 space-y-2">
              <div className={`${block} h-3 w-36`} />
              <div className={`${block} h-14 w-full rounded-xl`} />
            </div>
          ))}
          <div className={`${block} mt-8 h-14 w-full rounded-xl`} />
          <div className={`${block} mx-auto mt-4 h-3 w-full max-w-md`} />
        </div>
        <div className={card}>
          <div className={`${block} h-6 w-40`} />
          <div className={`${block} mt-7 h-3 w-36`} />
          <div className={`${block} mt-2 h-9 w-28`} />
          <div className={`${block} mt-7 h-4 w-full`} />
          <div className={`${block} mt-2 h-4 w-3/4`} />
        </div>
      </div>
    </FinanceLoadingShell>
  );
}
