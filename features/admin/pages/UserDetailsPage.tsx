"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import SuspendConfirmation from "@/states/confirmation/SuspendConfirmation";
import Confirmation from "@/states/confirmation/Confirmation";
import { formatUserDate, type AdminUser } from "../data/user";

const card =
  "rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6";
export default function UserDetailsPage({ user }: { user: AdminUser }) {
  const [tab, setTab] = useState("Overview");
  return (
    <div className="mx-auto min-h-screen max-w-[1500px] p-5 text-[var(--hype-text)] md:p-8">
      <header className="flex flex-wrap items-start justify-between gap-5">
        <div className="flex items-center gap-4">
          <div className="relative grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-full bg-[var(--hype-soft)] text-lg font-semibold text-[var(--hype-pink2)]">
            {user.image ? (
              <Image
                src={user.image}
                alt={`Profile of ${user.name}`}
                fill
                sizes="64px"
                className="object-cover"
              />
            ) : (
              <span aria-hidden="true">
                {user.name
                  .trim()
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((part) => part[0])
                  .join("")
                  .toUpperCase()}
              </span>
            )}
          </div>
          <div>
            <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
              {user.name}
            </h1>
            <p className="mt-3 text-sm text-[var(--hype-muted)]">
              Review account activity, verification and platform access.
            </p>
          </div>
        </div>
        <Link
          href="/admin/users"
          className="w-full rounded-lg border border-[var(--hype-line)] px-5 py-2.5 text-center text-sm font-semibold text-[var(--hype-muted)] hover:text-[var(--hype-text)] sm:w-auto"
        >
          ← Back to users
        </Link>
      </header>
      <div className="mt-8 grid items-start gap-6 lg:grid-cols-3">
        <aside className={`${card} space-y-6`}>
          <p className="text-xs font-medium uppercase text-[var(--hype-pink2)]">
            {user.role} account
          </p>
          <div>
            <h2 className="text-xl font-semibold">{user.name}</h2>
            <p className="mt-3 break-all text-sm text-[var(--hype-muted)]">
              {user.instagram ? `${user.instagram} · ` : ""}
              {user.email}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <span
              className={`rounded-md px-3 py-1.5 text-xs ${user.accountStatus === "Active" ? "bg-[var(--hype-green)]/10 text-[var(--hype-green)]" : user.accountStatus === "Review" ? "bg-[var(--hype-amber)]/10 text-[var(--hype-amber)]" : "bg-red-500/10 text-red-400"}`}
            >
              {user.accountStatus}
            </span>
            <span
              className={`rounded-md px-3 py-1.5 text-xs ${user.verification === "Verified" ? "bg-[var(--hype-green)]/10 text-[var(--hype-green)]" : "bg-[var(--hype-amber)]/10 text-[var(--hype-amber)]"}`}
            >
              {user.verification}
            </span>
          </div>
          <dl className="space-y-5 text-sm">
            {[
              ["Account ID", user.id],
              ["Joined", formatUserDate(user.created_at)],
              ["Location", user.location],
              ["Primary channel", user.primaryChannel],
              ["Assigned owner", "Not available"],
              ["Last sign-in", "Not available"],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs text-[var(--hype-muted)]">{label}</dt>
                <dd className="mt-1">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="space-y-3 pt-4">
            <Confirmation
              title="Reset account access?"
              description={`Resetting access for${user.name} will immediately gain access to their account.`}
              triggerLabel="Reset access"
              confirmLabel="Reset Access"
              onConfirm={() => {}}
              triggerClassName="w-full rounded-lg border border-[var(--hype-line)] px-4 py-2.5 text-sm text-[var(--hype-muted)] hover:border-[var(--hype-pink)] hover:text-[var(--hype-text)]"
            />
            <SuspendConfirmation
              icon={
                <svg viewBox="0 0 96 96" fill="none" className="h-24 w-24">
                  <circle cx="48" cy="48" r="38" fill="var(--hype-surface)" />
                  <circle
                    cx="48"
                    cy="48"
                    r="27"
                    stroke="#dc2626"
                    strokeWidth="2.5"
                  />
                  <circle
                    cx="48"
                    cy="40"
                    r="7"
                    stroke="#dc2626"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M35 63c1.5-6 6.5-10 13-10s11.5 4 13 10M28.9 28.9l38.2 38.2"
                    stroke="#dc2626"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              }
              title={`Suspend ${user.name}'s account?`}
              description={`${user.name} will immediately lose access to their account and be signed out of all active sessions.`}
              triggerLabel="Suspend account"
              confirmLabel="Suspend Account"
              onConfirm={() => {}}
              triggerClassName="w-full rounded-lg border border-[var(--hype-pink)] px-4 py-2.5 text-sm text-[var(--hype-muted)] hover:bg-[var(--hype-soft)] hover:text-[var(--hype-text)]"
            />
          </div>
        </aside>
        <div className="space-y-6 lg:col-span-2">
          <section className={card}>
            <h2 className="text-lg font-semibold">Account overview</h2>
            <nav
              aria-label="Account sections"
              className="mt-5 flex flex-wrap gap-5"
            >
              {["Overview", "Collaborations", "Payments", "Security"].map(
                (item) => (
                  <button
                    key={item}
                    type="button"
                    aria-current={tab === item ? "page" : undefined}
                    onClick={() => setTab(item)}
                    className={`text-sm ${tab === item ? "font-semibold text-[var(--hype-pink2)]" : "text-[var(--hype-muted)] hover:text-[var(--hype-text)]"}`}
                  >
                    {item}
                  </button>
                ),
              )}
            </nav>
            {tab === "Overview" ? (
              <>
                <div className="mt-9 grid gap-6 sm:grid-cols-3">
                  {[
                    ["Collaborations", String(user.collaborations)],
                    ["Lifetime earnings", `$${user.earnings.toLocaleString()}`],
                    ["Open disputes", String(user.disputes)],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <p className="text-xs text-[var(--hype-muted)]">
                        {label}
                      </p>
                      <p className="mt-2 text-3xl font-semibold">{value}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-10">
                  <h3 className="font-semibold">Verification &amp; security</h3>
                  <p className="mt-5 text-sm leading-6 text-[var(--hype-muted)]">
                    Identity verification: {user.verification.toLowerCase()}
                    <br />
                    Email{" "}
                    {user.email_verified_at ? "confirmed" : "not confirmed"} ·
                    Two-factor authentication{" "}
                    {user.two_factor_confirmed_at ? "enabled" : "not confirmed"}
                    <br />
                    Additional risk information unavailable.
                  </p>
                </div>
              </>
            ) : (
              <p className="mt-9 text-sm text-[var(--hype-muted)]">
                {tab} details are not available in this sample.
              </p>
            )}
          </section>
          <section className={card}>
            <h2 className="text-lg font-semibold">Recent activity</h2>
            {user.activity.length ? (
              <ul className="mt-7 space-y-8">
                {user.activity.map((item) => (
                  <li
                    key={`${item.time}-${item.description}`}
                    className="grid gap-2 text-sm sm:grid-cols-[160px_1fr]"
                  >
                    <span className="text-xs text-[var(--hype-muted)]">
                      {item.time} UTC
                    </span>
                    <span>{item.description}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-7 text-sm text-[var(--hype-muted)]">
                No sample activity is available for this account.
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
