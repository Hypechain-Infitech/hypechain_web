import Link from "next/link";
import type { CampaignPreview } from "../data/campaings";
import CampaignActions from "../components/CampaignActions";

function formatDate(value: string | null) {
  return value
    ? new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      }).format(
        new Date(
          value.length === 10
            ? `${value}T00:00:00Z`
            : `${value.replace(/Z$/, "")}Z`,
        ),
      )
    : "Not provided";
}

export default function BrandCampaignDetails({
  campaign,
}: {
  campaign: CampaignPreview;
}) {
  const active = campaign.status === "ACTIVE";
  const budget =
    campaign.currency === "ETH"
      ? `${campaign.budget_eth} ETH`
      : new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: campaign.currency,
          maximumFractionDigits: 0,
        }).format(campaign.budget_eth);

  return (
    <div className="mx-auto min-h-screen w-full max-w-[1500px] p-5 text-[var(--hype-text)] md:p-8">
      <header className="flex flex-wrap items-start justify-between gap-5">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-wide text-[var(--hype-pink2)]">
            <Link href="/brand/campaigns" className="hover:underline">
              Campaigns
            </Link>{" "}
            / Campaign details
          </p>
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
            {campaign.name}
          </h1>
          <p className="mt-2 text-sm text-[var(--hype-muted)]">
            Brand workspace · Sample campaign · All dates in UTC
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/brand/campaigns"
            className="rounded-lg border border-[var(--hype-line)] px-5 py-2.5 text-sm font-semibold text-[var(--hype-muted)] hover:text-[var(--hype-text)]"
          >
            ← Back to campaigns
          </Link>
          <Link
            href={`/brand/campaigns/${campaign.id}/edit`}
            className="rounded-lg bg-[var(--hype-pink)] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
          >
            Edit campaign
          </Link>
        </div>
      </header>
      <div className="mt-8 grid items-start gap-6 lg:grid-cols-3">
        <div className="min-w-0 lg:col-span-2">
          <section className="flex min-h-[205px] flex-col justify-center rounded-xl bg-[var(--hype-soft)] p-7">
            <p className="text-xs font-bold uppercase text-[var(--hype-pink2)]">
              Campaign / {campaign.category ?? "Uncategorized"}
            </p>
            <h2 className="mt-7 text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              {campaign.headline ?? campaign.name}
            </h2>
          </section>
          <section className="mt-10">
            <h2 className="text-xl font-semibold">About this campaign</h2>
            <p className="mt-4 whitespace-pre-line text-sm leading-6 text-[var(--hype-muted)]">
              {campaign.description ??
                "A campaign description is not available in the sample data."}
            </p>
          </section>
          {campaign.objectives?.length ? (
            <section className="mt-10">
              <h2 className="text-lg font-semibold">Campaign objectives</h2>
              <ul className="mt-4 space-y-2 text-sm text-[var(--hype-muted)]">
                {campaign.objectives.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-[var(--hype-pink2)]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          <section className="mt-10">
            <h2 className="text-lg font-semibold">Creator deliverables</h2>
            {campaign.deliverables?.length ? (
              <div className="mt-4 space-y-3">
                {campaign.deliverables.map((item, index) => (
                  <article
                    key={index}
                    className="rounded-lg border border-[var(--hype-line)] p-4"
                  >
                    <div className="flex justify-between gap-3">
                      <h3 className="font-semibold">{item.title}</h3>
                      <span className="rounded-full bg-[var(--hype-soft)] px-3 py-1 text-xs text-[var(--hype-pink2)]">
                        {item.is_required ? "Required" : "Optional"}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-[var(--hype-muted)]">
                      {item.description}
                    </p>
                    <p className="mt-2 text-sm text-[var(--hype-muted)]">
                      Quantity: {item.quantity} · Platform:{" "}
                      {item.platforms.join(" / ")}
                    </p>
                  </article>
                ))}
                {campaign.requirements?.hashtags.length ? (
                  <article className="rounded-lg border border-[var(--hype-line)] p-4">
                    <div className="flex justify-between gap-3">
                      <h3 className="font-semibold">Campaign hashtags</h3>
                      <span className="rounded-full bg-[var(--hype-soft)] px-3 py-1 text-xs text-[var(--hype-pink2)]">
                        Required
                      </span>
                    </div>
                    <p className="mt-3 flex flex-wrap gap-2">
                      {campaign.requirements.hashtags.map((tag) => (
                        <code
                          key={tag}
                          className="rounded bg-[var(--hype-surface2)] px-2 py-1 text-sm"
                        >
                          {tag}
                        </code>
                      ))}
                    </p>
                  </article>
                ) : null}
              </div>
            ) : (
              <p className="mt-4 text-sm leading-6 text-[var(--hype-muted)]">
                Deliverable details are not available for this campaign.
              </p>
            )}
          </section>
          {campaign.creator_instructions?.length ? (
            <section className="mt-10">
              <h2 className="text-lg font-semibold">Creator instructions</h2>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-6 text-[var(--hype-muted)]">
                {campaign.creator_instructions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </section>
          ) : null}
          {campaign.creative_direction && (
            <section className="mt-10">
              <h2 className="text-lg font-semibold">Creative direction</h2>
              <p className="mt-4 text-sm leading-6 text-[var(--hype-muted)]">
                {campaign.creative_direction}
              </p>
            </section>
          )}
          {campaign.key_message && (
            <section className="mt-10">
              <h2 className="text-lg font-semibold">Key message</h2>
              <p className="mt-4 text-sm leading-6 text-[var(--hype-muted)]">
                {campaign.key_message}
              </p>
            </section>
          )}
          {campaign.content_restrictions?.length ? (
            <section className="mt-10">
              <h2 className="text-lg font-semibold">Content restrictions</h2>
              <ul className="mt-4 space-y-2 text-sm text-[var(--hype-muted)]">
                {campaign.content_restrictions.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-[var(--hype-pink2)]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          <section className="mt-14">
            <h2 className="text-lg font-semibold">Campaign terms</h2>
            <p className="mt-4 text-sm leading-6 text-[var(--hype-muted)]">
              Rights and compensation terms are not available in the sample
              data.
            </p>
          </section>
        </div>
        <aside className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
          <span
            className={`inline-flex rounded-md px-3 py-1.5 text-xs font-medium ${active ? "bg-[var(--hype-green)]/10 text-[var(--hype-green)]" : "bg-[var(--hype-surface2)] text-[var(--hype-muted)]"}`}
          >
            {active
              ? "●  Active"
              : campaign.status === "DRAFT"
                ? "Draft"
                : "Completed"}
          </span>
          <p className="mt-7 text-3xl font-semibold tracking-tight">{budget}</p>
          <p className="mt-2 text-sm text-[var(--hype-muted)]">
            Campaign budget · {campaign.currency}
          </p>
          <div
            className="mt-7 h-1.5 overflow-hidden rounded-full bg-[var(--hype-soft)]"
            role="progressbar"
            aria-label="Campaign budget used"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={campaign.usedPercent}
          >
            <div
              className="h-full rounded-full bg-[var(--hype-pink)]"
              style={{ width: `${campaign.usedPercent}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-[var(--hype-muted)]">
            {campaign.usedPercent}% of budget used
          </p>
          <dl className="mt-8 space-y-7">
            <div>
              <dt className="text-xs text-[var(--hype-muted)]">
                Creator target
              </dt>
              <dd className="mt-2 text-sm font-medium">
                {campaign.target_influencer_count} creators
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--hype-muted)]">Platforms</dt>
              <dd className="mt-2 text-sm font-medium">
                {campaign.platforms.join(" + ")}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--hype-muted)]">Key dates</dt>
              <dd className="mt-2 text-sm leading-6">
                Starts {formatDate(campaign.launch_at)}
                <br />
                Ends {formatDate(campaign.ends_at)}
              </dd>
            </div>
          </dl>
          <Link
            href="/brand/applications"
            className="mt-10 block rounded-lg bg-[var(--hype-pink)] px-4 py-3 text-center text-sm font-semibold text-white hover:opacity-90"
          >
            View applications
          </Link>
          <p className="mt-4 text-xs leading-5 text-[var(--hype-muted)]">
            View applications across your brand workspace.
          </p>
          
          <hr className="mt-8 border-[var(--hype-line)]" />
          <CampaignActions />
        </aside>
      </div>
    </div>
  );
}
