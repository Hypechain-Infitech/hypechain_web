import Link from "next/link";

const metrics = [
  { label: "Clicks", value: "0", note: "All assigned HypeTags" },
  { label: "Orders", value: "0", note: "Attributed completed orders" },
  { label: "Conversion rate", value: "0%", note: "Orders ÷ clicks" },
  {
    label: "Attributed sales",
    value: "$0",
    note: "Gross sales · Not earnings",
  },
];

export default function CreatorAnalyticsEmptyPage({
  brandName,
}: {
  brandName?: string;
}) {
  return (
    <main className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
              Analytics
            </p>
            <h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-tight">
              {brandName
                ? `${brandName} · Performance`
                : "The impact behind your content."}
            </h1>
            <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
              Creator workspace · All times in UTC
            </p>
          </div>
        </header>

        <p className="mt-8 inline-flex rounded-md bg-[var(--hype-amber)]/10 px-3 py-2 text-xs font-medium text-[var(--hype-amber)]">
          Tracking active · Awaiting publication
        </p>
        <section
          aria-label="Campaign performance"
          className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
        >
          {metrics.map((metric) => (
            <article
              key={metric.label}
              className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5"
            >
              <h2 className="text-xs font-medium text-[var(--hype-muted)]">
                {metric.label}
              </h2>
              <p className="mt-3 text-3xl font-semibold">{metric.value}</p>
              <p className="mt-3 text-xs text-[var(--hype-muted)]">
                {metric.note}
              </p>
            </article>
          ))}
        </section>

        <section className="mt-6 min-h-[300px] rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-7">
          <h2 className="text-2xl font-semibold tracking-tight">
            Your signal starts after you share.
          </h2>
          <p className="mt-7 max-w-3xl text-sm leading-6 text-[var(--hype-muted)]">
            Your HypeTag is active, but approved content has not been published
            yet. Activity will appear after your audience uses the assigned link
            or code.
          </p>
          <Link
            href="/creator/hypetag"
            className="mt-16 inline-flex min-h-[42px] w-full items-center justify-center rounded-lg bg-[var(--hype-pink)] px-7 text-[13px] font-semibold text-white hover:opacity-90 sm:w-60"
          >
            Open tracking toolkit
          </Link>
        </section>

        <section className="mt-10">
          <h2 className="text-lg font-semibold">
            Measurement &amp; attribution
          </h2>
          <p className="mt-4 text-sm leading-5 text-[var(--hype-muted)]">
            7-day click window · Eligible last-click attribution · Data can take
            up to 24 hours to appear.
          </p>
        </section>
      </div>
    </main>
  );
}
