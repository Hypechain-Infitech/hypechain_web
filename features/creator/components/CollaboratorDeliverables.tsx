import Link from "next/link";
import { asterCollaborationOverview } from "@/features/creator/data/collaborationOverview";
import type { collaborations } from "@/features/creator/data/collaborations";

export default function CollaboratorDeliverables({
  collaboration,
}: {
  collaboration: (typeof collaborations)[number];
}) {
  const items =
    collaboration.id === "aster-everyday-rituals"
      ? asterCollaborationOverview.deliverables
      : [];
  return (
    <div className="mt-8">
      <span className="inline-block rounded-md bg-[var(--hype-green-soft)] px-3 py-1.5 text-xs text-[var(--hype-green)]">
        {collaboration.approved} of {collaboration.total} approved
      </span>
      {items.length ? (
        <>
        <div className="mt-7 space-y-4 sm:hidden">
          {items.map((item) => (
            <article key={item.title} className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4">
              <h2 className="font-medium">{item.title}{item.title === "Story frame set" && " (2 frames)"}</h2>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div><dt className="text-[var(--hype-muted)]">Due</dt><dd className="mt-1">{item.due}, 23:59 UTC</dd></div>
                <div><dt className="text-[var(--hype-muted)]">Latest version</dt><dd className="mt-1">{item.version} · {item.status}</dd></div>
                <div className="col-span-2"><dt className="text-[var(--hype-muted)]">Next step</dt><dd className="mt-1">{item.nextStep}</dd></div>
              </dl>
            </article>
          ))}
        </div>
        <div className="mt-7 hidden overflow-x-auto rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] sm:block">
          <table className="w-full min-w-[700px] text-left text-[13px]">
            <thead className="text-[10px] uppercase text-[var(--hype-muted)]">
              <tr>
                {["Deliverable", "Due", "Latest version", "Next step"].map(
                  (label) => (
                    <th
                      key={label}
                      scope="col"
                      className="px-5 py-4 font-medium"
                    >
                      {label}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.title}>
                  <th scope="row" className="px-5 py-7 font-medium">
                    {item.title}
                    {item.title === "Story frame set" && " (2 frames)"}
                  </th>
                  <td className="px-5 py-7 text-[var(--hype-muted)]">
                    {item.due}, 23:59 UTC
                  </td>
                  <td className="px-5 py-7 text-[var(--hype-muted)]">
                    {item.version} · {item.status}
                  </td>
                  <td className="px-5 py-7 text-[var(--hype-muted)]">
                    {item.nextStep}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </>
      ) : (
        <p className="mt-7 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 text-sm text-[var(--hype-muted)]">
          Deliverable details are not available in this preview.
        </p>
      )}
      <section className="mt-12 rounded-xl bg-[var(--hype-soft)] p-6">
        <h2 className="text-2xl font-semibold">
          Approval is a checkpoint, not a suggestion.
        </h2>
        <div className="mt-9 grid gap-7 md:grid-cols-3">
          {[
            [
              "01",
              "Submit in Studio",
              "Include the file, caption, and disclosure.",
            ],
            [
              "02",
              "Get version approval",
              "Changes create a new version for review.",
            ],
            [
              "03",
              "Publish & verify",
              "Publish the approved version. Add the live URL.",
            ],
          ].map(([number, title, body]) => (
            <div key={number}>
              <h3 className="font-semibold text-[var(--hype-pink2)]">
                {number} &nbsp;{title}
              </h3>
              <p className="mt-4 text-[13px] leading-5">{body}</p>
            </div>
          ))}
        </div>
        <Link
          href="/creator/studio"
          className="mt-12 inline-block rounded-lg bg-[var(--hype-pink)] px-12 py-3 text-center text-[13px] font-semibold text-white hover:bg-[var(--hype-pink2)]"
        >
          Open Studio
        </Link>
      </section>
    </div>
  );
}
