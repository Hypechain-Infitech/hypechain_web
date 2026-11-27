"use client";

import { useState } from "react";
import Link from "next/link";
import { brandProfile } from "@/features/brand/data/profile";

const fieldClass =
  "mt-2 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-3 py-3 text-[13px] text-[var(--hype-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hype-pink)]";

export default function ProfilePage() {
  const [profile, setProfile] = useState(brandProfile);
  const update = (
    field: "name" | "website" | "industry" | "location" | "about",
    value: string,
  ) => setProfile((current) => ({ ...current, [field]: value }));

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
              Workspace settings
            </p>
            <h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.02em]">
              Brand profile
            </h1>
            <p className="mt-3 text-sm text-[var(--hype-muted)]">
              Give creators a feel for who you are and what you stand for.
            </p>
          </div>
          <button
            type="button"
            disabled
            className="cursor-not-allowed rounded-lg bg-[var(--hype-pink)] px-10 py-3 text-[13px] font-semibold text-white opacity-50"
          >
            Save changes
          </button>
        </header>
        <p className="mt-5 text-xs text-[var(--hype-muted)]">
          Sample profile preview. Changes are temporary and cannot be saved yet.
        </p>
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
          <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
            <h2 className="text-xl font-semibold">Brand identity</h2>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <div
                aria-label="Sample brand logo"
                className="flex h-[72px] min-w-[124px] items-center justify-center rounded-xl bg-[var(--hype-soft)] px-4 text-2xl font-semibold text-[var(--hype-pink2)]"
              >
                {profile.name.trim().toUpperCase() || "BRAND"}
              </div>
              <button
                type="button"
                disabled
                className="cursor-not-allowed rounded-lg border border-[var(--hype-line)] px-8 py-3 text-[13px] font-semibold text-[var(--hype-muted)] opacity-60"
              >
                Change logo
              </button>
              <span className="text-xs text-[var(--hype-muted)]">
                Logo upload is not available yet.
              </span>
            </div>
            <div className="mt-9 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              <div>
                <label htmlFor="brand-name" className="text-xs font-medium">
                  Brand name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="brand-name"
                  required
                  value={profile.name}
                  onChange={(event) => update("name", event.target.value)}
                  className={fieldClass}
                />
                <p className="mt-2 text-[11px] text-[var(--hype-muted)]">
                  Your public brand name.
                </p>
              </div>
              <div>
                <label htmlFor="brand-website" className="text-xs font-medium">
                  Website
                </label>
                <input
                  id="brand-website"
                  type="url"
                  value={profile.website}
                  onChange={(event) => update("website", event.target.value)}
                  className={fieldClass}
                />
                <p className="mt-2 text-[11px] text-[var(--hype-muted)]">
                  Where creators can learn more.
                </p>
              </div>
              <div>
                <label htmlFor="brand-industry" className="text-xs font-medium">
                  Industry
                </label>
                <input
                  id="brand-industry"
                  value={profile.industry}
                  onChange={(event) => update("industry", event.target.value)}
                  className={fieldClass}
                />
                <p className="mt-2 text-[11px] text-[var(--hype-muted)]">
                  Used to improve creator matching.
                </p>
              </div>
              <div>
                <label htmlFor="brand-location" className="text-xs font-medium">
                  Location
                </label>
                <input
                  id="brand-location"
                  value={profile.location}
                  onChange={(event) => update("location", event.target.value)}
                  className={fieldClass}
                />
                <p className="mt-2 text-[11px] text-[var(--hype-muted)]">
                  Your primary business location.
                </p>
              </div>
            </div>
            <div className="mt-10">
              <label
                htmlFor="brand-about"
                className="text-[13px] font-semibold"
              >
                About your brand
              </label>
              <textarea
                id="brand-about"
                rows={4}
                value={profile.about}
                onChange={(event) => update("about", event.target.value)}
                className={`${fieldClass} resize-y leading-6`}
              />
            </div>
            <div className="mt-8">
              <h3 className="text-[13px] font-semibold">Brand values</h3>
              <ul className="mt-5 flex flex-wrap gap-3">
                {profile.values.map((value) => (
                  <li
                    key={value}
                    className="rounded-md bg-[var(--hype-soft)] px-3 py-1.5 text-xs text-[var(--hype-green)]"
                  >
                    {value}
                  </li>
                ))}
              </ul>
            </div>
          </section>
          <div className="space-y-6">
            <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
              <p className="text-[10px] font-semibold uppercase text-[var(--hype-muted)]">
                Your public profile · Preview
              </p>
              <p className="mt-9 break-words text-[30px] font-semibold text-[var(--hype-pink2)]">
                {profile.name.trim().toUpperCase() || "BRAND"}
              </p>
              <span className="mt-4 inline-block rounded-md bg-[var(--hype-soft)] px-3 py-1.5 text-xs text-[var(--hype-green)]">
                Sample verified brand
              </span>
              <h2 className="mt-9 text-xl font-semibold">{profile.tagline}</h2>
              <p className="mt-4 whitespace-pre-line text-[13px] leading-6 text-[var(--hype-muted)]">
                {profile.about}
              </p>
              <p className="mt-4 text-xs text-[var(--hype-muted)]">
                {profile.location} · {profile.industry}
              </p>
              <p className="mt-6 text-xs font-medium">
                8 active campaigns · 42 collaborations
              </p>
              <button
                type="button"
                disabled
                className="mt-10 w-full cursor-not-allowed rounded-lg border border-[var(--hype-line)] px-4 py-3 text-[13px] font-semibold text-[var(--hype-muted)] opacity-60"
              >
                Preview brand profile
              </button>
              <p className="mt-2 text-xs text-[var(--hype-muted)]">
                Public profile is not available yet.
              </p>
            </section>
            <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
              <h2 className="text-base font-semibold">Connected channels</h2>
              <ul className="mt-7 space-y-6">
                {profile.channels.map((channel) => (
                  <li
                    key={channel.name}
                    className="flex flex-wrap items-center justify-between gap-2 text-[13px]"
                  >
                    <span>
                      {channel.name} · {channel.handle}
                    </span>
                    <span className="rounded-md bg-[var(--hype-soft)] px-3 py-1.5 text-xs text-[var(--hype-green)]">
                      Sample
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="/brand/profile/linked-accounts"
                className="mt-8 block w-full rounded-lg border border-[var(--hype-line)] px-4 py-3 text-center text-[13px] font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
              >
                Manage connections
              </Link>
              <p className="mt-2 text-xs text-[var(--hype-muted)]">
                Channel connections are not available yet.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
