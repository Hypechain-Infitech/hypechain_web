import Link from "next/link";

export default function SettingsHeader({ current }: { current: "preferences" | "security" }) {
  return (
    <>
      <div className="mb-10"><p className="mb-3 text-xs font-bold uppercase tracking-wide text-[var(--hype-pink2)]">Settings</p><h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Make the workspace yours.</h1><p className="mt-2 text-sm text-[var(--hype-muted)]">Creator workspace · Sample account</p></div>
      <nav aria-label="Settings sections" className="mb-8 flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium"><Link href="/creator/settings" aria-current={current === "preferences" ? "page" : undefined} className="text-[var(--hype-pink2)] hover:underline">Preferences</Link><Link href="/creator/settings/security" aria-current={current === "security" ? "page" : undefined} className="text-[var(--hype-pink2)] hover:underline">Security</Link><span className="text-[var(--hype-muted)]" aria-disabled="true">Privacy</span></nav>
    </>
  );
}
