import Link from "next/link";
import type { collaborations } from "@/features/creator/data/collaborations";
import { asterCollaborationOverview } from "@/features/creator/data/collaborationOverview";

type Collaboration = (typeof collaborations)[number];
export default function CollaboratorOverview({
  collaboration,
  onConversation,
}: {
  collaboration: Collaboration;
  onConversation: () => void;
}) {
  const aster =
    collaboration.id === "aster-everyday-rituals"
      ? asterCollaborationOverview
      : null;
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
              <p className="text-3xl font-semibold">{collaboration.fee}</p>
              <p className="mt-2 text-[13px] text-[var(--hype-muted)]">
                Agreed fee · Pending verification
              </p>
            </div>
          </div>
        </section>
        <aside className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 lg:min-h-[288px]">
          <h2 className="text-lg font-semibold">Your campaign team</h2>
          <p className="mt-8 text-sm font-medium">
            {aster?.team ?? "Team details unavailable"}
          </p>
          <p className="mt-4 text-xs text-[var(--hype-muted)]">
            {aster?.teamDetail ??
              "No contact details are available in this preview."}
          </p>
          <button
            type="button"
            onClick={onConversation}
            className="mt-10 w-full rounded-lg border border-[var(--hype-line)] px-4 py-3 text-[13px] font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)]"
          >
            Open conversation
          </button>
        </aside>
      </div>
      <section className="mt-10">
        <h2 className="text-lg font-semibold">Deliverables</h2>
        {aster ? (
          <>
          <div className="mt-4 space-y-4 sm:hidden">
            {aster.deliverables.map((item) => <article key={item.title} className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4"><div className="flex items-start justify-between gap-3"><h3 className="font-medium">{item.title}</h3><span className="text-right text-xs text-[var(--hype-muted)]">{item.status}</span></div><dl className="mt-4 grid grid-cols-2 gap-3 text-sm"><div><dt className="text-[var(--hype-muted)]">Due</dt><dd className="mt-1">{item.due}</dd></div><div><dt className="text-[var(--hype-muted)]">Version</dt><dd className="mt-1">{item.version}</dd></div></dl></article>)}
          </div>
          <div className="mt-4 hidden overflow-x-auto rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] sm:block">
            <table className="w-full min-w-[650px] text-left text-[13px]">
              <thead className="text-[10px] uppercase text-[var(--hype-muted)]">
                <tr>
                  {["Deliverable", "Due", "Version", "Status"].map(
                    (heading) => (
                      <th
                        key={heading}
                        scope="col"
                        className="px-5 py-4 font-medium"
                      >
                        {heading}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {aster.deliverables.map((item) => (
                  <tr key={item.title}>
                    <th scope="row" className="px-5 py-6 font-medium">
                      {item.title}
                    </th>
                    <td className="px-5 py-6 text-[var(--hype-muted)]">
                      {item.due}
                    </td>
                    <td className="px-5 py-6 text-[var(--hype-muted)]">
                      {item.version}
                    </td>
                    <td className="px-5 py-6 text-[var(--hype-muted)]">
                      {item.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          </>
        ) : (
          <p className="mt-4 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 text-sm text-[var(--hype-muted)]">
            Deliverable details are not available in this preview.
          </p>
        )}
      </section>
    </div>
  );
}
