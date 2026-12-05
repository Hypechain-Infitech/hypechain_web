import Link from "next/link";
import { mayaCollaboration as collaboration } from "../data/collaboration";

const card =
  "rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6";

export default function CollaborationDetailsPage() {
  const approved = collaboration.deliverables.filter(
    (item) => item.status === "Approved",
  ).length;
  return (
    <div className="mx-auto min-h-screen max-w-[1500px] p-5 text-[var(--hype-text)] md:p-8">
      <header className="flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <p className="mb-3 text-xs font-bold uppercase text-[var(--hype-pink2)]">
            Admin workspace / 04
          </p>
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
            {collaboration.creator} · {collaboration.campaign}
          </h1>
          <p className="mt-3 text-sm text-[var(--hype-muted)]">
            Oversee deliverables, agreement terms and collaboration activity.
          </p>
        </div>
        <Link
          href="/admin/collaborations"
          className="rounded-lg border border-[var(--hype-line)] px-5 py-2.5 text-center text-sm font-semibold text-[var(--hype-muted)] hover:text-[var(--hype-text)]"
        >
          ← Back to collaborations
        </Link>
      </header>
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <aside className={`${card} flex flex-col`}>
          <p className="text-xs font-medium uppercase text-[var(--hype-pink2)]">
            Collaboration · {collaboration.reference}
          </p>
          <h2 className="mt-5 text-lg font-semibold">
            {collaboration.creator} × {collaboration.brand}
          </h2>
          <p className="mt-3 text-sm text-[var(--hype-muted)]">
            {collaboration.campaign} · {collaboration.campaignReference}
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-xs text-[var(--hype-green)]">
            <span className="rounded-md bg-[var(--hype-green)]/10 px-3 py-1.5">
              {collaboration.status}
            </span>
            <span className="rounded-md bg-[var(--hype-green)]/10 px-3 py-1.5">
              {collaboration.funding}
            </span>
          </div>
          <dl className="mt-8 space-y-5 text-sm">
            {[
              ["Creator", `${collaboration.creator} · ${collaboration.handle}`],
              ["Brand contact", collaboration.brandContact],
              ["Agreed fee", collaboration.fee],
              ["Next deadline", collaboration.deadline],
              ["Assigned admin", collaboration.assignedAdmin],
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
              title="Creator account is not connected to this sample"
              className="w-full rounded-lg border border-[var(--hype-line)] px-4 py-2 text-sm text-[var(--hype-muted)]"
            >
              View creator account
            </button>
            <button
              type="button"
              disabled
              title="Review actions are not available yet"
              className="w-full rounded-lg border border-[var(--hype-line)] px-4 py-2 text-sm text-[var(--hype-muted)]"
            >
              Flag for review
            </button>
            <p className="pt-2 text-xs leading-5 text-[var(--hype-muted)]">
              Agreement accepted {collaboration.accepted}.<br />
              Administrative actions are logged.
            </p>
          </div>
        </aside>
        <div className="space-y-6 lg:col-span-2">
          <section className="sm:rounded-lg sm:border sm:border-[var(--hype-line)] sm:bg-[var(--hype-surface)] sm:p-6">
            <h2 className="text-lg font-semibold">
              Deliverables &amp; agreement
            </h2>
            <p className="mt-3 text-xs text-[var(--hype-muted)]">
              {collaboration.deliverables.length} deliverables · {approved}{" "}
              approved · Usage rights: {collaboration.usageRights}
            </p>
            <div className="mt-5 space-y-4 sm:hidden">
              {collaboration.deliverables.map((item) => (
                <article
                  key={item.name}
                  className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-medium">{item.name}</h3>
                    <span className="text-right text-xs text-[var(--hype-pink2)]">
                      {item.status}
                    </span>
                  </div>
                  <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <dt className="text-[var(--hype-muted)]">Due date</dt>
                      <dd className="mt-1">{item.due}</dd>
                    </div>
                    <div>
                      <dt className="text-[var(--hype-muted)]">Version</dt>
                      <dd className="mt-1">{item.version}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
            <div className="mt-5 hidden overflow-x-auto sm:block">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="text-xs uppercase text-[var(--hype-muted)]">
                  <tr>
                    {["Deliverable", "Due date", "Version", "Status"].map(
                      (heading) => (
                        <th
                          key={heading}
                          scope="col"
                          className="border-b border-[var(--hype-line)] pb-3 font-medium"
                        >
                          {heading}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  {collaboration.deliverables.map((item) => (
                    <tr
                      key={item.name}
                      className="border-b border-[var(--hype-line)] last:border-0"
                    >
                      <td className="py-4">{item.name}</td>
                      <td className="py-4">{item.due}</td>
                      <td className="py-4">{item.version}</td>
                      <td className="py-4 text-[var(--hype-pink2)]">
                        {item.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-7 text-xs text-[var(--hype-muted)]">
              Payment: released after all deliverables are approved and
              verified.
            </p>
          </section>
          <section className={card}>
            <h2 className="text-lg font-semibold">Collaboration activity</h2>
            <ul className="mt-8 space-y-7">
              {collaboration.activity.map((item) => (
                <li
                  key={item.title}
                  className="grid gap-2 text-sm sm:grid-cols-[130px_1fr]"
                >
                  <time className="text-xs text-[var(--hype-muted)]">
                    {item.time}
                  </time>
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
