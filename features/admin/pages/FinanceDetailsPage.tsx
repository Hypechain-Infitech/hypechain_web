import Link from "next/link";
import { samplePayout as payout } from "../data/finance";
import DownloadConfirmation from "@/states/confirmation/DownloadConfirmation";

const card =
  "rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6";

export default function FinanceDetailsPage() {
  const receipt = [
    "Sample payout receipt - Preview only",
    `Reference: ${payout.reference}`,
    `Recipient: ${payout.account}`,
    `Sender: ${payout.reviewedBy}`,
    `Type: ${payout.type}`,
    `Amount: ${payout.amount}`,
    `Status: ${payout.status}`,
    `Payment date: ${payout.paymentDate}`,
    `Payout method: ${payout.method}`,
    "",
    ...payout.breakdown.map(
      (item) => `${item.description} (${item.reference}): ${item.amount}`,
    ),
  ].join("\n");
  return (
    <div className="mx-auto min-h-screen max-w-[1500px] p-5 text-[var(--hype-text)] md:p-8">
      <header className="flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <p className="mb-3 text-xs font-bold uppercase text-[var(--hype-pink2)]">
            Admin workspace / 06
          </p>
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
            {payout.reference} · {payout.type}
          </h1>
          <p className="mt-3 text-sm text-[var(--hype-muted)]">
            Review the payment breakdown, recipient and settlement history.
          </p>
        </div>
        <Link
          href="/admin/finances"
          className="rounded-lg border border-[var(--hype-line)] px-5 py-2.5 text-center text-sm font-semibold text-[var(--hype-muted)] hover:text-[var(--hype-text)]"
        >
          ← Back to finances
        </Link>
      </header>
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <aside className={`${card} flex flex-col`}>
          <p className="text-xs font-medium uppercase text-[var(--hype-pink2)]">
            {payout.type} · {payout.reference}
          </p>
          <h2 className="mt-5 text-2xl font-semibold">{payout.amount}</h2>
          <p className="mt-4 text-sm text-[var(--hype-muted)]">
            USD · {payout.account}
          </p>
          <span className="mt-6 w-fit rounded-md bg-[var(--hype-green)]/10 px-3 py-1.5 text-xs text-[var(--hype-green)]">
            {payout.status}
          </span>
          <dl className="mt-8 space-y-5 text-sm">
            {[
              ["Recipient", `${payout.account} · ${payout.recipientId}`],
              ["Sender", `${payout.reviewedBy}`],
              ["Payout method", payout.method],
              ["Payment date", payout.paymentDate],
              ["Provider reference", payout.providerReference],
              ["Reviewed by", payout.reviewedBy],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs text-[var(--hype-muted)]">{label}</dt>
                <dd className="mt-1 break-words">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-auto space-y-3 pt-12">
            <DownloadConfirmation
              title="Download payout receipt?"
              description="This receipt contains the official details for your payout."
              filename={`${payout.reference}-sample-receipt.txt`}
              content={receipt}
              triggerLabel="Download receipt"
              triggerClassName="w-full rounded-lg bg-[var(--hype-pink)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--hype-pink2)]"
            />
            <Link
              href={`/brand/creator/${payout.recipientId}`}
              title="Recipient account is not connected in this sample"
              className="flex w-full items-center justify-center rounded-lg border border-[var(--hype-line)] px-4 py-2 text-sm font-semibold text-[var(--hype-text)] transition-colors hover:border-[var(--hype-pink)] hover:text-[var(--hype-pink2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hype-pink)]"
            >
              View recipient
            </Link>
            <p className="pt-2 text-xs leading-5 text-[var(--hype-muted)]">
              Settled payments cannot be edited.
              <br />
              Bank details are masked for security.
            </p>
          </div>
        </aside>
        <div className="space-y-6 lg:col-span-2">
          <section className="sm:rounded-lg sm:border sm:border-[var(--hype-line)] sm:bg-[var(--hype-surface)] sm:p-6">
            <h2 className="text-lg font-semibold">Payment breakdown</h2>
            <p className="mt-3 text-xs text-[var(--hype-muted)]">
              {payout.reference} · All amounts in USD
            </p>
            <div className="mt-5 space-y-4 sm:hidden">
              {payout.breakdown.map((item) => (
                <article
                  key={item.description}
                  className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-medium">{item.description}</h3>
                    <span className="shrink-0 text-sm text-[var(--hype-pink2)]">
                      {item.amount}
                    </span>
                  </div>
                  <dl className="mt-4 text-sm">
                    <dt className="text-[var(--hype-muted)]">Reference</dt>
                    <dd className="mt-1 break-words">{item.reference}</dd>
                  </dl>
                </article>
              ))}
            </div>
            <div className="mt-5 hidden overflow-x-auto sm:block">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="text-xs uppercase text-[var(--hype-muted)]">
                  <tr>
                    {["Description", "Reference", "Amount"].map((heading) => (
                      <th
                        key={heading}
                        scope="col"
                        className="border-b border-[var(--hype-line)] pb-3 font-medium"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {payout.breakdown.map((item) => (
                    <tr
                      key={item.description}
                      className="border-b border-[var(--hype-line)] last:border-0"
                    >
                      <td className="py-4">{item.description}</td>
                      <td className="py-4">{item.reference}</td>
                      <td className="py-4 text-[var(--hype-pink2)]">
                        {item.amount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-7 text-xs text-[var(--hype-green)]">
              Reconciliation complete · No outstanding balance or adjustments.
            </p>
          </section>
          <section className={card}>
            <h2 className="text-lg font-semibold">Settlement history</h2>
            <ul className="mt-8 space-y-7">
              {payout.history.map((item) => (
                <li
                  key={item.title}
                  className="grid gap-2 text-sm sm:grid-cols-[130px_1fr]"
                >
                  <span className="text-xs text-[var(--hype-muted)]">
                    {item.time}
                  </span>
                  <div>
                    <p>{item.title}</p>
                    <p className="mt-1 text-xs text-[var(--hype-muted)]">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
