import {
  block,
  card,
  FinanceLoadingHeader,
  FinanceLoadingShell,
} from "./BrandFinanceLoadingParts";

export default function CreatorEarningLoadingPage() {
  return (
    <FinanceLoadingShell label="Loading earnings">
      <FinanceLoadingHeader />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className={`${card} space-y-3 !p-5`}>
            <div className={`${block} h-3 w-28`} />
            <div className={`${block} h-9 w-32`} />
            <div className={`${block} h-3 w-36`} />
          </div>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap gap-8">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className={`${block} h-4 w-24`} />
        ))}
      </div>
      <div className="mt-9 space-y-4 sm:hidden">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className={`${card} !p-4`}>
            <div className={`${block} h-5 w-36`} />
            <div className={`${block} mt-2 h-3 w-48`} />
            <div className={`${block} mt-4 h-5 w-24`} />
            <div className={`${block} mt-4 h-4 w-40`} />
          </div>
        ))}
      </div>
      <div className="mt-9 hidden overflow-hidden rounded-t-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] sm:block">
        <div className={`${block} h-12 min-w-[650px]`} />
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="grid min-w-[650px] grid-cols-4 gap-4 p-5">
            {Array.from({ length: 4 }, (_, field) => (
              <div key={field} className={`${block} h-4 w-full max-w-32`} />
            ))}
          </div>
        ))}
      </div>
      <div
        className={`${card} mt-7 flex flex-wrap items-center justify-between gap-4`}
      >
        <div className="space-y-3">
          <div className={`${block} h-5 w-48`} />
          <div className={`${block} h-3 w-36`} />
        </div>
        <div className={`${block} h-11 w-36`} />
      </div>
      <div className={`${block} mt-5 h-3 w-56`} />
    </FinanceLoadingShell>
  );
}
