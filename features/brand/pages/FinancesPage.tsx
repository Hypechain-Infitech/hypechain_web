"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye } from "lucide-react";
import DownloadConfirmation from "@/states/confirmation/DownloadConfirmation";
import {
  campaignBudgets,
  financeSummary,
  financeTransactions,
} from "@/features/brand/data/finances";

const filters = ["All transactions", "Payments", "Deposits"] as const;
// ETH amounts are only shown where an ETH sample is available; USD samples
// cannot be converted without an exchange rate and transaction timestamp.
const transactionEth: Record<string, number> = { maya: -0.185 };
const campaignEth: Record<string, { spent: number; total: number }> = {
  "everyday-rituals": { spent: 0.185, total: 1.5 },
};
const eth = (amount: number) => `${amount.toFixed(4)} ETH`;

export default function FinancesPage() {
  const [filter, setFilter] =
    useState<(typeof filters)[number]>("All transactions");
  const transactions = financeTransactions.filter(
    (item) => filter === "All transactions" || item.type === filter,
  );
  const csv = [
    ["Transaction", "Campaign", "Date", "Status", "Amount (ETH)"],
    ...financeTransactions.map((item) => [
      item.transaction,
      item.campaign,
      item.date,
      item.status,
      String(transactionEth[item.id] ?? 0),
    ]),
  ]
    .map((row) =>
      row.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(","),
    )
    .join("\n");

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
              Every transaction, accounted for
            </p>
            <h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.02em]">
              Finances
            </h1>
            <p className="mt-3 text-sm text-[var(--hype-muted)]">
              Stay on top of budgets, creator payments and transactions.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link
            href="/brand/finances/setup"
            className="w-full rounded-lg border border-[var(--hype-pink)] bg-[var(--hype-surface)] px-6 py-3 text-center text-[13px] font-semibold text-[var(--hype-pink2)] hover:bg-[var(--hype-soft)] sm:w-auto"
          >
            Manage finance
          </Link>
          <Link
            href="/brand/finances/add-funds"
            className="w-full rounded-lg bg-[var(--hype-pink)] px-10 py-3 text-center text-[13px] font-semibold text-white hover:bg-[var(--hype-pink2)] sm:w-auto"
          >
            + Deposit/Withdraw funds
          </Link>
          </div>
        </header>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <span className="w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-8 py-3 text-[13px] font-semibold text-[var(--hype-muted)] sm:w-auto">
            This month
          </span>
          <DownloadConfirmation
            title="Download statement?"
            description="Download a CSV of the sample transactions shown in this preview."
            filename="brand-transactions-preview.csv"
            content={csv}
            mimeType="text/csv;charset=utf-8"
            triggerLabel="Download statement"
            triggerClassName="w-full rounded-lg border border-[var(--hype-pink)] bg-[var(--hype-surface)] px-8 py-3 text-center text-[13px] font-semibold text-[var(--hype-muted)] hover:bg-[var(--hype-soft)] sm:w-auto"
          />
        </div>
        <div className="mt-5 grid gap-6 md:grid-cols-3">
          {financeSummary.map((item) => (
            <section
              key={item.label}
              className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5"
            >
              <h2 className="text-[13px] text-[var(--hype-muted)]">
                {item.label}
              </h2>
              <p className="mt-3 text-[30px] font-semibold leading-tight">
                0.00 ETH
              </p>
              <p className="mt-3 text-[11px] text-[var(--hype-green)]">
                {item.note}
              </p>
            </section>
          ))}
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
          <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5">
            <h2 className="text-base font-semibold">Campaign budgets</h2>
            <div className="mt-4 space-y-1">
              {campaignBudgets.map((item) => (
                <Link
                  key={item.id}
                  href={`/brand/finances/campaign/${item.id}`}
                  aria-label={`View budget for ${item.name}`}
                  className="group block rounded-lg p-3 transition-colors hover:bg-[var(--hype-surface2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hype-pink)]"
                >
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-medium">{item.name}</span>
                    <span className="flex items-center gap-3 text-[var(--hype-muted)]">
                      {campaignEth[item.id] ? `${eth(campaignEth[item.id].spent)} / ${eth(campaignEth[item.id].total)}` : "0.00 ETH / 0.00 ETH"}{" "}
                      <Eye
                        aria-hidden="true"
                        size={16}
                        className="transition-colors group-hover:text-[var(--hype-pink2)]"
                      />
                    </span>
                  </div>
                  {campaignEth[item.id] && <div
                    role="progressbar"
                    aria-label={`${item.name} budget spent`}
                    aria-valuemin={0}
                    aria-valuemax={campaignEth[item.id].total}
                    aria-valuenow={campaignEth[item.id].spent}
                    className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--hype-soft)]"
                  >
                    <div
                      className="h-full rounded-full bg-[var(--hype-pink)]"
                      style={{ width: `${(campaignEth[item.id].spent / campaignEth[item.id].total) * 100}%` }}
                    />
                  </div>}
                </Link>
              ))}
            </div>
          </section>
          <section className="rounded-xl bg-[var(--hype-soft)] p-6">
            <h2 className="text-base font-semibold">Upcoming payments</h2>
            <p className="mt-4 text-[30px] font-semibold">0.00 ETH</p>
            <p className="mt-2 text-xs">Upcoming creator payments</p>
            <p className="mt-4 text-xs text-[var(--hype-muted)]">
              Payment details are not connected.
            </p>
            <button
              type="button"
              disabled
              className="mt-4 w-full cursor-not-allowed rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-5 py-3 text-[13px] font-semibold text-[var(--hype-muted)] opacity-60 sm:w-auto"
            >
              Review payments
            </button>
            <p className="mt-2 text-xs text-[var(--hype-muted)]">
              Payment details are unavailable in this preview.
            </p>
          </section>
        </div>
        <section className="mt-9">
          <h2 className="text-lg font-semibold">Transactions</h2>
          <div
            aria-label="Filter transactions"
            className="mt-4 flex flex-wrap gap-4"
          >
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
                className="text-xs font-medium text-[var(--hype-pink2)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
              >
                {item}
              </button>
            ))}
          </div>
          <div className="mt-6 space-y-4 sm:hidden">
            {transactions.map((item) => (
              <article key={item.id} className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-medium">{item.transaction}</h3>
                  <span className="text-right text-xs text-[var(--hype-muted)]">{item.status}</span>
                </div>
                <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div><dt className="text-[var(--hype-muted)]">Campaign</dt><dd className="mt-1">{item.campaignId ? <Link href={`/brand/finances/campaign/${item.campaignId}`} className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]">{item.campaign}</Link> : item.campaign}</dd></div>
                  <div><dt className="text-[var(--hype-muted)]">Date</dt><dd className="mt-1">{item.date}</dd></div>
                  <div><dt className="text-[var(--hype-muted)]">Amount</dt><dd className="mt-1 text-[var(--hype-green)]">{transactionEth[item.id] === undefined ? "0.00 ETH" : `${transactionEth[item.id] < 0 ? "−" : "+"}${eth(Math.abs(transactionEth[item.id]))}`}</dd></div>
                </dl>
                <Link href={`/brand/finances/transaction/${item.id}`} aria-label={`View details for ${item.transaction}`} className="mt-4 block w-full rounded-lg border border-[var(--hype-line)] px-3 py-2 text-center text-sm font-medium text-[var(--hype-pink2)] hover:border-[var(--hype-pink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]">View details</Link>
              </article>
            ))}
          </div>
          <div className="mt-6 hidden overflow-x-auto rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] sm:block">
            <table className="w-full min-w-[800px] text-left text-[13px]">
              <thead className="bg-[var(--hype-surface2)] text-[10px] uppercase text-[var(--hype-muted)]">
                <tr>
                  {[
                    "Transaction",
                    "Campaign",
                    "Date",
                    "Status",
                    "Amount",
                    "Action",
                  ].map((heading) => (
                    <th
                      key={heading}
                      scope="col"
                      className={
                        heading === "Action"
                          ? "sticky right-0 bg-[var(--hype-surface2)] px-5 py-4 font-medium"
                          : "px-5 py-4 font-medium"
                      }
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {transactions.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t border-[var(--hype-line)]"
                  >
                    <th scope="row" className="px-5 py-5 font-medium">
                      {item.transaction}
                    </th>
                    <td className="px-5 py-5 text-[var(--hype-muted)]">
                      {item.campaignId ? (
                        <Link
                          href={`/brand/finances/campaign/${item.campaignId}`}
                          className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
                        >
                          {item.campaign}
                        </Link>
                      ) : (
                        item.campaign
                      )}
                    </td>
                    <td className="px-5 py-5 text-[var(--hype-muted)]">
                      {item.date}
                    </td>
                    <td className="px-5 py-5 text-[var(--hype-muted)]">
                      {item.status}
                    </td>
                    <td className="px-5 py-5 text-[var(--hype-green)]">
                      {transactionEth[item.id] === undefined ? "0.00 ETH" : `${transactionEth[item.id] < 0 ? "−" : "+"}${eth(Math.abs(transactionEth[item.id]))}`}
                    </td>
                    <td className="sticky right-0 bg-[var(--hype-surface)] px-5 py-5">
                      <Link
                        href={`/brand/finances/transaction/${item.id}`}
                        aria-label={`View details for ${item.transaction}`}
                        className="whitespace-nowrap text-[13px] font-medium text-[var(--hype-muted)] hover:text-[var(--hype-pink2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
                      >
                        View details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <p className="mt-5 text-xs text-[var(--hype-muted)]">
          Sample finance data and statement for preview only. Adding funds is
          not connected.
        </p>
      </div>
    </div>
  );
}
