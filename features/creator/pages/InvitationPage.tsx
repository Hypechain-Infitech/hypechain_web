"use client";

import { useState } from "react";
import Link from "next/link";
import { invitations, invitationStatuses, type InvitationStatus } from "@/features/creator/data/invitations";

export default function InvitationPage() {
  const [activeStatus, setActiveStatus] = useState<InvitationStatus>("Pending");

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header>
          <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">Invitations</p>
          <h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.02em]">A little more exclusive.</h1>
          <p className="mt-3 text-[13px] text-[var(--hype-muted)]">Creator workspace · All times in UTC</p>
        </header>

        <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3" aria-label="Filter invitations by status">
          {invitationStatuses.map(({ label, count }) => <button key={label} type="button" onClick={() => setActiveStatus(label)} aria-pressed={activeStatus === label} className="text-sm font-medium text-[var(--hype-pink2)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]">{label}<sup className="ml-1 text-[10px] leading-none">{count}</sup></button>)}
        </div>

        {activeStatus === "Pending" ? <div className="mt-11 space-y-6">
          {invitations.map((invitation) => <article key={invitation.id} className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center md:gap-7">
              <div className={`flex min-h-[150px] flex-col justify-between rounded-xl p-5 sm:h-[182px] sm:w-[202px] sm:shrink-0 ${invitation.accent === "green" ? "bg-[var(--hype-green-soft)]" : "bg-[var(--hype-soft)]"}`}>
                <p className="text-xl font-semibold">{invitation.brand}</p><p className="text-[10px] font-semibold uppercase text-[var(--hype-pink2)]">Invitation only</p>
              </div>
              <div className="min-w-0 flex-1 self-start sm:py-2">
                <h2 className="text-[22px] font-semibold leading-tight">{invitation.title}</h2>
                <p className="mt-4 text-[13px] text-[var(--hype-muted)]">Private campaign · {invitation.category} · {invitation.platform}</p>
                <p className="mt-6 text-lg font-semibold">{invitation.fee} fixed fee</p>
                <p className="mt-4 text-xs text-[var(--hype-amber)]">Expires {invitation.expiry}</p>
              </div>
              <Link href={`/creator/invitations/${invitation.id}`} className="rounded-lg bg-[var(--hype-pink)] px-6 py-3 text-center text-[13px] font-semibold text-white hover:bg-[var(--hype-pink2)] sm:w-[200px] sm:shrink-0">View invitation</Link>
            </div>

          </article>)}
        </div> : <p className="mt-11 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 text-sm text-[var(--hype-muted)]">Details for {activeStatus.toLowerCase()} invitations are not available in this preview.</p>}
        <p className="mt-20 text-[13px] text-[var(--hype-muted)]">Private campaigns are visible only to invited creators. An invitation is not an accepted collaboration.</p>
      </div>
    </div>
  );
}
