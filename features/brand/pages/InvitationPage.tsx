"use client";

import { useCancelledInvitations } from "@/features/brand/data/invitationCancellation";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  brandInvitations,
  type InvitationStatus,
} from "@/features/brand/data/invitations";

type Filter = "All invitations" | InvitationStatus;
const tabs: Filter[] = ["All invitations", "Pending", "Accepted", "Cancelled"];

export default function InvitationPage() {
  const cancelledIds = useCancelledInvitations();
  const invitations = brandInvitations.map((item) => cancelledIds.includes(item.id) && item.status === "Pending" ? { ...item, status: "Cancelled" as const } : item);
  const [tab, setTab] = useState<Filter>("All invitations");
  const [campaign, setCampaign] = useState("");
  const visible = invitations.filter(
    (item) =>
      (tab === "All invitations" || item.status === tab) &&
      (!campaign || item.campaign === campaign),
  );
  const pending = invitations.filter(
    (item) => item.status === "Pending",
  ).length;
  const accepted = invitations.filter(
    (item) => item.status === "Accepted",
  ).length;
  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-8">
      <div className="mx-auto max-w-[1500px]">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
              Start a conversation
            </p>
            <h1 className="mt-3 text-3xl font-semibold">Invitations</h1>
            <p className="mt-2 text-sm text-[var(--hype-muted)]">
              Build private partnerships with creators you believe in.
            </p>
          </div>
          <Link
            href="/brand/creators"
            className="rounded-lg bg-[var(--hype-pink)] px-8 py-3 text-center text-[13px] font-semibold text-white hover:bg-[var(--hype-pink2)]"
          >
            + Invite creator
          </Link>
        </header>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            {
              label: "Pending invitations",
              value: String(pending),
              note: "Sample invitations",
            },
            {
              label: "Accepted invitations",
              value: String(accepted),
              note: "Sample invitations",
            },
            {
              label: "Acceptance rate",
              value: `${Math.round((accepted / invitations.length) * 100)}%`,
              note: "Of sample invitations",
            },
          ].map((metric) => (
            <section
              key={metric.label}
              className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5"
            >
              <h2 className="text-[13px] text-[var(--hype-muted)]">
                {metric.label}
              </h2>
              <p className="mt-3 text-3xl font-semibold">{metric.value}</p>
              <p className="mt-3 text-xs text-[var(--hype-muted)]">
                {metric.note}
              </p>
            </section>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
          <div
            className="flex flex-wrap gap-x-8 gap-y-3"
            aria-label="Filter invitations by status"
          >
            {tabs.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={tab === item}
                onClick={() => {
                  setTab(item);
                }}
                className={`text-sm hover:underline ${tab === item ? "font-semibold text-[var(--hype-pink2)]" : "font-medium text-[var(--hype-muted)]"}`}
              >
                {item}
                <sup className="ml-1 text-[10px]">
                  {item === "All invitations"
                    ? invitations.length
                    : invitations.filter((entry) => entry.status === item)
                        .length}
                </sup>
              </button>
            ))}
          </div>
          <select
            aria-label="Filter by campaign"
            value={campaign}
            onChange={(event) => {
              setCampaign(event.target.value);
            }}
            className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-5 py-3 text-[13px] text-[var(--hype-muted)]"
          >
            <option value="">All campaigns</option>
            {Array.from(
              new Set(brandInvitations.map((item) => item.campaign)),
            ).map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className="mt-5 overflow-x-auto rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)]">
          <table className="w-full min-w-[750px] text-left text-[13px]">
            <thead className="text-[10px] uppercase text-[var(--hype-muted)]">
              <tr>
                {[
                  "Creator",
                  "Campaign",
                  "Offer",
                  "Status",
                  "Sent",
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
              {visible.length ? (
                visible.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t border-[var(--hype-line)]"
                  >
                    <th scope="row" className="px-5 py-4 font-semibold">
                      <div className="flex items-center gap-3">
                        <Image
                          src={item.image}
                          alt=""
                          width={44}
                          height={44}
                          className="h-11 w-11 rounded-lg object-cover"
                        />
                        {item.creator}
                      </div>
                    </th>
                    <td className="px-5 py-4 text-[var(--hype-muted)]">
                      {item.campaign}
                    </td>
                    <td className="px-5 py-4">
                      ${item.offer.toLocaleString()}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-md px-3 py-1.5 text-xs ${item.status === "Pending" ? "bg-[var(--hype-soft)] text-[var(--hype-amber)]" : "bg-[var(--hype-green-soft)] text-[var(--hype-green)]"}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-[var(--hype-muted)]">
                      {item.sent}
                    </td>
                    <td className="px-5 py-4">
                      <Link
                        href={`/brand/invitations/${item.id}`}
                        className="text-sm font-medium text-[var(--hype-pink2)] hover:underline"
                      >
                        View ?
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-10 text-center text-sm text-[var(--hype-muted)]"
                  >
                    No invitations match these filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <section className="mt-7 rounded-xl bg-[var(--hype-soft)] p-6">
          <h2 className="text-xl font-semibold">
            A personal invitation goes further.
          </h2>
          <p className="mt-3 text-[13px] leading-6">
            Tell creators why they’re a great fit. Include a clear brief, a fair
            offer and a little room for their creativity.
          </p>
        </section>
      </div>
    </div>
  );
}
