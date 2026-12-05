"use client";

import Link from "next/link";
import { useState } from "react";
import { activeTags } from "@/features/creator/data/hypeTags";

export default function HyperTagPage() {
  const [filter, setFilter] = useState<"Active" | "Archived">("Active");

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header>
          <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
            HypeTag
          </p>
          <h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.02em]">
            Give your impact a clear signal.
          </h1>
          <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
            Creator workspace · All times in UTC
          </p>
        </header>

        <div
          className="mt-12 flex flex-wrap gap-7"
          aria-label="Filter HypeTags by status"
        >
          {(["Active", "Archived"] as const).map((status) => (
            <button
              key={status}
              type="button"
              aria-pressed={filter === status}
              onClick={() => setFilter(status)}
              className="text-sm font-medium text-[var(--hype-pink2)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
            >
              {status}{" "}
              <span className="ml-1">
                {status === "Active" ? activeTags.length : 4}
              </span>
            </button>
          ))}
        </div>

        {filter === "Active" ? (
          <>
          <div className="mt-10 space-y-4 sm:hidden">
            {activeTags.map((tag) => (
              <article key={tag.id} className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-medium">{tag.campaign}</h2>
                  <span className="text-xs text-[var(--hype-muted)]">Active</span>
                </div>
                <dl className="mt-4 space-y-3 text-sm">
                  <div><dt className="text-[var(--hype-muted)]">HypeTag ID</dt><dd className="mt-1 break-all">{tag.id}</dd></div>
                  <div><dt className="text-[var(--hype-muted)]">Link</dt><dd className="mt-1 break-all">{tag.link}</dd></div>
                </dl>
                <Link href={`/creator/hypetag/${tag.slug}`} aria-label={`View HypeTag details for ${tag.campaign}`} className="mt-4 block w-full rounded-lg border border-[var(--hype-line)] px-3 py-2 text-center text-sm font-medium text-[var(--hype-pink2)] hover:border-[var(--hype-pink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]">View details</Link>
              </article>
            ))}
          </div>
          <div className="mt-10 hidden overflow-x-auto rounded-t-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] sm:block">
            <table className="w-full min-w-[750px] text-left text-[13px]">
              <thead className="text-[10px] uppercase text-[var(--hype-muted)]">
                <tr>
                  <th scope="col" className="px-5 py-4 font-medium">
                    Campaign
                  </th>
                  <th scope="col" className="px-5 py-4 font-medium">
                    HypeTag ID
                  </th>
                  <th scope="col" className="px-5 py-4 font-medium">
                    Status
                  </th>
                  <th scope="col" className="px-5 py-4 font-medium">
                    Link
                  </th>
                  <th scope="col" className="px-5 py-4 font-medium">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {activeTags.map((tag) => (
                  <tr key={tag.id}>
                    <th scope="row" className="px-5 py-6 font-medium">
                      <Link
                        href={`/creator/hypetag/${tag.slug}`}
                        className="hover:text-[var(--hype-pink2)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
                      >
                        {tag.campaign}
                      </Link>
                    </th>
                    <td className="px-5 py-6 text-[var(--hype-muted)]">
                      {tag.id}
                    </td>
                    <td className="px-5 py-6 text-[var(--hype-muted)]">
                      Active
                    </td>
                    <td className="px-5 py-6 text-[var(--hype-muted)]">
                      {tag.link}
                    </td>
                    <td className="px-5 py-6">
                        <Link
                          href={`/creator/hypetag/${tag.slug}`}
                          aria-label={`View HypeTag details for ${tag.campaign}`}
                          className="inline-block whitespace-nowrap rounded-lg border border-[var(--hype-line)] px-3 py-2 font-medium text-[var(--hype-pink2)] hover:border-[var(--hype-pink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
                        >
                          View details
                        </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          </>
        ) : (
          <p className="mt-10 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 text-sm text-[var(--hype-muted)]">
            Archived HypeTag details are not available in this preview.
          </p>
        )}

        <section className="mt-14 rounded-xl bg-[var(--hype-soft)] p-7">
          <h2 className="text-[26px] font-semibold leading-tight">
            A link between your work and its impact.
          </h2>
          <p className="mt-6 text-sm leading-6">
            Use your assigned link exactly as provided. HypeTag connects
            eligible clicks, redemptions, orders, and sales to your
            collaboration.
          </p>
          <ol className="mt-14 grid gap-5 text-base font-semibold md:grid-cols-3">
            <li>01&nbsp;&nbsp; Share your link</li>
            <li>02&nbsp;&nbsp; Track measurable activity</li>
            <li>03&nbsp;&nbsp; See attributed outcomes</li>
          </ol>
          <p className="mt-11 text-xs leading-5">
            Assigned only after offer acceptance. No personal visitor identities
            are exposed.
          </p>
        </section>
      </div>
    </div>
  );
}
