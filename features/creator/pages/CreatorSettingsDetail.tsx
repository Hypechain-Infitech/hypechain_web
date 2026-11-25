import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { creatorProfile } from "../data/profile";
import SettingsHeader from "./SettingsHeader";

type Section = "notifications" | "security";

export default function CreatorSettingsDetail({ section }: { section: Section }) {
  return (
    <div className="mx-auto w-full max-w-[1200px] p-5 text-[var(--hype-text)] md:p-8">
      {section === "security" ? <SettingsHeader current="security" /> : <><Link href="/creator/settings" className="mb-5 inline-flex items-center gap-2 text-sm text-[var(--hype-pink2)] hover:underline"><ArrowLeft size={16} /> Back to settings</Link><p className="mb-3 text-xs font-bold uppercase tracking-wide text-[var(--hype-pink2)]">Creator workspace / Settings</p><h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Notification settings</h1></>}
      {section === "notifications" && <div className="mt-6 max-w-2xl"><p className="text-sm text-[var(--hype-muted)]">Choose how you receive updates about your campaigns and account.</p><div className="mt-6 divide-y divide-[var(--hype-line)] border-y border-[var(--hype-line)]">{["Campaign updates", "Invitations and offers", "Payment updates"].map(item => <label key={item} className="flex items-center justify-between gap-4 py-4 text-sm"><span>{item}</span><input type="checkbox" disabled aria-label={`${item} notifications unavailable`} className="h-4 w-4 accent-[var(--hype-pink)]" /></label>)}</div><p className="mt-4 text-xs text-[var(--hype-muted)]">Notification preferences are not connected yet.</p></div>}
      {section === "security" && <div className="mt-6 max-w-2xl"><h2 className="mb-3 text-xl font-semibold">Password and security</h2><p className="text-sm text-[var(--hype-muted)]">Manage your password and protect your account.</p><div className="mt-6 flex items-center justify-between gap-4 border-y border-[var(--hype-line)] py-4 text-sm"><span>Two-factor authentication</span><span className="text-[var(--hype-muted)]">{creatorProfile.two_factor_confirmed_at ? "Enabled (sample)" : "Not enabled (sample)"}</span></div><button type="button" disabled className="mt-4 cursor-not-allowed rounded-lg border border-[var(--hype-line)] px-4 py-2 text-sm text-[var(--hype-muted)]">Change password</button><p className="mt-3 text-xs text-[var(--hype-muted)]">Password and security controls are not connected yet.</p></div>}
    </div>
  );
}
