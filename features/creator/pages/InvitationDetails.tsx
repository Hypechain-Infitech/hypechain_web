"use client";

import Link from "next/link";
import { useState } from "react";
import { invitations } from "@/features/creator/data/invitations";
import { valeInvitationBrief } from "@/features/creator/data/invitationDetails";
import Confirmation from "@/states/confirmation/Confirmation";
import SuspendConfirmation from "@/states/confirmation/SuspendConfirmation";

type Invitation = (typeof invitations)[number];

export default function InvitationDetails({
  invitation,
}: {
  invitation: Invitation;
}) {
  const [response, setResponse] = useState<"interested" | "declined" | null>(
    null,
  );
  const brief = invitation.id === "vale-studio" ? valeInvitationBrief : null;

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header className="relative sm:pr-44">
          <Link
            href="/creator/invitations"
            className="mb-5 inline-flex rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-2.5 text-[13px] font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)] hover:text-[var(--hype-text)] sm:absolute sm:right-0 sm:top-0 sm:mb-0"
          >
            Back to invitations
          </Link>
          <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
            Invitations
          </p>
          <h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.02em]">
            An invitation, just for you.
          </h1>
          <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
            Creator workspace · All times in UTC
          </p>
        </header>
        <span className="mt-8 inline-block rounded-md bg-[var(--hype-green-soft)] px-3 py-1.5 text-[11px] text-[var(--hype-green)]">
          Authorized invitation
        </span>
        <div className="mt-7 grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
          <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-7 lg:min-h-[650px]">
            <p className="text-xs font-semibold text-[var(--hype-pink2)]">
              {invitation.brand}
            </p>
            <h2 className="mt-7 text-[28px] font-semibold leading-tight">
              {invitation.title}
            </h2>
            {brief ? (
              <>
                <blockquote className="mt-7 text-lg font-medium leading-relaxed">
                  “{brief.message}”
                </blockquote>
                <p className="mt-10 text-xs text-[var(--hype-muted)]">
                  {brief.sender}
                </p>
                <h3 className="mt-12 text-[11px] font-semibold uppercase text-[var(--hype-muted)]">
                  The brief
                </h3>
                <p className="mt-6 text-sm leading-5">{brief.brief}</p>
                <div className="mt-16 text-sm leading-5">
                  <p>Timeline: {brief.timeline}</p>
                  <p>Rights: {brief.rights}</p>
                  <p>Compensation: {invitation.fee} fixed fee</p>
                </div>
              </>
            ) : (
              <>
                <h3 className="mt-12 text-[11px] font-semibold uppercase text-[var(--hype-muted)]">
                  The brief
                </h3>
                <p className="mt-6 text-sm text-[var(--hype-muted)]">
                  The full brief is not available in this preview.
                </p>
                <p className="mt-10 text-sm">
                  Compensation: {invitation.fee} fixed fee
                </p>
              </>
            )}
            <p className="mt-20 text-xs text-[var(--hype-muted)]">
              This brief is private. Please do not share it outside the
              campaign.
            </p>
          </section>
          <aside className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 lg:min-h-[485px]">
            <h2 className="text-2xl font-semibold">They chose you.</h2>
            <p className="mt-6 text-[13px] text-[var(--hype-muted)]">
              Respond by {invitation.expiry}
              {brief ? ", 23:59 UTC" : ""}.
            </p>
            <p className="mt-14 text-sm leading-5">
              Expressing interest shares your profile with the brand. You’ll
              review a separate offer before anything becomes active.
            </p>
            {response ? (
              <p
                role="status"
                className="mt-16 rounded-lg bg-[var(--hype-soft)] p-4 text-sm"
              >
                You selected {response} in this preview. No response was sent.
              </p>
            ) : (
              <div className="mt-16 space-y-4">
                <Confirmation
                  title="Interested in this invitation?"
                  description="Confirm that you’re interested in this invitation."
                  triggerLabel="I’m interested"
                  confirmLabel="Confirm interest"
                  onConfirm={() => setResponse("interested")}
                  triggerClassName="w-full rounded-lg bg-[var(--hype-pink)] px-4 py-3 text-[13px] font-semibold text-white hover:bg-[var(--hype-pink2)]"
                />
                <SuspendConfirmation
                  title="Decline this invitation?"
                  description="Are you sure you want to decline this invitation?"
                  triggerLabel="Decline invitation"
                  confirmLabel="Decline invitation"
                  cancelLabel="Keep invitation"
                  onConfirm={() => setResponse("declined")}
                  triggerClassName="w-full rounded-lg border border-[var(--hype-line)] px-4 py-3 text-[13px] font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)] hover:text-[var(--hype-text)]"
                />
              </div>
            )}
            <p className="mt-9 text-xs text-[var(--hype-muted)]">
              No HypeTag is active yet.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
