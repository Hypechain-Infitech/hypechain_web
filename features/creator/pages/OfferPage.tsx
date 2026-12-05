"use client";

import Link from "next/link";
import { useState } from "react";

import {
  partnerships,
  pendingOffer,
  statuses,
  type Status,
} from "@/features/creator/data/offers";

export default function OfferPage() {
  const [activeStatus, setActiveStatus] = useState<Status>("Action needed");

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header>
          <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
            Offers
          </p>
          <h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.02em]">
            Good work starts with clear terms.
          </h1>
          <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
            Creator workspace · All times in UTC
          </p>
        </header>

        <div
          className="mt-12 flex flex-wrap gap-x-7 gap-y-3"
          aria-label="Filter offers by status"
        >
          {statuses.map(({ label, count }) => (
            <button
              key={label}
              type="button"
              onClick={() => setActiveStatus(label)}
              aria-pressed={activeStatus === label}
              className="text-sm font-medium text-[var(--hype-pink2)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
            >
              {label}
              <sup className="ml-1 text-[10px] leading-none">{count}</sup>
            </button>
          ))}
        </div>

        {activeStatus === "Action needed" && (
          <article className="mt-11 flex flex-col gap-8 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 md:min-h-[240px] md:flex-row md:justify-between">
            <div>
              <span className="inline-block min-w-[173px] rounded-md bg-[var(--hype-soft)] px-2.5 py-1.5 text-[11px] text-[var(--hype-amber)]">
                {pendingOffer.status}
              </span>
              <h2 className="mt-7 text-2xl font-semibold tracking-tight">
                Aster · Everyday Rituals
              </h2>
              <p className="mt-4 text-sm text-[var(--hype-muted)]">
                1 Reel + 2 Stories&nbsp; · &nbsp;Organic rights for 90 days
              </p>
              <p className="mt-10 text-xs text-[var(--hype-amber)]">
                Offer expires {pendingOffer.expiry}
              </p>
            </div>
            <div className="md:w-[260px] md:shrink-0">
              <p className="text-[34px] font-semibold leading-tight">
                {pendingOffer.fee}
              </p>
              <p className="mt-2 text-xs text-[var(--hype-muted)]">
                {pendingOffer.feeDescription}
              </p>
              <Link
                href={`/creator/offers/${pendingOffer.id}`}
                className="mt-12 block rounded-lg bg-[var(--hype-pink)] px-5 py-3 text-center text-[13px] font-semibold text-white hover:bg-[var(--hype-pink2)]"
              >
                Review terms
              </Link>
            </div>
          </article>
        )}

        {(activeStatus === "Action needed" || activeStatus === "Accepted") && (
          <section className={activeStatus === "Accepted" ? "mt-11" : "mt-14"}>
            <h2 className="text-xl font-semibold">Accepted partnerships</h2>
            <div className="mt-5 space-y-4 sm:hidden">
              {partnerships.map((row) => (
                <article
                  key={row.id}
                  className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-medium">{row.campaign}</h3>
                    <span className="text-right text-xs text-[var(--hype-muted)]">
                      {row.status}
                    </span>
                  </div>
                  <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <dt className="text-[var(--hype-muted)]">Agreed fee</dt>
                      <dd className="mt-1">{row.fee}</dd>
                    </div>
                    <div>
                      <dt className="text-[var(--hype-muted)]">Accepted</dt>
                      <dd className="mt-1">{row.accepted}</dd>
                    </div>
                  </dl>
                  <Link
                    href={`/creator/offers/${row.id}`}
                    aria-label={`View accepted offer for ${row.campaign}`}
                    className="mt-4 block w-full rounded-lg border border-[var(--hype-line)] px-3 py-2 text-center text-sm font-medium text-[var(--hype-pink2)] hover:border-[var(--hype-pink)]"
                  >
                    View offer
                  </Link>
                </article>
              ))}
            </div>
            <div className="mt-5 hidden overflow-x-auto rounded-t-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] sm:block">
              <table className="w-full min-w-[650px] text-left text-[13px]">
                <thead className="text-[10px] uppercase text-[var(--hype-muted)]">
                  <tr>
                    {[
                      "Campaign",
                      "Agreed fee",
                      "Accepted",
                      "Status",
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
                  {partnerships.map((row) => (
                    <tr key={row.campaign}>
                      <th scope="row" className="px-5 py-7 font-medium">
                        {row.campaign}
                      </th>
                      <td className="px-5 py-7 text-[var(--hype-muted)]">
                        {row.fee}
                      </td>
                      <td className="px-5 py-7 text-[var(--hype-muted)]">
                        {row.accepted}
                      </td>
                      <td className="px-5 py-7 text-[var(--hype-muted)]">
                        {row.status}
                      </td>
                      <td className="px-5 py-7">
                        <Link
                          href={`/creator/offers/${row.id}`}
                          aria-label={`View accepted offer for ${row.campaign}`}
                          className="whitespace-nowrap rounded-lg border border-[var(--hype-line)] px-3 py-2 font-medium text-[var(--hype-pink2)] hover:border-[var(--hype-pink)]"
                        >
                          View offer
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
        {(activeStatus === "Declined" || activeStatus === "Expired") && (
          <p className="mt-11 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 text-sm text-[var(--hype-muted)]">
            Details for {activeStatus.toLowerCase()} offers are not available
            yet.
          </p>
        )}
      </div>
    </div>
  );
}
