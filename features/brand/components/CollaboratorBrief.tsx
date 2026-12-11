import type { collaborations } from "@/features/creator/data/collaborations";
import { asterCollaborationBrief } from "@/features/creator/data/collaborationBrief";
import DownloadConfirmation from "@/states/confirmation/DownloadConfirmation";

export default function CollaboratorBrief({
  collaboration,
}: {
  collaboration: (typeof collaborations)[number];
}) {
  const campaign = collaboration.campaign;
  const sections = [
    { title: "The idea", body: campaign.description },
    { title: "Creative direction", body: campaign.creative_direction },
    { title: "Must include", body: campaign.creator_instructions?.join(" ") },
    { title: "Please avoid", body: campaign.content_restrictions?.join(" ") },
    {
      title: "Delivery requirements",
      body: campaign.deliverables
        ?.map(
          (item) =>
            `${item.title}: ${item.quantity} ${item.content_type.toLowerCase()} · ${item.platforms.join(", ")}. ${item.description}`,
        )
        .join(" "),
    },
  ].filter((section) => section.body);
  const resources = campaign.id === 1 ? asterCollaborationBrief.resources : [];
  const download = [
    campaign.name,
    "",
    ...sections.flatMap((section) => [section.title, section.body, ""]),
  ].join("\n");
  return (
    <div className="mt-7">
      <div className="mb-5 flex justify-end">
        <DownloadConfirmation
          title="Download brief?"
          description="Download the campaign brief as a text file."
          filename={`${collaboration.id}-brief.txt`}
          content={download}
          triggerLabel="Download brief"
          triggerClassName="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-10 py-3 text-center text-[13px] font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)] hover:text-[var(--hype-text)]"
        />
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
        <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 lg:min-h-[674px]">
          <h2 className="text-2xl font-semibold">
            {collaboration.brand} · {campaign.name}
          </h2>
          <p className="mt-5 text-[11px] font-semibold uppercase text-[var(--hype-pink2)]">
            {campaign.category ?? "Campaign brief"}
          </p>
          <div className="mt-10 space-y-11">
            {sections.map((section) => (
              <div key={section.title}>
                <h3 className="font-semibold">{section.title}</h3>
                <p className="mt-4 whitespace-pre-line text-sm leading-6 text-[var(--hype-muted)]">
                  {section.body}
                </p>
              </div>
            ))}
          </div>
        </section>
        <aside className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 lg:min-h-[528px]">
          <h2 className="text-lg font-semibold">Your campaign resources</h2>
          {resources.length ? (
            <ul className="mt-8 space-y-5">
              {resources.map((resource) => (
                <li
                  key={resource.name}
                  className="text-[13px] leading-5 text-[var(--hype-muted)]"
                >
                  <p>{resource.name}</p>
                  <p>{resource.detail}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-8 text-sm text-[var(--hype-muted)]">
              No sample resources are available.
            </p>
          )}
          <button
            type="button"
            disabled
            className="mt-16 w-full cursor-not-allowed rounded-lg border border-[var(--hype-line)] px-4 py-3 text-[13px] font-semibold text-[var(--hype-muted)] opacity-50"
          >
            Download assets
          </button>
        </aside>
      </div>
    </div>
  );
}
