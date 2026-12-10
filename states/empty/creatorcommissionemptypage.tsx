import Link from "next/link";
import { ArrowRight, ChartNoAxesCombined } from "lucide-react";

const summary = [
  { label: "Total Commission Earned", value: "KES 0", note: "This month" },
  { label: "Total GMV", value: "KES 0", note: "Value of sales this month" },
  { label: "Orders Count", value: "0 orders", note: "Completed this month" },
];

export default function CreatorCommissionEmptyPage() {
  return (
    <main className="min-h-[calc(100dvh-72px)] bg-[var(--hype-bg)] px-4 py-7 text-[var(--hype-text)] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-lg font-bold text-[var(--hype-pink2)]">
            My Commissions
          </h1>
          <Link
            href="/creator/earnings"
            className="rounded-md bg-[var(--hype-soft)] px-4 py-3 text-xs font-semibold text-[var(--hype-pink2)] hover:opacity-80"
          >
            Detailed Earnings Report
          </Link>
        </header>

        <section
          aria-label="Commission summary"
          className="mt-5 grid gap-4 sm:grid-cols-3"
        >
          {summary.map((item) => (
            <article
              key={item.label}
              className="flex min-h-32 flex-col rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5 shadow-sm"
            >
              <h2 className="text-xs text-[var(--hype-muted)]">{item.label}</h2>
              <p className="mt-2 text-2xl font-bold text-[var(--hype-pink2)]">
                {item.value}
              </p>
              <p className="mt-auto pt-3 text-xs text-[var(--hype-muted)]">
                {item.note}
              </p>
            </article>
          ))}
        </section>

        <section
          aria-labelledby="empty-commission-title"
          className="mt-6 flex min-h-[290px] flex-col items-start justify-center rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 sm:p-9"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--hype-soft)] text-[var(--hype-pink2)]">
            <ChartNoAxesCombined size={22} aria-hidden="true" />
          </span>
          <h2
            id="empty-commission-title"
            className="mt-5 text-xl font-semibold tracking-tight sm:text-2xl"
          >
            Your commission journey starts here.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--hype-muted)]">
            There’s no commission activity yet. When eligible sales are
            recorded, your earnings and progress will appear here.
          </p>
          <Link
            href="/creator/my-store"
            className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[var(--hype-pink)] px-5 text-sm font-semibold text-white hover:opacity-90 sm:w-auto"
          >
            View my store <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </section>
      </div>
    </main>
  );
}
