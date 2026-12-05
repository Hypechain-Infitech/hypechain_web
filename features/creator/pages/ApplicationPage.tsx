"use client";

import Link from "next/link";
import { useState } from "react";
import {
  applicationFilters,
  applications,
  type ApplicationFilter,
} from "@/features/creator/data/applications";

export default function ApplicationPage() {
  const [filter, setFilter] = useState<ApplicationFilter>("All");
  const visible =
    filter === "All"
      ? applications
      : applications.filter((application) => application.filter === filter);

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
              Applications
            </p>
            <h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.02em]">
              Your opportunities, in motion.
            </h1>
            <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
              Creator workspace · All times in UTC
            </p>
          </div>
          <Link
            href="/creator/discover"
            className="rounded-lg bg-[var(--hype-pink)] px-9 py-3 text-center text-[13px] font-semibold text-white hover:bg-[var(--hype-pink2)]"
          >
            Discover campaigns
          </Link>
        </header>
        <div
          className="mt-12 flex flex-wrap gap-x-7 gap-y-3"
          aria-label="Filter applications by status"
        >
          {applicationFilters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
              className="text-sm font-medium text-[var(--hype-pink2)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
            >
              {item}
              <sup className="ml-1 text-[10px] leading-none">
                {item === "All"
                  ? applications.length
                  : applications.filter(
                      (application) => application.filter === item,
                    ).length}
              </sup>
            </button>
          ))}
        </div>
        <div className="mt-10 space-y-4 sm:hidden">
          {visible.map((application) => (
            <article key={application.id} className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4">
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-medium">{application.campaign}</h2>
                <span className="text-right text-xs text-[var(--hype-muted)]">{application.status}</span>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-[var(--hype-muted)]">Submitted</dt>
                  <dd className="mt-1">{application.submitted}</dd>
                </div>
                <div>
                  <dt className="text-[var(--hype-muted)]">Compensation</dt>
                  <dd className="mt-1">{application.compensation}</dd>
                </div>
              </dl>
              <Link href={`/creator/applications/${application.id}`} aria-label={`View application for ${application.campaign}`} className="mt-4 block w-full rounded-lg border border-[var(--hype-line)] px-3 py-2 text-center text-sm font-medium text-[var(--hype-pink2)] hover:border-[var(--hype-pink)]">
                View application
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-10 hidden overflow-x-auto rounded-t-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] sm:block">
          <table className="w-full min-w-[650px] text-left text-[13px]">
            <thead className="text-[10px] uppercase text-[var(--hype-muted)]">
              <tr>
                {["Campaign", "Submitted", "Compensation", "Status", "Action"].map(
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
              {visible.map((application) => (
                <tr key={application.campaign}>
                  <th scope="row" className="px-5 py-6 font-medium">
                    {application.campaign}
                  </th>
                  <td className="px-5 py-6 text-[var(--hype-muted)]">
                    {application.submitted}
                  </td>
                  <td className="px-5 py-6 text-[var(--hype-muted)]">
                    {application.compensation}
                  </td>
                  <td className="px-5 py-6 text-[var(--hype-muted)]">
                    {application.status}
                  </td>
                  <td className="px-5 py-6">
                    <Link href={`/creator/applications/${application.id}`} aria-label={`View application for ${application.campaign}`} className="inline-block whitespace-nowrap rounded-lg border border-[var(--hype-line)] px-3 py-2 font-medium text-[var(--hype-pink2)] hover:border-[var(--hype-pink)]">
                      View application
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-16 text-xs text-[var(--hype-muted)]">
          Applications are visible only to you and the receiving brand. No
          active HypeTag is issued at this stage.
        </p>
      </div>
    </div>
  );
}
