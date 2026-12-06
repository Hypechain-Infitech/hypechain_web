import Link from "next/link";
import { Rocket, ShieldCheck, Zap } from "lucide-react";
import { campaignBudgets } from "@/features/brand/data/finances";
import type { collaborations } from "@/features/creator/data/collaborations";
import { asterCollaborationOverview } from "@/features/creator/data/collaborationOverview";

type Collaboration = (typeof collaborations)[number];
export default function CollaboratorOverview({
  collaboration,
}: {
  collaboration: Collaboration;
}) {
  const aster =
    collaboration.id === "aster-everyday-rituals"
      ? asterCollaborationOverview
      : null;
  const finance = campaignBudgets.find((item) => item.name === collaboration.title);
  return (
    <div className="mt-7">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[var(--hype-soft)] p-5">
        <div>
          <p className="font-semibold text-[var(--hype-pink2)]">
            Approved deliverables
          </p>
          <p className="mt-2 text-[13px] text-[var(--hype-muted)]">
            {aster
              ? aster.deliverables
                  .filter((item) => item.status === "Approved")
                  .map((item) => `${item.title} ? ${item.version} ? Approved`)
                  .join(", ") || "No approved deliverables yet."
              : "Approved deliverable details are not available in this preview."}
          </p>
        </div>
        <Link
          href="/brand/studio"
          className="w-full rounded-lg bg-[var(--hype-pink)] px-10 py-3 text-center text-[13px] font-semibold text-white hover:bg-[var(--hype-pink2)] sm:w-auto"
        >
          View in Studio
        </Link>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="contents">
        <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 lg:min-h-[288px]">
          <h2 className="text-xl font-semibold">The path to publication</h2>
          <p className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-medium text-[var(--hype-pink2)]">
            <span>✓ Offer accepted</span>
            <span>✓ Brief reviewed</span>
            <span>3&nbsp; Create</span>
            <span>4&nbsp; Approve</span>
            <span>5&nbsp; Publish</span>
          </p>
          <div className="mt-12 grid grid-cols-2 gap-6">
            <div>
              <p className="text-3xl font-semibold">
                {collaboration.approved} / {collaboration.total}
              </p>
              <p className="mt-2 text-[13px] text-[var(--hype-muted)]">
                Deliverables approved
              </p>
            </div>
            <div>
              <p className="text-3xl font-semibold">{aster ? "0.185 ETH" : collaboration.fee}</p>
              <p className="mt-2 text-[13px] text-[var(--hype-muted)]">
                Agreed fee · Pending verification
              </p>
            </div>
          </div>
        </section>
        <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 lg:col-span-2 lg:row-start-2">
          <h2 className="flex items-center gap-2 text-xl font-semibold"><ShieldCheck className="text-[var(--hype-green)]" size={22} aria-hidden="true" /> Escrow &amp; Contract</h2>
          <div className="mt-6 rounded-xl border border-[var(--hype-green)]/30 bg-[var(--hype-green-soft)] p-5">
            <h3 className="flex items-center gap-2 font-semibold"><ShieldCheck className="text-[var(--hype-green)]" size={19} aria-hidden="true" /> Smart contract status unavailable</h3>
            <p className="mt-3 text-sm leading-6 text-[var(--hype-muted)]">Escrow and contract details are not connected in this preview.</p>
          </div>
          <dl className="mt-5 space-y-3 text-sm">
            {[["Network", "Base L2"], ["Platform Fee", "2% (sample)"], ["Hired Creators", "1"]].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface2)] px-4 py-3"><dt className="text-[var(--hype-muted)]">{label}</dt><dd className="font-semibold">{value}</dd></div>
            ))}
          </dl>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-end">
            {finance && <Link href={`/brand/finances/campaign/${finance.id}`} className="flex w-full items-center justify-center rounded-lg border border-[var(--hype-line)] px-6 py-3 text-sm font-semibold text-[var(--hype-text)] hover:border-[var(--hype-pink)] sm:w-auto">View finances</Link>}
            {finance && <Link href={`/brand/finances/campaign/${finance.id}`} className="flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--hype-pink)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--hype-pink2)] sm:w-auto"><Zap size={17} aria-hidden="true" /> Fund Campaign</Link>}
            <button type="button" disabled className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-lg bg-[var(--hype-surface2)] px-6 py-3 text-sm font-semibold text-[var(--hype-muted)] opacity-60 sm:w-auto"><Rocket size={17} aria-hidden="true" /> Launch Campaign</button>
          </div>
          <p className="mt-4 text-xs text-[var(--hype-amber)] sm:text-right">Escrowed {finance?.fundedEth ?? 0} / 1.5 ETH · Funding and launch are not connected.</p>
        </section>
        </div>
        <aside className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 lg:col-start-2 lg:row-start-1 lg:min-h-[288px]">
          <h2 className="text-lg font-semibold">Campaign Details</h2>
          <dl className="mt-6 space-y-4 text-sm">
            {[
              ["Target Niche", "Not set"],
              ["Launch Date", "Not set"],
              ["Campaign End", "Rolling"],
              ["Min. Followers", "5,000"],
              ["Payment Type", "Commission"],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4">
                <dt className="text-[var(--hype-muted)]">{label}</dt>
                <dd className="text-right font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

    </div>
  );
}
