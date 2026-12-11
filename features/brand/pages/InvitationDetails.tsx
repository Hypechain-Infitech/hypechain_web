"use client";

import { useState } from "react";
import {
  cancelInvitation,
  useCancelledInvitations,
} from "@/features/brand/data/invitationCancellation";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { brandApplications } from "@/features/brand/data/applications";
import { creators } from "@/features/brand/data/creators";
import { campaigns } from "@/features/brand/data/campaings";
import type { brandInvitations } from "@/features/brand/data/invitations";
import CancelConfirmation from "@/states/confirmation/CancelConfirmation";
import Confirmation from "@/states/confirmation/Confirmation";

type Invitation = (typeof brandInvitations)[number];
const card =
  "rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5 sm:p-6";

export default function InvitationDetails({
  invitation,
}: {
  invitation: Invitation;
}) {
  const creator = brandApplications.find(
    (item) => item.name === invitation.creator,
  );
  const profile = creators.find((item) => item.name === invitation.creator);
  const campaign = campaigns.find((item) => item.name === invitation.campaign);
  const cancelled = useCancelledInvitations().includes(invitation.id);
  const [cancelError, setCancelError] = useState(false);
  const pending = invitation.status === "Pending" && !cancelled;
  const firstName = invitation.creator.split(" ")[0];

  return (
    <main className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-4 pb-16 pt-8 text-[var(--hype-text)] sm:px-6 md:px-8">
      <div className="mx-auto max-w-[1500px]">
        <div className="flex w-full justify-end">
          <Link
            href="/brand/invitations"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--hype-pink2)] hover:underline"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back to
            invitations
          </Link>
        </div>
        <header className="mt-5 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold sm:text-3xl">
              Invitation details
            </h1>
            <p className="mt-3 text-sm text-[var(--hype-muted)]">
              Review your private invitation to {invitation.creator} for{" "}
              {invitation.campaign}.
            </p>
          </div>
          <div className="flex gap-3">
            <span
              className={`rounded-xl px-4 py-2 text-xs font-medium ${cancelled ? "bg-[var(--hype-bg)] text-[var(--hype-muted)]" : pending ? "bg-[#fff3df] text-[#925200]" : "bg-[#e5f4ed] text-[#087b59]"}`}
            >
              {cancelled
                ? "Cancelled"
                : pending
                  ? "Pending response"
                  : "Accepted"}
            </span>
          </div>
        </header>
        <section
          aria-label="Creator"
          className={`${card} mt-9 flex flex-col items-stretch gap-6 lg:flex-row lg:items-center lg:justify-between`}
        >
          <div className="flex min-w-0 items-center gap-4 lg:flex-1">
            <Image
              src={invitation.image}
              alt=""
              width={64}
              height={64}
              className="h-16 w-16 shrink-0 rounded-xl object-cover"
            />
            <div className="min-w-0">
              <h2 className="text-xl font-semibold">{invitation.creator}</h2>
              <p className="mt-1 text-xs text-[var(--hype-muted)]">
                {creator?.handle || "Username unavailable"}
                {campaign?.category ? ` ? ${campaign.category}` : ""}
              </p>
              <p className="mt-2 text-xs text-[var(--hype-muted)]">
                {campaign?.platforms?.join(" . ") || "Platforms unavailable"}
              </p>
            </div>
          </div>
          <div className="flex gap-10 lg:flex-1 lg:border-l lg:border-[var(--hype-line)] lg:pl-8">
            <div>
              <p className="text-xl font-semibold">
                {creator?.followers ?? "?"}
              </p>
              <p className="mt-2 text-xs text-[var(--hype-muted)]">Followers</p>
            </div>
            <div>
              <p className="text-xl font-semibold">
                {creator?.engagement ?? "?"}
              </p>
              <p className="mt-2 text-xs text-[var(--hype-muted)]">
                Engagement
              </p>
            </div>
          </div>
          {profile && (
            <Link
              href={`/brand/creators/${profile.id}`}
              className="w-full rounded-lg border border-[var(--hype-line)] px-8 py-3 text-center text-sm font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)] lg:w-auto lg:shrink-0"
            >
              View creator profile
            </Link>
          )}
        </section>
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
          <div className="space-y-6">
            <section className={card}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-semibold">Campaign &amp; offer</h2>
                {campaign && (
                  <Link
                    href={`/brand/campaigns/${campaign.id}`}
                    className="text-xs text-[var(--hype-pink2)] hover:underline"
                  >
                    View campaign ?
                  </Link>
                )}
              </div>
              <h3 className="mt-6 text-2xl font-semibold">
                {invitation.campaign}
              </h3>
              <p className="mt-2 text-xs text-[var(--hype-muted)]">
                Private creator invitation
              </p>
              <div className="mt-5 grid gap-6 border-t border-[var(--hype-line)] pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-[var(--hype-muted)]">
                    Proposed compensation
                  </p>
                  <p className="mt-3 text-3xl font-semibold">
                    ${invitation.offer.toLocaleString()}
                  </p>
                  <p className="mt-2 text-xs text-[var(--hype-muted)]">
                    Fixed fee ? USD
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[var(--hype-muted)]">
                    Campaign focus
                  </p>
                  <p className="mt-3 font-semibold">
                    {campaign?.category ?? "Not available"}
                  </p>
                  <p className="mt-2 text-xs text-[var(--hype-muted)]">
                    {campaign?.platforms?.join(" ? ") ||
                      "Platforms unavailable"}
                  </p>
                </div>
              </div>
              <p className="mt-6 text-xs text-[var(--hype-muted)]">
                Final terms are confirmed before the collaboration begins.
              </p>
            </section>
            <section className={card}>
              <h2 className="text-lg font-semibold">Invitation message</h2>
              <p className="mt-3 text-sm text-[var(--hype-muted)]">
                The invitation message is not available in this preview.
              </p>
            </section>
          </div>
          <div className="space-y-6">
            <section className={card}>
              <h2 className="text-lg font-semibold">
                {cancelled
                  ? "Invitation cancelled"
                  : pending
                    ? `Awaiting ${firstName}'s response`
                    : "Invitation accepted"}
              </h2>
              <p className="mt-3 text-sm leading-6 text-[var(--hype-muted)]">
                {cancelled
                  ? "This sample invitation was cancelled in this browser."
                  : pending
                    ? "Your invitation has been sent and is awaiting a response."
                    : `${firstName} has accepted this invitation.`}
              </p>
              <dl className="mt-5 border-t border-[var(--hype-line)] pt-5 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="text-[var(--hype-muted)]">Sent</dt>
                  <dd>{invitation.sent}</dd>
                </div>
              </dl>
              {pending && (
                <div className="mt-7 space-y-3">
                  <Confirmation
                    title="Send a reminder?"
                    description={`Reminders to ${invitation.creator} are not connected yet. No reminder will be sent.`}
                    triggerLabel="Send reminder"
                    confirmLabel="Send reminder"
                    onConfirm={() => {}}
                    triggerClassName="w-full rounded-lg bg-[var(--hype-pink)] px-4 py-3 text-sm font-semibold text-white hover:bg-[var(--hype-pink2)]"
                  />
                  <CancelConfirmation
                    title="Cancel this invitation?"
                    description={`Cancel the sample invitation to ${invitation.creator}? This only changes data in this browser.`}
                    triggerLabel="Cancel invitation"
                    confirmLabel="Cancel invitation"
                    cancelLabel="Keep invitation"
                    onConfirm={() =>
                      setCancelError(!cancelInvitation(invitation.id))
                    }
                    triggerClassName="w-full rounded-lg border border-[var(--hype-line)] px-4 py-3 text-sm font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)]"
                  />
                  <p className="text-xs text-[var(--hype-muted)]">
                    Reminders are not connected. Cancellation only changes this
                    browser&apos;s sample data.
                  </p>
                  {cancelError && (
                    <p role="alert" className="text-xs text-red-600">
                      Could not save the cancellation in this browser.
                    </p>
                  )}
                </div>
              )}
            </section>
            <section className={card}>
              <h2 className="text-lg font-semibold">Activity</h2>
              <div className="mt-5 flex gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--hype-pink)]" />
                <div>
                  <p className="text-sm font-semibold">Invitation sent</p>
                  <p className="mt-2 text-xs text-[var(--hype-muted)]">
                    {invitation.sent}
                  </p>
                </div>
              </div>
              <div className="mt-5 border-t border-[var(--hype-line)] pt-5">
                <h3 className="text-sm font-semibold">What happens next?</h3>
                <p className="mt-3 text-xs leading-5 text-[var(--hype-muted)]">
                  {cancelled
                    ? "This sample invitation is no longer active in this browser."
                    : pending
                      ? `Once ${firstName} accepts, you can confirm the terms and start the collaboration.`
                      : "Confirm the terms and start the collaboration."}
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
