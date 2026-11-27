import Link from "next/link";
import { earningsSummary, payoutDetails } from "@/features/creator/data/earnings";

export default function EearningWithdraw() {
  const scheduled = earningsSummary.find((item) => item.label === "Scheduled");
  const pending = earningsSummary.find((item) => item.label === "Pending earnings");

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">Earnings</p>
            <h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.02em]">Withdraw your earnings.</h1>
            <p className="mt-3 text-[13px] text-[var(--hype-muted)]">Creator workspace · All times in UTC</p>
          </div>
          <Link href="/creator/earnings" className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-3 text-sm font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)]">Back to earnings</Link>
        </header>

        <div className="mt-10 grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
          <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
            <h2 className="text-xl font-semibold">Withdrawal</h2>
            <p className="mt-3 text-sm leading-6 text-[var(--hype-muted)]">Withdrawal requests are not available in this preview. Your available balance will appear here when payouts are connected.</p>
            <div className="mt-8 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface2)] p-5">
              <p className="text-xs text-[var(--hype-muted)]">Available to withdraw</p>
              <p className="mt-3 text-3xl font-semibold">Unavailable</p>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-semibold">Payout method</h3>
                <p className="mt-2 text-[13px] text-[var(--hype-muted)]">{payoutDetails.method} · Sample</p>
              </div>
              <Link href="/creator/earnings/setup" className="rounded-lg border border-[var(--hype-line)] px-5 py-3 text-[13px] font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)]">Manage method</Link>
            </div>
            <button type="button" disabled className="mt-9 cursor-not-allowed rounded-lg bg-[var(--hype-pink)] px-10 py-3 text-[13px] font-semibold text-white opacity-50">Withdraw funds</button>
          </section>

          <aside className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
            <h2 className="text-xl font-semibold">Your earnings</h2>
            <dl className="mt-8 space-y-6 text-sm">
              <div className="flex justify-between gap-4"><dt className="text-[var(--hype-muted)]">Scheduled</dt><dd className="font-semibold">{scheduled?.value ?? "Unavailable"}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-[var(--hype-muted)]">Pending earnings</dt><dd className="font-semibold">{pending?.value ?? "Unavailable"}</dd></div>
            </dl>
            <p className="mt-8 text-[13px] leading-5 text-[var(--hype-muted)]">Scheduled payouts are already in progress. Pending earnings await verification and are not yet available to withdraw.</p>
            <Link href="/creator/earnings/pay-261106-042" className="mt-6 inline-block text-sm font-medium text-[var(--hype-pink2)] hover:underline">View scheduled payout</Link>
          </aside>
        </div>
        <p className="mt-5 text-xs text-[var(--hype-muted)]">Sample earnings and payout information for preview only.</p>
      </div>
    </div>
  );
}
