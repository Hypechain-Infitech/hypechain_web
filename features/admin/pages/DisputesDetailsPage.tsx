import Link from "next/link";
import { paymentDispute as dispute } from "../data/disputes";

const card =
  "rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6";

export default function DisputesDetailsPage() {
  return (
    <div className="mx-auto min-h-screen max-w-[1500px] p-5 text-[var(--hype-text)] md:p-8">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="mb-3 text-xs font-bold uppercase text-[var(--hype-pink2)]">
            Admin workspace / 07
          </p>
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
            {dispute.reference} · {dispute.subject}
          </h1>
          <p className="mt-3 text-sm text-[var(--hype-muted)]">
            Review evidence, manage the case and record a resolution.
          </p>
        </div>
        <Link
          href="/admin/disputes"
          className="rounded-lg text-center border border-[var(--hype-line)] px-5 py-2.5 text-sm font-semibold text-[var(--hype-muted)] hover:text-[var(--hype-text)]"
        >
          ← Back to disputes
        </Link>
      </header>
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <aside className={`${card} flex flex-col`}>
          <p className="text-xs font-medium uppercase text-[var(--hype-pink2)]">
            Dispute · {dispute.reference}
          </p>
          <h2 className="mt-5 text-lg font-semibold">{dispute.subject}</h2>
          <p className="mt-3 text-sm text-[var(--hype-muted)]">
            {dispute.fullParties}
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-xs">
            <span className="rounded-md bg-red-500/10 px-3 py-1.5 text-red-400">
              {dispute.status}
            </span>
            <span className="rounded-md bg-[var(--hype-amber)]/10 px-3 py-1.5 text-[var(--hype-amber)]">
              {dispute.priority} priority
            </span>
          </div>
          <dl className="mt-8 space-y-5 text-sm">
            {[
              ["Related campaign", dispute.campaign],
              ["Amount disputed", dispute.amount],
              ["Assigned owner", dispute.assignee],
              ["Opened", dispute.opened],
              ["Response due", dispute.responseDue],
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
              title="Resolution actions are not available in this sample"
              className="w-full rounded-lg bg-[var(--hype-pink)] px-4 py-2 text-sm font-semibold text-white opacity-60"
            >
              Record resolution
            </button>
            <button
              type="button"
              disabled
              title="Evidence requests are not available in this sample"
              className="w-full rounded-lg border border-[var(--hype-line)] px-4 py-2 text-sm text-[var(--hype-muted)]"
            >
              Request evidence
            </button>
            <p className="pt-2 text-xs leading-5 text-[var(--hype-muted)]">
              Funds remain held until a resolution is confirmed.
              <br />
              Both parties will be notified.
            </p>
          </div>
        </aside>
        <div className="space-y-6 lg:col-span-2">
          <section className={card}>
            <h2 className="text-lg font-semibold">
              Case review &amp; evidence
            </h2>
            <p className="mt-3 text-xs text-[var(--hype-muted)]">
              {dispute.summary}
            </p>
            <h3 className="mt-7 font-semibold">Claim summary</h3>
            <p className="mt-4 max-w-xl text-sm leading-5 text-[var(--hype-muted)]">
              {dispute.claim}
            </p>
            <div className="mt-5 border-t border-[var(--hype-line)] pt-5">
              <h3 className="text-xs uppercase text-[var(--hype-muted)]">
                Evidence
              </h3>
              <ul className="mt-5 space-y-4">
                {dispute.evidence.map((item) => (
                  <li
                    key={item.name}
                    className="grid gap-1 text-sm sm:grid-cols-2"
                  >
                    <span>{item.name}</span>
                    <span className="text-xs text-[var(--hype-muted)]">
                      {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
          <section className={card}>
            <h2 className="text-lg font-semibold">Case timeline</h2>
            <ul className="mt-8 space-y-7">
              {dispute.timeline.map((item) => (
                <li
                  key={item.title}
                  className="grid gap-2 text-sm sm:grid-cols-[130px_1fr]"
                >
                  <span className="text-xs text-[var(--hype-muted)]">
                    {item.time}
                  </span>
                  <div>
                    <p>{item.title}</p>
                    <p className="mt-1 text-xs text-[var(--hype-muted)]">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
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
