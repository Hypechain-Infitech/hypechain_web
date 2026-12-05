"use client";

import { useState } from "react";
import Link from "next/link";
import { auditEvents, auditStats } from "../data/audit";

const control =
  "h-10 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-5 text-sm text-[var(--hype-muted)]";

export default function AuditPage() {
  const [search, setSearch] = useState("");
  const [actor, setActor] = useState("All");
  const results = auditEvents.filter(
    (item) =>
      `${item.event} ${item.actor} ${item.target}`
        .toLowerCase()
        .includes(search.trim().toLowerCase()) &&
      (actor === "All" || item.actor === actor),
  );
  const actors = [...new Set(auditEvents.map((item) => item.actor))];

  return (
    <div className="mx-auto min-h-screen max-w-[1500px] p-5 text-[var(--hype-text)] md:p-8">
      <header>
        <p className="mb-3 text-xs font-bold uppercase text-[var(--hype-pink2)]">
          Admin workspace / 09
        </p>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Audit log
        </h1>
        <p className="mt-3 text-sm text-[var(--hype-muted)]">
          A traceable record of administrative changes and sensitive actions.
        </p>
      </header>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 md:gap-6">
        {auditStats.map((item) => (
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
            Search audit events
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name or reference..."
              className="mt-3 h-11 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface2)] px-3 text-sm outline-none focus:border-[var(--hype-pink)]"
            />
            <span className="mt-2 block text-xs font-normal text-[var(--hype-muted)]">
              Sample administrative event history
            </span>
          </label>
          <div className="flex w-full flex-wrap gap-3 sm:w-auto">
            <select
              aria-label="Filter by actor"
              value={actor}
              onChange={(event) => setActor(event.target.value)}
              className={`${control} w-full sm:w-auto`}
            >
              <option value="All">Actor: All</option>
              {actors.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
            <button
              type="button"
              disabled
              title="Additional filters are not available yet"
              className={`${control} w-full sm:w-auto`}
            >
              Filters
            </button>
            <button
              type="button"
              disabled
              title="Export is not available yet"
              className={`${control} w-full sm:w-auto`}
            >
              Export
            </button>
          </div>
        </div>
        <div className="mt-5 space-y-4 sm:hidden">
          {results.map((item) => (
            <article key={`${item.event}-${item.time}`} className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4">
              <div className="flex items-start justify-between gap-3"><h2 className="font-medium">{item.event}</h2><span className={`shrink-0 rounded-md px-3 py-1 text-xs ${item.result === "Success" ? "bg-[var(--hype-green)]/10 text-[var(--hype-green)]" : "bg-red-500/10 text-red-400"}`}>{item.result}</span></div>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm"><div><dt className="text-[var(--hype-muted)]">Administrator</dt><dd className="mt-1">{item.actor}</dd></div><div><dt className="text-[var(--hype-muted)]">Target</dt><dd className="mt-1 break-words">{item.target}</dd></div><div className="col-span-2"><dt className="text-[var(--hype-muted)]">Time (UTC)</dt><dd className="mt-1">{item.time}</dd></div></dl>
              {"id" in item ? <Link href={`/admin/audit/${encodeURIComponent(item.id)}`} aria-label={`Details for ${item.event}`} className="mt-4 block w-full rounded-lg border border-[var(--hype-line)] px-3 py-2 text-center text-sm font-medium text-[var(--hype-pink2)] hover:border-[var(--hype-pink)]">Details</Link> : <button type="button" disabled title="Event details are not available yet" className="mt-4 block w-full rounded-lg border border-[var(--hype-line)] px-3 py-2 text-center text-sm font-medium text-[var(--hype-pink2)] opacity-50">Details<span className="sr-only"> {item.event}</span></button>}
            </article>
          ))}
          {results.length === 0 && <p className="p-8 text-center text-sm text-[var(--hype-muted)]">No audit events match your filters.</p>}
        </div>
        <div className="mt-5 hidden overflow-x-auto sm:block">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-[var(--hype-surface2)] text-xs uppercase text-[var(--hype-muted)]">
              <tr>
                {[
                  "Event / Reference",
                  "Administrator",
                  "Target",
                  "Time (UTC)",
                  "Result",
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
                  key={`${item.event}-${item.time}`}
                  className="border-b border-[var(--hype-line)]"
                >
                  <td className="px-3 py-4 font-medium">{item.event}</td>
                  <td className="px-3 py-4">{item.actor}</td>
                  <td className="px-3 py-4">{item.target}</td>
                  <td className="px-3 py-4">{item.time}</td>
                  <td className="px-3 py-4">
                    <span
                      className={`inline-block min-w-24 rounded-md px-3 py-1 text-xs ${item.result === "Success" ? "bg-[var(--hype-green)]/10 text-[var(--hype-green)]" : "bg-red-500/10 text-red-400"}`}
                    >
                      {item.result}
                    </span>
                  </td>
                  <td className="px-3 py-4">
                    {"id" in item ? (
                      <Link
                        href={`/admin/audit/${encodeURIComponent(item.id)}`}
                        className="font-medium text-[var(--hype-pink2)] hover:underline"
                      >
                        Details <span aria-hidden="true">&#8594;</span>
                        <span className="sr-only"> {item.event}</span>
                      </Link>
                    ) : (
                      <button
                        type="button"
                        disabled
                        title="Event details are not available yet"
                        className="font-medium text-[var(--hype-pink2)]"
                      >
                        Details →<span className="sr-only"> {item.event}</span>
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {results.length === 0 && (
            <p className="p-8 text-center text-sm text-[var(--hype-muted)]">
              No audit events match your filters.
            </p>
          )}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[var(--hype-muted)]">
            Showing {results.length} of {auditEvents.length} sample records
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
