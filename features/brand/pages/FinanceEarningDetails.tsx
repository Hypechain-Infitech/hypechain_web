import Link from "next/link";
import type { payoutDetails } from "@/features/creator/data/earnings";
import DownloadConfirmation from "@/states/confirmation/DownloadConfirmation";

export default function FinanceEarningDetails({
  payout,
}: {
  payout: typeof payoutDetails;
}) {
  const statement = [
    "Sample payout statement · Preview only",
    `Reference: ${payout.record}`,
    `Campaign: ${payout.campaign}`,
    `Status: ${payout.status}`,
    `Gross creator earnings: ${payout.amount}`,
    `Adjustments: ${payout.adjustments}`,
    `Transfer fee: ${payout.transferFee}`,
    `Net payout: ${payout.amount}`,
  ].join("\n");
  const breakdown = [
    ["Gross creator earnings", payout.amount],
    ["Adjustments", payout.adjustments],
    ["Transfer fee", payout.transferFee],
    ["Net payout", payout.amount],
  ];

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
              Earnings
            </p>
            <h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.02em]">
              Payout · {payout.record}
            </h1>
            <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
              Creator workspace · All times in UTC
            </p>
          </div>
          <Link
            href="/brand/finances"
            className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-3 text-sm font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)]"
          >
            Back to Finances
          </Link>
        </header>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <span className="rounded-md bg-[var(--hype-soft)] px-3 py-1.5 text-xs text-[var(--hype-amber)]">
            {payout.status}
          </span>
          <DownloadConfirmation
            title="Download statement?"
            description="Download the sample payout statement for this preview."
            filename={`${payout.record}-preview.txt`}
            content={statement}
            triggerLabel="Download statement"
            triggerClassName="rounded-lg border border-[var(--hype-pink)] bg-[var(--hype-surface)] px-10 py-3 text-center text-[13px] font-semibold text-[var(--hype-muted)] hover:bg-[var(--hype-soft)]"
          />
        </div>
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-6">
            <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 lg:min-h-[380px]">
              <h2 className="text-[40px] font-semibold leading-tight">
                {payout.amount}
              </h2>
              <p className="mt-4 text-sm text-[var(--hype-muted)]">
                USD · {payout.campaign} · Fixed creator fee
              </p>
              <dl className="mt-12 space-y-6 text-sm">
                {breakdown.map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4">
                    <dt className="text-[var(--hype-muted)]">{label}</dt>
                    <dd className="min-w-[90px] font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
              <h2 className="text-lg font-semibold">{payout.method}</h2>
              <p className="mt-7 text-[13px] leading-5 text-[var(--hype-muted)]">
                Account holder: {payout.accountHolder}
                <br />
                Reference: {payout.record}
                <br />
                Only masked financial details are shown.
              </p>
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  disabled
                  className="cursor-not-allowed rounded-lg border border-[var(--hype-line)] px-10 py-3 text-[13px] font-semibold text-[var(--hype-muted)] opacity-60"
                >
                  Report an issue
                </button>
              </div>
              <p className="mt-2 text-right text-xs text-[var(--hype-muted)]">
                Issue reporting is not available in this preview.
              </p>
            </section>
          </div>
          <section className="flex flex-col rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 lg:min-h-[545px]">
            <h2 className="text-xl font-semibold">From earned to paid</h2>
            <ol className="mt-9 space-y-5 text-sm">
              {payout.timeline.map((step, index) => (
                <li key={step.label} className="flex gap-3">
                  <span aria-label={step.complete ? "Completed" : "Upcoming"}>
                    {step.complete ? "✓" : index + 1}
                  </span>
                  <span>{step.label}</span>
                </li>
              ))}
            </ol>
            <p className="mt-12 text-[13px] leading-5 text-[var(--hype-muted)] lg:mt-auto">
              Scheduled does not mean paid. Arrival estimates may change with
              your bank.
            </p>
          </section>
        </div>
        <p className="mt-5 text-xs text-[var(--hype-muted)]">
          Sample payout and statement for preview only.
        </p>
      </div>
    </div>
  );
}
