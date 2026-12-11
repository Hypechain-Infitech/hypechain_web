import type { ReactNode } from "react";

export const block = "rounded bg-[var(--hype-surface2)]";
export const card =
  "rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6";

export function FinanceLoadingShell({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div
      role="status"
      aria-label={label}
      className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 motion-safe:animate-pulse md:px-9"
    >
      <div aria-hidden="true" className="mx-auto max-w-[1400px]">
        {children}
      </div>
      <span className="sr-only">{label}...</span>
    </div>
  );
}

export function FinanceLoadingHeader() {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div className="space-y-3">
        <div className={`${block} h-3 w-32`} />
        <div className={`${block} h-9 w-64 max-w-full`} />
        <div className={`${block} h-4 w-80 max-w-full`} />
      </div>
      <div className={`${block} h-11 w-40`} />
    </div>
  );
}

export function FinanceLoadingRows({ count = 4 }: { count?: number }) {
  return (
    <div className="space-y-5">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="flex justify-between gap-4">
          <div className={`${block} h-4 w-36 max-w-full`} />
          <div className={`${block} h-4 w-24`} />
        </div>
      ))}
    </div>
  );
}
