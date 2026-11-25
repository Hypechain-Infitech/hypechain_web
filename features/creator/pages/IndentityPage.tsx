import { ShieldCheck } from "lucide-react";
import ProfileNavigation from "@/features/creator/pages/ProfileNavigation";

export default function IdentityPage() {
  return (
    <div className="mx-auto w-full max-w-[1200px] p-5 text-[var(--hype-text)] md:p-8">
      <div className="mb-10">
        <p className="mb-3 text-xs font-bold uppercase tracking-wide text-[var(--hype-pink2)]">
          Profile
        </p>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Verify your identity.
        </h1>
        <p className="mt-2 text-sm text-[var(--hype-muted)]">
          Creator workspace · Identity verification
        </p>
      </div>
      <ProfileNavigation current="identity" />
      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 lg:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold">Identity verification</h2>
              <p className="mt-3 text-sm leading-6 text-[var(--hype-muted)]">
                Confirm your identity to build trust with brands.
              </p>
            </div>
            <span className="rounded-md bg-[var(--hype-surface2)] px-3 py-1 text-xs text-[var(--hype-muted)]">
              Status unavailable
            </span>
          </div>
          <div className="mt-8 border-t border-[var(--hype-line)] pt-6">
            <p className="text-sm text-[var(--hype-muted)]">
              Identity verification is not connected yet.
            </p>
            <button
              type="button"
              disabled
              className="mt-5 cursor-not-allowed rounded-lg border border-[var(--hype-line)] px-5 py-2.5 text-sm text-[var(--hype-muted)]"
            >
              Start verification
            </button>
          </div>
        </section>
        <aside className="rounded-lg bg-[var(--hype-soft)] p-6">
          <ShieldCheck className="text-[var(--hype-pink2)]" size={24} />
          <h2 className="mt-5 text-xl font-semibold">Your identity matters.</h2>
          <p className="mt-4 text-sm leading-6 text-[var(--hype-muted)]">
            Verification helps establish your identity for your creator account.
          </p>
        </aside>
      </div>
    </div>
  );
}
