import Link from "next/link";
import { campaignStatusEvent as event } from "../data/audit";

const card =
  "rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6";

export default function AuditDetailsPage() {
  return (
    <div className="mx-auto min-h-screen max-w-[1500px] p-5 text-[var(--hype-text)] md:p-8">
      <header className="flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <p className="mb-3 text-xs font-bold uppercase text-[var(--hype-pink2)]">
            Admin workspace / 09
          </p>
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
            {event.event}
          </h1>
          <p className="mt-3 text-sm text-[var(--hype-muted)]">
            Inspect the full administrative event and before-and-after values.
          </p>
        </div>
        <Link
          href="/admin/audit"
          className="rounded-lg border border-[var(--hype-line)] px-5 py-2.5 text-center text-sm font-semibold text-[var(--hype-muted)] hover:text-[var(--hype-text)]"
        >
          ← Back to audit log
        </Link>
      </header>
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <aside className={`${card} flex flex-col`}>
          <p className="text-xs font-medium uppercase text-[var(--hype-pink2)]">
            Audit event · {event.id}
          </p>
          <h2 className="mt-5 text-lg font-semibold">{event.event}</h2>
          <p className="mt-10 text-sm text-[var(--hype-muted)]">
            {event.dateTime}
          </p>
          <span className="mt-5 w-fit rounded-md bg-[var(--hype-green)]/10 px-3 py-1.5 text-xs text-[var(--hype-green)]">
            {event.result}
          </span>
          <dl className="mt-8 space-y-5 text-sm">
            {[
              ["Administrator", event.administrator],
              ["Role", event.role],
              ["Target", event.targetDetails],
              ["Event type", event.eventType],
              ["Source", event.source],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs text-[var(--hype-muted)]">{label}</dt>
                <dd className="mt-1 break-words">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-auto space-y-3 pt-12">
            <button
              type="button"
              disabled
              title="Event export is not available in this sample"
              className="w-full rounded-lg bg-[var(--hype-pink)] px-4 py-2 text-sm font-semibold text-white opacity-60"
            >
              Export event
            </button>
            <Link
              href="/admin/campaigns/everyday-rituals"
              className="block w-full rounded-lg border border-[var(--hype-line)] px-4 py-2 text-center text-sm text-[var(--hype-muted)] hover:text-[var(--hype-text)]"
            >
              View campaign
            </Link>
            <p className="pt-2 text-xs leading-5 text-[var(--hype-muted)]">
              Read-only · Append-only event history.
              <br />
              Retained for 365 days.
            </p>
          </div>
        </aside>
        <div className="space-y-6 lg:col-span-2">
          <section className="sm:rounded-lg sm:border sm:border-[var(--hype-line)] sm:bg-[var(--hype-surface)] sm:p-6">
            <h2 className="text-lg font-semibold">Change comparison</h2>
            <p className="mt-3 text-xs text-[var(--hype-muted)]">
              One field updated · Campaign {event.campaignReference}
            </p>
            <article className="mt-5 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4 sm:hidden">
              <h3 className="font-medium">{event.field}</h3>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm"><div><dt className="text-[var(--hype-muted)]">Previous value</dt><dd className="mt-1 break-words">{event.previousValue}</dd></div><div><dt className="text-[var(--hype-muted)]">New value</dt><dd className="mt-1 break-words text-[var(--hype-pink2)]">{event.newValue}</dd></div></dl>
            </article>
            <div className="mt-5 hidden overflow-x-auto sm:block">
              <table className="w-full min-w-[480px] text-left text-sm">
                <thead className="text-xs uppercase text-[var(--hype-muted)]">
                  <tr>
                    {["Field", "Previous value", "New value"].map((heading) => (
                      <th
                        key={heading}
                        scope="col"
                        className="border-b border-[var(--hype-line)] pb-3 font-medium"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="py-4">{event.field}</td>
                    <td className="py-4">{event.previousValue}</td>
                    <td className="py-4 text-[var(--hype-pink2)]">
                      {event.newValue}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-5 border-t border-[var(--hype-line)] pt-5">
              <h3 className="font-semibold">Reason provided</h3>
              <p className="mt-4 max-w-xl text-sm leading-5 text-[var(--hype-muted)]">
                {event.reason}
              </p>
            </div>
          </section>
          <section className={card}>
            <h2 className="text-lg font-semibold">Request context</h2>
            <p className="mt-3 text-xs text-[var(--hype-muted)]">
              Event recorded automatically after the action completed.
            </p>
            <dl className="mt-4">
              {event.context.map((item) => (
                <div
                  key={item.label}
                  className="grid gap-2 border-b border-[var(--hype-line)] py-4 text-sm last:border-0 sm:grid-cols-[180px_1fr]"
                >
                  <dt className="text-xs text-[var(--hype-muted)]">
                    {item.label}
                  </dt>
                  <dd className="break-words">{item.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
    </div>
  );
}
