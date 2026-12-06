"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { creatorProfile } from "../data/profile";
import SettingsHeader from "./SettingsHeader";

const options = [
  { key: "campaign", title: "Campaign activity", description: "Offer decisions, due dates, and approval updates" },
  { key: "payout", title: "Payout updates", description: "Status changes, receipts, and required actions" },
  { key: "eligible", title: "New eligible campaigns", description: "A weekly digest matched to your profile" },
  { key: "product", title: "Product announcements", description: "Occasional news and product tips" },
] as const;
type Preference = (typeof options)[number]["key"];

export default function CreatorSettings({ workspace = "creator" }: { workspace?: "creator" | "brand" }) {
  const [preferences, setPreferences] = useState<Record<Preference, boolean>>({ campaign: true, payout: true, eligible: true, product: false });
  const [timezone, setTimezone] = useState("UTC");
  const [currency, setCurrency] = useState(workspace === "brand" ? "ETH" : "USD");
  const [notice, setNotice] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("Preview only â€” preferences have not been saved.");
  }

  return (
    <div className="mx-auto w-full max-w-[1200px] p-5 text-[var(--hype-text)] md:p-8">
      <SettingsHeader current="preferences" workspace={workspace} />
      <form onSubmit={submit} id="preferences">
        <div className="grid gap-6 lg:grid-cols-3">
          <section className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 lg:col-span-2"><h2 className="text-xl font-semibold">Keep the right things close.</h2><div className="mt-6 divide-y divide-[var(--hype-line)]">{options.map(item => <div key={item.key} className="flex items-center justify-between gap-4 py-5 first:pt-0 last:pb-0"><div><h3 className="text-sm font-medium">{workspace === "brand" && item.key === "payout" ? "Payment updates" : workspace === "brand" && item.key === "eligible" ? "New creator matches" : item.title}</h3><p className="mt-1.5 text-xs leading-5 text-[var(--hype-muted)]">{workspace === "brand" && item.key === "campaign" ? "Applications, campaign deadlines, and approval updates" : workspace === "brand" && item.key === "payout" ? "Funding, creator payments, and transaction updates" : workspace === "brand" && item.key === "eligible" ? "A weekly digest of creators matched to your campaigns" : workspace === "brand" && item.key === "product" ? item.description : item.description}</p></div><button type="button" role="switch" aria-label={workspace === "brand" && item.key === "payout" ? "Payment updates" : workspace === "brand" && item.key === "eligible" ? "New creator matches" : item.title} aria-checked={preferences[item.key]} onClick={() => { setPreferences(current => ({ ...current, [item.key]: !current[item.key] })); setNotice(""); }} className={`min-w-16 shrink-0 rounded-full px-4 py-2 text-xs font-semibold ${preferences[item.key] ? "bg-[var(--hype-pink)] text-white" : "bg-[var(--hype-surface2)] text-[var(--hype-muted)]"}`}>{preferences[item.key] ? "ON" : "OFF"}</button></div>)}</div></section>
          {workspace === "brand" ? <section className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6"><h2 className="text-xl font-semibold">Account security</h2><p className="mt-7 text-sm text-[var(--hype-muted)]">Brand account security details are not available in this preview.</p><Link href="/brand/settings/security" className="mt-8 block rounded-lg border border-[var(--hype-line)] px-4 py-2.5 text-center text-sm font-medium text-[var(--hype-muted)] hover:border-[var(--hype-pink)] hover:text-[var(--hype-text)]">Manage security</Link></section> : <section className="flex flex-col rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6"><h2 className="text-xl font-semibold">Account security</h2><p className="mt-7 break-all text-sm">{creatorProfile.email}</p><span className={`mt-4 self-start rounded-md px-2.5 py-1 text-xs ${creatorProfile.email_verified_at ? "bg-[var(--hype-green)]/10 text-[var(--hype-green)]" : "bg-[var(--hype-amber)]/10 text-[var(--hype-amber)]"}`}>{creatorProfile.email_verified_at ? "Email verified (sample)" : "Email not verified"}</span><p className="mt-7 text-sm text-[var(--hype-muted)]">Two-factor authentication: {creatorProfile.two_factor_confirmed_at ? "enabled" : "not enabled"} (sample)</p><Link href="/creator/settings/security" className="mt-8 block rounded-lg border border-[var(--hype-line)] px-4 py-2.5 text-center text-sm font-medium text-[var(--hype-muted)] hover:border-[var(--hype-pink)] hover:text-[var(--hype-text)] lg:mt-auto">Manage security</Link></section>}
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2"><label className="text-sm font-medium">Timezone<select value={timezone} onChange={event => { setTimezone(event.target.value); setNotice(""); }} className="mt-2 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-3 py-3 text-sm text-[var(--hype-text)]"><option value="UTC">UTC â€” Coordinated Universal Time</option><option value="Africa/Nairobi">Africa/Nairobi</option><option value="America/New_York">America/New York</option><option value="Europe/London">Europe/London</option></select></label><label className="text-sm font-medium">Display currency<select value={currency} onChange={event => { setCurrency(event.target.value); setNotice(""); }} className="mt-2 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-3 py-3 text-sm text-[var(--hype-text)]"><option value="ETH">ETH — Ether</option><option value="USD">USD â€” US Dollar</option><option value="KES">KES â€” Kenyan Shilling</option><option value="EUR">EUR â€” Euro</option><option value="GBP">GBP â€” British Pound</option></select></label></div>
        <div className="mt-8 flex flex-wrap items-center gap-4"><button type="submit" className="rounded-lg bg-[var(--hype-pink)] px-6 py-2.5 text-sm font-semibold text-white hover:opacity-90">Save preferences</button><button type="button" disabled className="cursor-not-allowed rounded-lg border border-[var(--hype-line)] px-6 py-2.5 text-sm text-[var(--hype-muted)]">Privacy &amp; data</button><p className="text-xs text-[var(--hype-muted)]">Sample preferences Â· Changes are not saved.</p></div>{notice && <p role="status" className="mt-3 text-sm text-[var(--hype-muted)]">{notice}</p>}
      </form>
    </div>
  );
}
