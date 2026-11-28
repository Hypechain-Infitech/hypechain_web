import { everydayRituals as campaign } from "../data/campaign";
import Link from "next/link";

const card =
  "rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6";
export default function CampaignDetailsPage() {
  return (
    <div className="mx-auto min-h-screen max-w-[1500px] p-5 text-[var(--hype-text)] md:p-8">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
        <p className="mb-3 text-xs font-bold uppercase text-[var(--hype-pink2)]">
          Admin workspace / 12
        </p>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          {campaign.name}
        </h1>
        <p className="mt-3 text-sm text-[var(--hype-muted)]">
          Review campaign details, creator progress and funding.
        </p>
        </div>
        <Link href="/admin/campaigns" className="rounded-lg border border-[var(--hype-line)] px-5 py-2.5 text-sm font-semibold text-[var(--hype-muted)] hover:text-[var(--hype-text)]">← Back to campaigns</Link>
      </header>
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <aside className={`${card} flex flex-col`}>
          <p className="text-xs font-medium uppercase text-[var(--hype-pink2)]">
            Campaign · CMP-2184
          </p>
          <h2 className="mt-5 text-lg font-semibold">{campaign.name}</h2>
          <p className="mt-3 text-sm text-[var(--hype-muted)]">{campaign.brand}</p>
          <div className="mt-6 flex flex-wrap gap-3 text-xs text-[var(--hype-green)]">
            <span className="rounded-md bg-[var(--hype-green)]/10 px-3 py-1.5">
              {campaign.status}
            </span>
            <span className="rounded-md bg-[var(--hype-green)]/10 px-3 py-1.5">
              {campaign.policy}
            </span>
          </div>
          <dl className="mt-8 space-y-5 text-sm">
            {[
              ["Campaign dates", "12 Nov – 12 Dec 2026"],
              ["Brand owner", "Olivia Bennett · Aster Studio"],
              ["Channels", "Instagram · TikTok"],
              ["Assigned admin", campaign.assignedAdmin],
              ["Last updated", "15 Nov 2026 · 10:22 UTC"],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs text-[var(--hype-muted)]">{label}</dt>
                <dd className="mt-1">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-auto space-y-3 pt-12">
            <button
              type="button"
              disabled
              title="Brand account is not available in this sample"
              className="w-full rounded-lg border border-[var(--hype-line)] px-4 py-2 text-sm text-[var(--hype-muted)]"
            >
              View brand account
            </button>
            <button
              type="button"
              disabled
              title="Campaign actions are not available in this sample"
              className="w-full rounded-lg border border-[var(--hype-line)] px-4 py-2 text-sm text-[var(--hype-muted)]"
            >
              Pause campaign
            </button>
            <p className="pt-2 text-xs text-[var(--hype-muted)]">
              Status changes require a reason and are logged.
            </p>
          </div>
        </aside>
        <div className="space-y-6 lg:col-span-2">
          <section className={card}>
            <h2 className="text-lg font-semibold">Campaign overview</h2>
            <p className="mt-3 text-xs text-[var(--hype-muted)]">
              {campaign.overview}
            </p>
            <div className="mt-9 grid grid-cols-3 gap-4">
              {[
                ["Total budget", campaign.budget],
                ["Creators", campaign.creators],
                ["Deliverables", campaign.deliverables],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-xs text-[var(--hype-muted)]">{label}</p>
                  <p className="mt-2 text-2xl font-semibold sm:text-3xl">
                    {value}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-4 border-t border-[var(--hype-line)] pt-5">
              <h3 className="font-semibold">Brief &amp; compliance</h3>
              <p className="mt-4 text-sm leading-5 text-[var(--hype-muted)]">
                {campaign.brief.map((line) => <span key={line} className="block">{line}</span>)}
              </p>
            </div>
          </section>
          <section className={card}>
            <h2 className="text-lg font-semibold">Creator collaborations</h2>
            <p className="mt-3 text-xs text-[var(--hype-muted)]">
              12 creators · 8 on track · 4 awaiting content review
            </p>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="text-xs uppercase text-[var(--hype-muted)]">
                  <tr>
                    {["Creator", "Next deliverable", "Due", "Status"].map(
                      (item) => (
                        <th
                          key={item}
                          scope="col"
                          className="border-b border-[var(--hype-line)] pb-3 font-medium"
                        >
                          {item}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  {campaign.collaborations.map((item) => (
                    <tr
                      key={item.creator}
                      className="border-b border-[var(--hype-line)] last:border-0"
                    >
                      <td className="py-4">{item.creator}</td>
                      <td className="py-4">{item.deliverable}</td>
                      <td className="py-4">{item.due}</td>
                      <td className="py-4 text-[var(--hype-pink2)]">
                        {item.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button
              type="button"
              disabled
              title="Collaboration details are not available yet"
              className="mt-5 inline-block rounded-lg border border-[var(--hype-line)] px-6 py-2 text-sm text-[var(--hype-muted)]"
            >
              View all collaborations
            </button>
          </section>
        </div>
      </div>
      <footer className="mt-8 flex flex-wrap justify-between gap-2 text-xs text-[var(--hype-muted)]">
        <span>Hypechain administration · Wireframe / example data</span>
        <span>All times UTC</span>
      </footer>
    </div>
  );
}
