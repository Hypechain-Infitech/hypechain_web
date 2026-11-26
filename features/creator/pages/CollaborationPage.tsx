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
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header>
          <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
            Collaborations
          </p>
          <h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.02em]">
            Your work, moving forward.
          </h1>
          <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
            Creator workspace · All times in UTC
          </p>
        </header>
        <div
          className="mt-12 flex flex-wrap gap-x-7 gap-y-3"
          aria-label="Filter collaborations by status"
        >
          {collaborationTabs.map(({ label, count }) => (
            <button
              key={label}
              type="button"
              aria-pressed={tab === label}
              onClick={() => setTab(label)}
              className="text-sm font-medium text-[var(--hype-pink2)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
            >
              {label}
              <sup className="ml-1 text-[10px] leading-none">{count}</sup>
            </button>
          ))}
        </div>
        {tab === "Active" ? (
          <div className="mt-11 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {collaborations.map((item) => (
              <article
                key={item.id}
                className="flex min-h-[478px] flex-col rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6"
              >
                <p className="text-xs font-semibold uppercase text-[var(--hype-pink2)]">
                  {item.brand}
                </p>
                <span
                  className={`mt-7 w-fit rounded-md px-3 py-1.5 text-[11px] ${item.status === "Changes requested" ? "bg-[var(--hype-soft)] text-[var(--hype-amber)]" : "bg-[#10291d] text-[var(--hype-green)]"}`}
                >
                  {item.status}
                </span>
                <h2 className="mt-9 text-2xl font-semibold tracking-tight">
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
                  href={`/creator/collaborations/${item.id}`}
                  className="mt-auto block rounded-lg bg-[var(--hype-pink)] px-4 py-3 text-center text-[13px] font-semibold text-white hover:bg-[var(--hype-pink2)]"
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
        <p className="mt-12 text-[13px] text-[var(--hype-muted)]">
          Accepted offers create a collaboration workspace and activate its
          HypeTag. Archived work stays available to you.
        </p>
        <p className="mt-4 text-xs text-[var(--hype-muted)]">
          Sample collaborations for preview only.
        </p>
      </div>
    </div>
  );
}
