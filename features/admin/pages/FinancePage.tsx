"use client";

import { useState } from "react";
import Link from "next/link";
import { financeStats, transactions } from "../data/finance";

const control =
  "h-10 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-5 text-sm text-[var(--hype-muted)]";

export default function FinancePage() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const results = transactions.filter(
    (item) =>
      `${item.reference} ${item.account}`
        .toLowerCase()
        .includes(search.trim().toLowerCase()) &&
      (type === "All" || item.type === type),
  );

  return (
    <div className="mx-auto min-h-screen max-w-[1500px] p-5 text-[var(--hype-text)] md:p-8">
      <header>
        <p className="mb-3 text-xs font-bold uppercase text-[var(--hype-pink2)]">
          Admin workspace / 06
        </p>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Finances
        </h1>
        <p className="mt-3 text-sm text-[var(--hype-muted)]">
          Supervise payments, held funds, payouts and platform revenue.
        </p>
      </header>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 md:gap-6">
        {financeStats.map((item) => (
          <section
            key={item.label}
            className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5"
          >
            <h2 className="text-sm text-[var(--hype-muted)]">{item.label}</h2>
            <p className="mt-2 text-3xl font-semibold">{item.value}</p>
            <p className={`mt-2 text-xs ${item.tone}`}>{item.detail}</p>
          </section>
        ))}
      </div>
      <section className="mt-6 sm:rounded-lg sm:border sm:border-[var(--hype-line)] sm:bg-[var(--hype-surface)] sm:p-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <label className="block w-full text-xs font-medium sm:max-w-xs">
            Search transactions
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name or reference..."
              className="mt-3 h-11 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface2)] px-3 text-sm outline-none focus:border-[var(--hype-pink)]"
            />
            <span className="mt-2 block text-xs font-normal text-[var(--hype-muted)]">
              Amounts shown in USD
            </span>
          </label>
          <div className="flex w-full flex-wrap gap-3 sm:w-auto">
            <select
              aria-label="Filter by type"
              value={type}
              onChange={(event) => setType(event.target.value)}
              className={`${control} w-full sm:w-auto`}
            >
              <option value="All">Type: All</option>
              <option>Creator payout</option>
              <option>Campaign funding</option>
              <option>Platform fee</option>
              <option>Refund</option>
            </select>
            <button
              type="button"
              disabled
              title="Additional filters are not available yet"
              className={control}
            >
              Filters
            </button>
            <button
              type="button"
              disabled
              title="Export is not available yet"
              className={control}
            >
              Export
            </button>
          </div>
        </div>
        <div className="mt-5 space-y-4 sm:hidden">
          {results.map((item) => (
            <article key={item.reference} className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4">
              <div className="flex items-start justify-between gap-3"><h2 className="break-words font-medium">{item.reference}</h2><span className={`shrink-0 rounded-md px-3 py-1 text-xs ${item.status === "Paid" || item.status === "Completed" ? "bg-[var(--hype-green)]/10 text-[var(--hype-green)]" : item.status === "Failed" ? "bg-red-500/10 text-red-400" : "bg-[var(--hype-amber)]/10 text-[var(--hype-amber)]"}`}>{item.status}</span></div>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm"><div><dt className="text-[var(--hype-muted)]">Account</dt><dd className="mt-1">{item.account}</dd></div><div><dt className="text-[var(--hype-muted)]">Type</dt><dd className="mt-1">{item.type}</dd></div><div><dt className="text-[var(--hype-muted)]">Amount</dt><dd className="mt-1">{item.amount}</dd></div><div><dt className="text-[var(--hype-muted)]">Date</dt><dd className="mt-1">{item.date}</dd></div></dl>
              {item.reference === "PAY-0842" ? <Link href="/admin/finances/pay-0842" aria-label={`View ${item.reference}`} className="mt-4 block w-full rounded-lg border border-[var(--hype-line)] px-3 py-2 text-center text-sm font-medium text-[var(--hype-pink2)] hover:border-[var(--hype-pink)]">View</Link> : <button type="button" disabled title="Transaction details are not available yet" className="mt-4 block w-full rounded-lg border border-[var(--hype-line)] px-3 py-2 text-center text-sm font-medium text-[var(--hype-pink2)] opacity-50">{item.status === "Held" || item.status === "Review" || item.status === "Failed" ? "Review" : "View"}<span className="sr-only"> {item.reference}</span></button>}
            </article>
          ))}
          {results.length === 0 && <p className="p-8 text-center text-sm text-[var(--hype-muted)]">No transactions match your filters.</p>}
        </div>
        <div className="mt-5 hidden overflow-x-auto sm:block">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-[var(--hype-surface2)] text-xs uppercase text-[var(--hype-muted)]">
              <tr>
                {[
                  "Reference / Account",
                  "Type",
                  "Amount",
                  "Date",
                  "Status",
                  "Action",
                ].map((heading) => (
                  <th
                    key={heading}
                    scope="col"
                    className="px-3 py-3 font-medium"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {results.map((item) => (
                <tr
                  key={item.reference}
                  className="border-b border-[var(--hype-line)]"
                >
                  <td className="px-3 py-4 font-medium">
                    {item.reference} · {item.account}
                  </td>
                  <td className="px-3 py-4">{item.type}</td>
                  <td className="px-3 py-4">{item.amount}</td>
                  <td className="px-3 py-4">{item.date}</td>
                  <td className="px-3 py-4">
                    <span
                      className={`inline-block min-w-24 rounded-md px-3 py-1 text-xs ${item.status === "Paid" || item.status === "Completed" ? "bg-[var(--hype-green)]/10 text-[var(--hype-green)]" : item.status === "Failed" ? "bg-red-500/10 text-red-400" : "bg-[var(--hype-amber)]/10 text-[var(--hype-amber)]"}`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-3 py-4">
                    {item.reference === "PAY-0842" ? (
                      <Link
                        href="/admin/finances/pay-0842"
                        className="font-medium text-[var(--hype-pink2)] hover:underline"
                      >
                        View <span aria-hidden="true">&#8594;</span>
                        <span className="sr-only"> {item.reference}</span>
                      </Link>
                    ) : (
                      <button
                        type="button"
                        disabled
                        title="Transaction details are not available yet"
                        className="font-medium text-[var(--hype-pink2)]"
                      >
                        {item.status === "Held" ||
                        item.status === "Review" ||
                        item.status === "Failed"
                          ? "Review"
                          : "View"}{" "}
                        →<span className="sr-only"> {item.reference}</span>
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {results.length === 0 && (
            <p className="p-8 text-center text-sm text-[var(--hype-muted)]">
              No transactions match your filters.
            </p>
          )}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[var(--hype-muted)]">
            Showing {results.length} of {transactions.length} sample records
          </p>
          <div className="flex gap-3">
            <button type="button" disabled className={`${control} opacity-50`}>
              Previous
            </button>
            <button type="button" disabled className={`${control} opacity-50`}>
              Next
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
