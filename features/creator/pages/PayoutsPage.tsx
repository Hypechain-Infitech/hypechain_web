

import ProfileNavigation from "@/features/creator/pages/ProfileNavigation";
import { creatorProfile } from "@/features/creator/data/profile";

const providers = [
  { name: "Stripe", key: "stripe", description: "Connect a Stripe account to receive payouts." },
  { name: "Paystack", key: "paystack", description: "Connect a Paystack account to receive payouts." },
] as const;

function ProviderIcon({ provider }: { provider: (typeof providers)[number]["key"] }) {
  if (provider === "stripe") {
    return <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 shrink-0 text-[#635BFF]" fill="currentColor"><path d="M10.1 8.4c0-.8.7-1.1 1.8-1.1 1.6 0 3.6.5 5.2 1.3V3.7A13.8 13.8 0 0 0 11.9 2C7.7 2 5 4.2 5 7.9c0 5.8 8 4.9 8 7.4 0 .9-.8 1.2-2 1.2-1.8 0-4.1-.7-5.9-1.7v5a15 15 0 0 0 5.9 1.2c4.3 0 7.2-2.1 7.2-5.8 0-6.2-8.1-5.1-8.1-7.8Z" /></svg>;
  }
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 shrink-0 text-[#00C3F7]" fill="currentColor"><rect x="2" y="3" width="20" height="3" rx="1" /><rect x="2" y="8" width="20" height="3" rx="1" /><rect x="2" y="13" width="13" height="3" rx="1" /><rect x="2" y="18" width="13" height="3" rx="1" /></svg>;
}

export default function PayoutPreferencesPage() {
  return (
    <div className="mx-auto w-full max-w-[1200px] p-5 text-[var(--hype-text)] md:p-8">
      <div className="mb-10"><p className="mb-3 text-xs font-bold uppercase tracking-wide text-[var(--hype-pink2)]">Profile</p><h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Payout preferences.</h1><p className="mt-2 text-sm text-[var(--hype-muted)]">Creator workspace · Sample account</p></div>
      <ProfileNavigation current="payout" />
      <div className="space-y-6">{providers.map(provider => <section key={provider.key} className="flex flex-wrap items-start justify-between gap-5 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6"><div><h2 className="flex items-center gap-3 text-xl font-semibold"><ProviderIcon provider={provider.key} />{provider.name}</h2><p className="mt-3 text-sm text-[var(--hype-muted)]">{creatorProfile.preferred_payment_provider === provider.key ? "Preferred provider (sample)" : "Connection status unavailable"}</p><p className="mt-6 text-xs text-[var(--hype-muted)]">{provider.description}</p></div><div className="flex min-h-24 flex-col items-end justify-between gap-5"><span className="rounded-md bg-[var(--hype-surface2)] px-3 py-1 text-xs text-[var(--hype-muted)]">Unavailable</span><button type="button" disabled aria-label={`Connect ${provider.name} (unavailable)`} className="cursor-not-allowed rounded-lg border border-[var(--hype-line)] px-5 py-2.5 text-sm text-[var(--hype-muted)]">Connect {provider.name}</button></div></section>)}</div>
      <p className="mt-5 text-xs text-[var(--hype-muted)]">Payout account connections are not available yet.</p>
    </div>
  );
}
