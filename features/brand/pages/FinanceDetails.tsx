import Link from "next/link";
import {
  campaignBudgets,
  financeTransactions,
} from "@/features/brand/data/finances";

type Campaign = (typeof campaignBudgets)[number];
type Transaction = (typeof financeTransactions)[number];
type Props =
  | { campaign: Campaign; transaction?: never }
  | { transaction: Transaction; campaign?: never };
const money = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);

export default function FinanceDetails({ campaign, transaction }: Props) {
  const related = campaign
    ? financeTransactions.filter((item) => item.campaignId === campaign.id)
    : [];
  const transactionCampaign = transaction?.campaignId
    ? campaignBudgets.find((item) => item.id === transaction.campaignId)
    : undefined;
  const rows = transaction
    ? [
        ["Transaction", transaction.transaction],
        ["Campaign", transaction.campaign],
        ["Date", transaction.date],
        ["Status", transaction.status],
        [
          "Amount",
          `${transaction.amount > 0 ? "+" : "−"}${money(Math.abs(transaction.amount))}`,
        ],
      ]
    : [];

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
              Finances
            </p>
            <h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.02em]">
              {campaign ? campaign.name : "Transaction details"}
            </h1>
            <p className="mt-3 text-sm text-[var(--hype-muted)]">
              {campaign
                ? "Campaign budget and transactions"
                : transaction.transaction}
            </p>
          </div>
          <Link
            href="/brand/finances"
            className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-3 text-sm font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)]"
          >
            Back to finances
          </Link>
        </header>
        {campaign ? (
          <>
            <div className="mt-9 grid gap-5 sm:grid-cols-3">
              {[
                ["Campaign budget", campaign.total],
                ["Spent", campaign.spent],
                ["Remaining", campaign.total - campaign.spent],
              ].map(([label, amount]) => (
                <section
                  key={label}
                  className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5"
                >
                  <h2 className="text-xs text-[var(--hype-muted)]">{label}</h2>
                  <p className="mt-3 text-[30px] font-semibold">
                    {money(Number(amount))}
                  </p>
                </section>
              ))}
            </div>
            <section className="mt-6 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
              <h2 className="text-lg font-semibold">Budget used</h2>
              <p className="mt-3 text-sm text-[var(--hype-muted)]">
                {money(campaign.spent)} of {money(campaign.total)}
              </p>
              <div
                role="progressbar"
                aria-label={`${campaign.name} budget spent`}
                aria-valuemin={0}
                aria-valuemax={campaign.total}
                aria-valuenow={campaign.spent}
                className="mt-4 h-2 overflow-hidden rounded-full bg-[var(--hype-soft)]"
              >
                <div
                  className="h-full rounded-full bg-[var(--hype-pink)]"
                  style={{
                    width: `${(campaign.spent / campaign.total) * 100}%`,
                  }}
                />
              </div>
            </section>
            <section className="mt-8">
              <h2 className="text-lg font-semibold">Campaign transactions</h2>
              {related.length ? (
                <div className="mt-4 overflow-x-auto rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)]">
                  <table className="w-full min-w-[600px] text-left text-[13px]">
                    <thead className="text-[10px] uppercase text-[var(--hype-muted)]">
                      <tr>
                        {[
                          "Transaction",
                          "Date",
                          "Status",
                          "Amount",
                          "Action",
                        ].map((heading) => (
                          <th
                            key={heading}
                            scope="col"
                            className="px-5 py-4 font-medium"
                          >
                            {heading}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {related.map((item) => (
                        <tr
                          key={item.id}
                          className="border-t border-[var(--hype-line)]"
                        >
                          <th scope="row" className="px-5 py-5 font-medium">
                            <Link
                              href={`/brand/finances/transaction/${item.id}`}
                              className="text-[var(--hype-pink2)] hover:underline"
                            >
                              {item.transaction} · View details
                            </Link>
                          </th>
                          <td className="px-5 py-5 text-[var(--hype-muted)]">
                            {item.date}
                          </td>
                          <td className="px-5 py-5 text-[var(--hype-muted)]">
                            {item.status}
                          </td>
                          <td className="px-5 py-5">
                            {item.amount < 0 ? "−" : "+"}
                            {money(Math.abs(item.amount))}
                          </td>
                          <td className="sticky right-0 bg-[var(--hype-surface)] px-5 py-5">
                            <Link
                              href={`/brand/finances/transaction/${item.id}`}
                              aria-label={`View details for ${item.transaction}`}
                              className="whitespace-nowrap text-[13px] font-medium text-[var(--hype-muted)] hover:text-[var(--hype-pink2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
                            >
                              View details <span aria-hidden="true">?</span>
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="mt-4 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 text-sm text-[var(--hype-muted)]">
                  No transactions are available for this campaign in the
                  preview.
                </p>
              )}
              <p className="mt-4 text-xs text-[var(--hype-muted)]">
                Only the sample transactions shown are available; they do not
                represent the full budget spend.
              </p>
            </section>
          </>
        ) : (
          <section className="mt-9 max-w-3xl rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
            <h2 className="text-xl font-semibold">{transaction.transaction}</h2>
            <dl className="mt-7 space-y-5 text-sm">
              {rows.map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-wrap justify-between gap-3"
                >
                  <dt className="text-[var(--hype-muted)]">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            {transactionCampaign && (
              <Link
                href={`/brand/finances/campaign/${transactionCampaign.id}`}
                className="mt-8 inline-block text-sm font-medium text-[var(--hype-muted)] hover:text-[var(--hype-pink2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
              >
                View campaign budget <span aria-hidden="true">?</span>
              </Link>
            )}
          </section>
        )}
        <p className="mt-6 text-xs text-[var(--hype-muted)]">
          Sample finance data for preview only.
        </p>
      </div>
    </div>
  );
}
