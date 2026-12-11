import {
  block,
  card,
  FinanceLoadingHeader,
  FinanceLoadingRows,
  FinanceLoadingShell,
} from "./BrandFinanceLoadingParts";

export default function BrandFinanceDetailsLoadingPage() {
  return (
    <FinanceLoadingShell label="Loading finance details">
      <FinanceLoadingHeader />
      <div className="mt-9 grid gap-5 sm:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className={card}>
            <div className={`${block} h-3 w-28`} />
            <div className={`${block} mt-3 h-9 w-32`} />
          </div>
        ))}
      </div>
      <div className={`${card} mt-6`}>
        <div className={`${block} h-6 w-32`} />
        <div className={`${block} mt-3 h-4 w-40`} />
        <div className={`${block} mt-4 h-2 w-full rounded-full`} />
      </div>
      <div className="mt-8">
        <div className={`${block} h-6 w-48`} />
        <div className={`${card} mt-4`}>
          <FinanceLoadingRows count={3} />
        </div>
      </div>
      <div className={`${block} mt-6 h-3 w-56`} />
    </FinanceLoadingShell>
  );
}
