"use client";

import Link from "next/link";
import { useState } from "react";
import { earningsSummary, earningsTransactions } from "@/features/creator/data/earnings";

const tabs = ["Transactions", "Agreements", "Statements"] as const;
type EarningsTab = (typeof tabs)[number];

export default function EarningPage() {
  const [tab, setTab] = useState<EarningsTab>("Transactions");

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">Earnings</p>
            <h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.02em]">Your work has value.</h1>
            <p className="mt-3 text-[13px] text-[var(--hype-muted)]">Creator workspace · All times in UTC</p>
          </div>
          <Link href="/creator/earnings/withdraw" className="w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-10 py-3 text-center text-[13px] font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)] sm:w-auto">Withdraw</Link>
        </header>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {earningsSummary.map((item) => (
            <section key={item.label} className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5">
              <h2 className="text-xs font-medium text-[var(--hype-muted)]">{item.label}</h2>
              <p className="mt-3 text-[30px] font-semibold leading-tight">{item.value}</p>
              <p className="mt-3 text-[11px] text-[var(--hype-muted)]">{item.note}</p>
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3" aria-label="Earnings sections">
          {tabs.map((item) => (
            <button key={item} type="button" aria-pressed={tab === item} onClick={() => setTab(item)} className="text-sm font-medium text-[var(--hype-pink2)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]">{item}</button>
          ))}
        </div>

        {tab === "Transactions" ? (
          <>
          <div className="mt-9 space-y-4 sm:hidden">
            {earningsTransactions.map((item) => (
              <article key={item.record} className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-medium">{item.record}</h2>
                  <span className="text-right text-xs text-[var(--hype-muted)]">{item.status}</span>
                </div>
                <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div><dt className="text-[var(--hype-muted)]">Campaign</dt><dd className="mt-1">{item.campaign}</dd></div>
                  <div><dt className="text-[var(--hype-muted)]">Amount</dt><dd className="mt-1">{item.amount}</dd></div>
                </dl>
                {item.record === "PAY-261106-042" && (
                  <Link href="/creator/earnings/pay-261106-042" aria-label={`View payout details for ${item.record}`} className="mt-4 block w-full rounded-lg border border-[var(--hype-line)] px-3 py-2 text-center text-sm font-medium text-[var(--hype-pink2)] hover:border-[var(--hype-pink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]">View details</Link>
                )}
              </article>
            ))}
          </div>
          <div className="mt-9 hidden overflow-x-auto rounded-t-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] sm:block">
            <table className="w-full min-w-[650px] text-left text-[13px]">
              <thead className="text-[10px] uppercase text-[var(--hype-muted)]"><tr>{["Record", "Campaign", "Amount", "Status", "Action"].map((heading) => <th key={heading} scope="col" className="px-5 py-4 font-medium">{heading}</th>)}</tr></thead>
              <tbody>
                {earningsTransactions.map((item) => (
                  <tr key={item.record}>
                    <th scope="row" className="px-5 py-6 font-medium">{item.record}</th>
                    <td className="px-5 py-6 text-[var(--hype-muted)]">{item.campaign}</td>
                    <td className="px-5 py-6 text-[var(--hype-muted)]">{item.amount}</td>
                    <td className="px-5 py-6 text-[var(--hype-muted)]">{item.status}</td>
                    <td className="px-5 py-6">
                      {item.record === "PAY-261106-042" && (
                        <Link href="/creator/earnings/pay-261106-042" aria-label={`View payout details for ${item.record}`} className="inline-block whitespace-nowrap rounded-lg border border-[var(--hype-line)] px-3 py-2 font-medium text-[var(--hype-pink2)] hover:border-[var(--hype-pink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]">View details</Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          </>
        ) : (
          <p className="mt-9 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 text-sm text-[var(--hype-muted)]">{tab} are not available in this preview.</p>
        )}

        <section className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
          <div><h2 className="text-base font-semibold">Bank transfer · Chase ending 4821</h2><p className="mt-3 text-xs text-[var(--hype-muted)]">Verified · USD · Maya Chen</p></div>
          <Link href="/creator/earnings/setup" className="rounded-lg border border-[var(--hype-line)] px-10 py-3 text-center text-[13px] font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)]">Manage method</Link>
        </section>
        <p className="mt-5 text-xs text-[var(--hype-muted)]">Sample earnings and payout method for preview only.</p>
      </div>
    </div>
  );
}
