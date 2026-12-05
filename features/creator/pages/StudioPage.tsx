"use client";
import Link from "next/link";
import { useState } from "react";
import {
  creatorSubmissions,
  studioFilters,
  type StudioFilter,
} from "@/features/creator/data/studio";

export default function CreatorStudioPage() {
  const [filter, setFilter] = useState<StudioFilter>("All");
  const visible =
    filter === "All"
      ? creatorSubmissions
      : creatorSubmissions.filter((item) => item.filter === filter);
  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
              Studio
            </p>
            <h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.02em]">
              Your ideas. Ready for review.
            </h1>
            <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
              Creator workspace · All times in UTC
            </p>
          </div>
          <Link
            href="/creator/studio/new"
            className="rounded-lg bg-[var(--hype-pink)] px-10 py-3 text-center text-[13px] font-semibold text-white hover:bg-[var(--hype-pink2)]"
          >
            New submission
          </Link>
        </header>
        <div
          className="mt-12 flex flex-wrap gap-x-7 gap-y-3"
          aria-label="Filter submissions by status"
        >
          {studioFilters.map((item) => (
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
                  ? creatorSubmissions.length
                  : creatorSubmissions.filter(
                      (submission) => submission.filter === item,
                    ).length}
              </sup>
            </button>
          ))}
        </div>
        <div className="mt-10 space-y-4 sm:hidden">
          {visible.map((item) => (
            <article key={item.id} className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4">
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-medium">{item.title}</h2>
                <span className="text-right text-xs text-[var(--hype-muted)]">{item.status}</span>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div><dt className="text-[var(--hype-muted)]">Campaign</dt><dd className="mt-1">{item.campaign}</dd></div>
                <div><dt className="text-[var(--hype-muted)]">Version</dt><dd className="mt-1">{item.version}</dd></div>
              </dl>
              <Link href={`/creator/studio/${item.id}`} aria-label={`View details for ${item.title}`} className="mt-4 block w-full rounded-lg border border-[var(--hype-line)] px-3 py-2 text-center text-sm font-medium text-[var(--hype-pink2)] hover:border-[var(--hype-pink)]">View details</Link>
            </article>
          ))}
        </div>
        <div className="mt-10 hidden overflow-x-auto rounded-t-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] sm:block">
          <table className="w-full min-w-[650px] text-left text-[13px]">
            <thead className="text-[10px] uppercase text-[var(--hype-muted)]">
              <tr>
                {["Submission", "Campaign", "Version", "Status", "Action"].map(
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
              {visible.map((item) => (
                <tr key={item.id}>
                  <th scope="row" className="px-5 py-7 font-medium">
                    {item.title}
                  </th>
                  <td className="px-5 py-7 text-[var(--hype-muted)]">
                    {item.campaign}
                  </td>
                  <td className="px-5 py-7 text-[var(--hype-muted)]">
                    {item.version}
                  </td>
                  <td className="px-5 py-7 text-[var(--hype-muted)]">
                    {item.status}
                  </td>
                  <td className="px-5 py-7">
                    <Link
                      href={`/creator/studio/${item.id}`}
                      aria-label={`View details for ${item.title}`}
                      className="inline-block whitespace-nowrap rounded-lg border border-[var(--hype-line)] px-3 py-2 font-medium text-[var(--hype-pink2)] hover:border-[var(--hype-pink)]"
                    >
                      View details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <section className="mt-10 rounded-xl bg-[var(--hype-soft)] p-6">
          <h2 className="text-xl font-semibold">
            Every version has a clear record.
          </h2>
          <p className="mt-4 text-[13px] leading-6 text-[var(--hype-muted)]">
            Files, captions, and disclosures are reviewed as one submission.
            Editing an approved item creates a new draft; prior approval never
            transfers.
          </p>
        </section>
        <p className="mt-6 text-xs text-[var(--hype-muted)]">
          Sample submissions for preview only.
        </p>
      </div>
    </div>
  );
}
