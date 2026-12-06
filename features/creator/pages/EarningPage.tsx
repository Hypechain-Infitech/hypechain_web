"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  earningsSummary,
  earningsTransactions,
} from "@/features/creator/data/earnings";

const tabs = ["Transactions", "Agreements", "Statements"] as const;
type EarningsTab = (typeof tabs)[number];

const transactionDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "2-digit",
  year: "numeric",
  timeZone: "UTC",
});
const transactionAmountFormatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function formatTransactionDate(value: string) {
  return transactionDateFormatter.format(new Date(value));
}

function formatEthAmount(
  value: string | number | null,
  type: "credit" | "debit",
) {
  if (value === null) return null;
  return `${type === "debit" ? "-" : "+"}${Number(value).toFixed(3)} ETH`;
}

function formatFiatAmount(
  value: string | number | null,
  currency: string | null,
) {
  if (value === null || currency === null) return null;
  const formattedAmount = transactionAmountFormatter.format(Number(value));
  return currency === "USD"
    ? `$${formattedAmount} USD`
    : `${formattedAmount} ${currency}`;
}

export default function EarningPage() {
  const [tab, setTab] = useState<EarningsTab>("Transactions");

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
              Earnings
            </p>
            <h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.02em]">
              Your work has value.
            </h1>
            <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
              Creator workspace · All times in UTC
            </p>
          </div>
          <div className="flex w-full gap-3 sm:w-auto">
            <Link
              href="/creator/earnings/withdraw"
              className="flex-1 rounded-lg bg-[var(--hype-pink)] px-8 py-3 text-center text-[13px] font-semibold text-[var(--hype-bg)] hover:bg-[var(--hype-pink2)] sm:flex-none"
            >
              <span className="flex items-center justify-center gap-2">
                <ArrowUpRight aria-hidden="true" size={16} />
                Withdraw
              </span>
            </Link>
            <Link
              href="/creator/earnings/setup"
              className="flex-1 rounded-lg border border-[var(--hype-pink)] bg-[var(--hype-surface)] px-8 py-3 text-center text-[13px] font-semibold text-[var(--hype-pink2)] hover:bg-[var(--hype-soft)] sm:flex-none"
            >
              Manage payment
            </Link>
          </div>
        </header>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {earningsSummary.map((item) => (
            <section
              key={item.label}
              className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5"
            >
              <h2 className="text-xs font-medium text-[var(--hype-muted)]">
                {item.label}
              </h2>
              <p className="mt-3 text-[30px] font-semibold leading-tight">
                {item.value}
              </p>
              <p className="mt-3 text-[11px] text-[var(--hype-muted)]">
                {item.note}
              </p>
            </section>
          ))}
        </div>

        <div
          className="mt-10 flex flex-wrap gap-x-8 gap-y-3"
          aria-label="Earnings sections"
        >
          {tabs.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={tab === item}
              onClick={() => setTab(item)}
              className="text-sm font-medium text-[var(--hype-pink2)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
            >
              {item}
            </button>
          ))}
        </div>

        {tab === "Transactions" ? (
          <>
            <div className="mt-9 space-y-4 sm:hidden">
              {earningsTransactions.map((item) => (
                <article
                  key={item.record}
                  className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="font-medium">
                        {item.network ?? item.methodLabel}
                      </h2>
                      <p className="mt-1 text-xs text-[var(--hype-muted)]">
                        {item.record} • {formatTransactionDate(item.created_at)}
                      </p>
                    </div>
                    <span className="text-right text-xs text-[var(--hype-muted)]">
                      {item.displayStatus}
                    </span>
                  </div>
                  <dl className="mt-4 text-sm">
                    <dt className="sr-only">Amount</dt>
                    <dd className="font-medium">
                      {formatEthAmount(item.amount_eth, item.type)}
                    </dd>
                    <dd className="mt-1 text-[var(--hype-muted)]">
                      {formatFiatAmount(item.amount_fiat, item.currency)}
                    </dd>
                  </dl>
                  <dl className="mt-4 text-sm">
                    <dt className="text-xs text-[var(--hype-muted)]">
                      Destination
                    </dt>
                    <dd className="mt-1 break-all">
                      {item.wallet_address ??
                        item.phone_number ??
                        item.bank_account ??
                        "—"}
                    </dd>
                  </dl>
                </article>
              ))}
            </div>
            <div className="mt-9 hidden overflow-x-auto rounded-t-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] sm:block">
              <table className="w-full min-w-[650px] text-left text-[13px]">
                <thead className="text-[10px] uppercase text-[var(--hype-muted)]">
                  <tr>
                    {["Transaction", "Amount", "Destination", "Status"].map(
                      (heading) => (
                        <th
                          key={heading}
                          scope="col"
                          className="px-5 py-4 font-medium"
                        >
                          {heading}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  {earningsTransactions.map((item) => (
                    <tr key={item.record}>
                      <th scope="row" className="px-5 py-6 font-medium">
                        <div>{item.network ?? item.methodLabel}</div>
                        <div className="mt-1 text-xs font-normal text-[var(--hype-muted)]">
                          {item.record} •{" "}
                          {formatTransactionDate(item.created_at)}
                        </div>
                      </th>
                      <td className="px-5 py-6">
                        <div className="font-medium">
                          {formatEthAmount(item.amount_eth, item.type)}
                        </div>
                        <div className="mt-1 text-[var(--hype-muted)]">
                          {formatFiatAmount(item.amount_fiat, item.currency)}
                        </div>
                      </td>
                      <td className="px-5 py-6 text-[var(--hype-muted)]">
                        {item.wallet_address ??
                          item.phone_number ??
                          item.bank_account ??
                          "—"}
                      </td>
                      <td className="px-5 py-6 text-[var(--hype-muted)]">
                        {item.displayStatus}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <p className="mt-9 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 text-sm text-[var(--hype-muted)]">
            {tab} are not available in this preview.
          </p>
        )}

        <section className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
          <div>
            <h2 className="text-base font-semibold">
              Bank transfer · Chase ending 4821
            </h2>
            <p className="mt-3 text-xs text-[var(--hype-muted)]">
              Verified · USD · Maya Chen
            </p>
          </div>
          <Link
            href="/creator/earnings/setup"
            className=" rounded-lg border border-[var(--hype-pink)] bg-[var(--hype-surface)] px-10 py-3 text-center text-[13px] font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)]"
          >
            Manage method
          </Link>
        </section>
        <p className="mt-5 text-xs text-[var(--hype-muted)]">
          Sample earnings and payout method for preview only.
        </p>
      </div>
    </div>
  );
}
