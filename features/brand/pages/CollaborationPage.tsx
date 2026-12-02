"use client";

import Link from "next/link";
import { useState } from "react";
import {
  collaborations,
  collaborationTabs,
  type CollaborationStatus,
} from "@/features/creator/data/collaborations";

export default function CollaborationPage() {
  const [tab, setTab] = useState<CollaborationStatus>("Active");
  return (
    <div className="min-h-[calc(100vh-72px)] min-w-0 bg-[var(--hype-bg)] px-4 pb-16 pt-6 text-[var(--hype-text)] sm:px-6 md:px-9 md:pb-20 md:pt-9">
      <div className="mx-auto min-w-0 max-w-[1400px]">
        <header>
          <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
            Collaborations
          </p>
          <h1 className="mt-3 text-2xl font-semibold sm:text-[30px] leading-tight tracking-[-0.02em]">
            Your work, moving forward.
          </h1>
          <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
            Creator workspace · All times in UTC
          </p>
        </header>
        <div
          className="mt-8 flex max-w-full gap-6 overflow-x-auto border-b border-[var(--hype-line)] sm:mt-12 sm:gap-8"
          aria-label="Filter collaborations by status"
        >
          {collaborationTabs.map(({ label, count }) => (
            <button
              key={label}
              type="button"
              aria-pressed={tab === label}
              onClick={() => setTab(label)}
              className={`shrink-0 border-b-2 px-1 pb-3 pt-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--hype-pink2)] ${tab === label ? "border-[var(--hype-pink2)] font-semibold text-[var(--hype-pink2)]" : "border-transparent font-medium text-[var(--hype-muted)] hover:text-[var(--hype-pink2)]"}`}
            >
              {label}
              <sup className="ml-1 text-[10px] leading-none">{count}</sup>
            </button>
          ))}
        </div>
        {tab === "Active" ? (
          <div className="mt-7 grid min-w-0 gap-4 sm:mt-11 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
            {collaborations.map((item) => (
              <article
                key={item.id}
                className="flex min-w-0 flex-col rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5 sm:min-h-[478px] sm:p-6"
              >
                <p className="text-xs font-semibold uppercase text-[var(--hype-pink2)]">
                  {item.brand}
                </p>
                <span
                  className={`mt-7 w-fit rounded-md px-3 py-1.5 text-[11px] ${item.status === "Changes requested" ? "bg-[var(--hype-soft)] text-[var(--hype-amber)]" : "bg-[var(--hype-green-soft)] text-[var(--hype-green)]"}`}
                >
                  {item.status}
                </span>
                <h2 className="mt-6 break-words text-xl font-semibold tracking-tight sm:mt-9 sm:text-2xl">
                  {item.title}
                </h2>
                <p className="mt-6 text-[13px] text-[var(--hype-muted)]">
                  {item.approved} of {item.total} deliverables approved
                </p>
                <div
                  role="progressbar"
                  aria-label={`Deliverables approved for ${item.title}`}
                  aria-valuemin={0}
                  aria-valuemax={item.total}
                  aria-valuenow={item.approved}
                  className="mt-7 h-1.5 overflow-hidden rounded-full bg-[var(--hype-line)]"
                >
                  <div
                    className="h-full rounded-full bg-[var(--hype-pink)]"
                    style={{ width: `${(item.approved / item.total) * 100}%` }}
                  />
                </div>
                <p className="mt-10 text-[13px] font-medium">{item.deadline}</p>
                <p className="mt-7 text-sm font-semibold">{item.fee} fixed</p>
                <Link
                  href={`/brand/collaborations/${item.id}`}
                  className="mt-8 block rounded-lg bg-[var(--hype-pink)] sm:mt-auto px-4 py-3 text-center text-[13px] font-semibold text-white hover:bg-[var(--hype-pink2)]"
                >
                  Open workspace
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <p className="mt-11 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 text-sm text-[var(--hype-muted)]">
            {tab} collaboration details are not available in this preview.
          </p>
        )}
      </div>
    </div>
  );
}
