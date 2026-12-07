"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeft, Bookmark, Check, UserRound } from "lucide-react";
import type { CreatorPreview } from "@/features/brand/data/creators";
import { brandInvitations } from "@/features/brand/data/invitations";
import { useCancelledInvitations } from "@/features/brand/data/invitationCancellation";
import { campaigns } from "../data/campaings";

const card =
  "rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5 sm:p-6";
export default function CreatorDetailsPage({
  creator,
}: {
  creator: CreatorPreview;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [inviteCreator, setInviteCreator] = useState("");
  const [inviteCampaign, setInviteCampaign] = useState("");
  const [inviteMessage, setInviteMessage] = useState("");
  const [saved, setSaved] = useState(false);
  const cancelledIds = useCancelledInvitations();
  const invitation = brandInvitations.find(
    (item) => item.creator === creator.name && !cancelledIds.includes(item.id),
  );
  const channels = [
    { name: "Instagram", handle: creator.instagram, icon: "instagram" },
    { name: "TikTok", handle: creator.tiktok, icon: "tiktok" },
    { name: "YouTube", handle: creator.youtube, icon: "youtube" },
  ].filter((channel) => channel.handle);
  const firstName = creator.name.split(" ")[0];
  const followers = new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(creator.followers);
  return (
    <main className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-4 pb-16 pt-8 text-[var(--hype-text)] sm:px-6 md:px-8">
      <div className="mx-auto max-w-[1500px]">
        <Link
          href="/brand/creators"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--hype-pink2)] hover:underline"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back to discover
          creators
        </Link>
        <header className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-semibold">Creator details</h1>
          <div className="flex w-full flex-wrap gap-3 sm:w-auto">
            <button
              type="button"
              onClick={() => setSaved(!saved)}
              aria-pressed={saved}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-6 py-3 text-sm font-semibold text-[var(--hype-muted)] sm:flex-none"
            >
              <Bookmark
                aria-hidden="true"
                className="h-4 w-4"
                fill={saved ? "currentColor" : "none"}
              />
              {saved ? "Saved" : "Save creator"}
            </button>
            <button
              type="button"
              onClick={() => {
                setInviteCreator(creator.name);
                setInviteCampaign("");
                setInviteMessage("");
                dialogRef.current?.showModal();
              }}
              className="flex-1 rounded-lg bg-[var(--hype-pink)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--hype-pink2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hype-pink2)] sm:flex-none"
            >
              Invite to campaign
            </button>
          </div>
        </header>
        <section
          className={`${card} mt-7 flex flex-col gap-6 lg:flex-row lg:items-center`}
          aria-label="Creator overview"
        >
          <div className="flex flex-1 flex-col gap-4 sm:flex-row">
            {creator.image ? (
              <div className="relative h-44 w-40 shrink-0 overflow-hidden rounded-xl">
                <Image
                  src={creator.image}
                  alt={`Portrait of ${creator.name}`}
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="flex h-44 w-40 items-center justify-center rounded-xl bg-[var(--hype-bg)]">
                <UserRound
                  aria-hidden="true"
                  className="h-12 w-12 text-[var(--hype-muted)]"
                />
              </div>
            )}
            <div className="min-w-0">
              <h2 className="text-2xl font-semibold">{creator.name}</h2>
              <p className="mt-2 text-sm text-[var(--hype-muted)]">
                {creator.instagram ??
                  creator.tiktok ??
                  creator.youtube ??
                  "Username unavailable"}
              </p>
              <p className="mt-4 text-sm text-[var(--hype-muted)]">
                {creator.location}
              </p>
              <p className="mt-4 inline-block rounded-xl bg-[var(--hype-soft)] px-3 py-2 text-xs text-[var(--hype-pink2)]">
                {creator.niches.join(" . ")}
              </p>
              <div className="mt-4 flex items-center gap-2">
                {channels.length ? (
                  channels.map((channel) => (
                    <span
                      key={channel.name}
                      title={`${channel.name}: ${channel.handle}`}
                      aria-label={`${channel.name}: ${channel.handle}`}
                    >
                      <Image
                        src={`/socials/${channel.icon}.svg`}
                        alt=""
                        width={20}
                        height={20}
                      />
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-[var(--hype-muted)]">
                    No social channels available
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="w-full lg:max-w-md">
            <div className="flex justify-start lg:justify-end">
              <span className="rounded-xl bg-[#e5f4ed] px-3 py-2 text-xs text-[#087b59]">
                {creator.match}% brand match
              </span>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div>
                <p className="text-2xl font-semibold sm:text-3xl">
                  {followers}
                </p>
                <p className="mt-1 text-xs text-[var(--hype-muted)]">
                  Followers
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold sm:text-3xl">
                  {creator.engagement}%
                </p>
                <p className="mt-1 text-xs text-[var(--hype-muted)]">
                  Engagement
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold sm:text-3xl">
                  {new Intl.NumberFormat("en-US", {
                    notation: "compact",
                    maximumFractionDigits: 1,
                  }).format(
                    Math.round((creator.followers * creator.engagement) / 100),
                  )}
                </p>
                <p className="mt-1 text-xs text-[var(--hype-muted)]">
                  Est. avg. engagements per post
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold sm:text-3xl">
                  {channels.length}
                </p>
                <p className="mt-1 text-xs text-[var(--hype-muted)]">
                  Platforms
                </p>
              </div>
            </div>
          </div>
        </section>
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
          <div className="space-y-6">
            <section className={card}>
              <h2 className="text-lg font-semibold">About {firstName}</h2>
              <p className="mt-4 text-sm leading-6 text-[var(--hype-muted)]">
                {creator.bio || "Creator bio is not available in this preview."}
              </p>
              <p className="mt-5 text-sm text-[var(--hype-pink2)]">
                <span className="mr-4 text-xs font-semibold uppercase text-[var(--hype-muted)]">
                  Content focus
                </span>
                {creator.niches.join(" ? ")}
              </p>
            </section>
            <section className={card}>
              <div className="flex justify-between gap-3">
                <h2 className="text-lg font-semibold">Social channels</h2>
                <span className="text-xs text-[var(--hype-muted)]">
                  {channels.length} platforms
                </span>
              </div>
              <div className="mt-4 divide-y divide-[var(--hype-line)] border-t border-[var(--hype-line)]">
                {channels.length ? (
                  channels.map((channel) => (
                    <div
                      key={channel.name}
                      className="flex flex-wrap justify-between gap-3 py-4 text-sm"
                    >
                      <span className="font-semibold">{channel.name}</span>
                      <span className="text-[var(--hype-muted)]">
                        {channel.handle}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="py-4 text-sm text-[var(--hype-muted)]">
                    No social channels available.
                  </p>
                )}
              </div>
            </section>
            <section className={card}>
              <h2 className="text-lg font-semibold">Creator portfolio</h2>
              <p className="mt-4 text-sm text-[var(--hype-muted)]">
                A portfolio link is not available in this preview.
              </p>
            </section>
          </div>
          <div className="space-y-6">
            <section className="rounded-xl bg-[var(--hype-soft)] p-6">
              <h2 className="text-lg font-semibold">
                A natural fit for your brand
              </h2>
              <p className="mt-3 text-sm text-[var(--hype-pink2)]">
                {creator.match}% match in creator discovery
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                {creator.niches.map((niche) => (
                  <li key={niche} className="flex items-center gap-2">
                    <Check aria-hidden="true" className="h-4 w-4" />
                    {niche}
                  </li>
                ))}
              </ul>
            </section>
            <section className={card}>
              <h2 className="text-lg font-semibold">Your brand relationship</h2>
              {invitation ? (
                <>
                  <span className="mt-4 inline-block rounded-xl bg-[var(--hype-soft)] px-3 py-2 text-xs text-[var(--hype-pink2)]">
                    {invitation.status === "Pending"
                      ? "Pending response"
                      : invitation.status}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">
                    {invitation.campaign}
                  </h3>
                  <p className="mt-2 text-xs text-[var(--hype-muted)]">
                    Private invitation
                  </p>
                  <div className="mt-5 border-t border-[var(--hype-line)] pt-5">
                    <p className="text-xs text-[var(--hype-muted)]">
                      Proposed compensation
                    </p>
                    <p className="mt-3 text-2xl font-semibold">
                      ${invitation.offer.toLocaleString()}
                    </p>
                    <p className="mt-1 text-xs text-[var(--hype-muted)]">
                      Fixed fee ? USD
                    </p>
                  </div>
                  <Link
                    href={`/brand/invitations/${invitation.id}`}
                    className="mt-6 block rounded-lg border border-[var(--hype-line)] px-4 py-3 text-center text-sm font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)]"
                  >
                    View invitation
                  </Link>
                </>
              ) : (
                <p className="mt-4 text-sm text-[var(--hype-muted)]">
                  No active sample invitation for this creator.
                </p>
              )}
            </section>
          </div>
        </div>
      </div>
      <dialog
        ref={dialogRef}
        aria-labelledby="invite-title"
        className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 text-[var(--hype-text)] backdrop:bg-black/70"
      >
        <h2 id="invite-title" className="text-xl font-semibold">
          Invite {inviteCreator}
        </h2>
        <p className="mt-2 text-sm text-[var(--hype-muted)]">
          Choose a campaign and prepare a message for this creator.
        </p>
        <label className="mt-6 block text-sm font-medium">
          Campaign
          <select
            value={inviteCampaign}
            onChange={(event) => setInviteCampaign(event.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface2)] px-3 text-sm"
          >
            <option value="">Select a campaign</option>
            {campaigns
              .filter((campaign) => campaign.status === "ACTIVE")
              .map((campaign) => (
                <option key={campaign.id} value={campaign.id}>
                  {campaign.name}
                </option>
              ))}
          </select>
        </label>
        <label className="mt-5 block text-sm font-medium">
          Message <span className="text-[var(--hype-muted)]">(optional)</span>
          <textarea
            value={inviteMessage}
            onChange={(event) => setInviteMessage(event.target.value)}
            className="mt-2 min-h-24 w-full resize-y rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface2)] p-3 text-sm outline-none focus:border-[var(--hype-pink)]"
            placeholder="Introduce your campaign"
          />
        </label>
        <p className="mt-4 text-xs text-[var(--hype-muted)]">
          Invitations are not connected yet; this message will not be sent.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="rounded-lg border border-[var(--hype-line)] px-5 py-2.5 text-sm"
          >
            Close
          </button>
          <button
            type="button"
            disabled
            title="Invitation sending is not connected yet"
            className="cursor-not-allowed rounded-lg bg-[var(--hype-pink)] px-5 py-2.5 text-sm font-semibold text-white opacity-60"
          >
            Send invitation
          </button>
        </div>
      </dialog>
    </main>
  );
}
