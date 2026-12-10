import Link from "next/link";

const metrics = [
  { label: "New users", value: "0" },
  { label: "Monthly active users", value: "0" },
  { label: "Campaign completion", value: "0.0%" },
  { label: "Platform revenue", value: "$0" },
];

export default function AdminAnalyticsEmptyPage() {
  return (
    <main className="mx-auto min-h-[calc(100dvh-72px)] w-full max-w-[1500px] px-4 py-6 text-[var(--hype-text)] sm:px-6 md:px-8">
      <header>
        <p className="mb-3 text-xs font-bold uppercase tracking-wide text-[var(--hype-pink2)]">
          Admin workspace / 08
        </p>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Analytics
        </h1>
        <p className="mt-3 text-sm text-[var(--hype-muted)]">
          Understand acquisition, engagement and marketplace performance.
        </p>
      </header>
      <section
        aria-label="Analytics summary"
        className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 md:gap-6"
      >
        {metrics.map((item) => (
          <article
            key={item.label}
            className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5"
          >
            <h2 className="text-sm text-[var(--hype-muted)]">{item.label}</h2>
            <p className="mt-2 text-3xl font-semibold">{item.value}</p>
            <p className="mt-2 text-xs text-[var(--hype-muted)]">
              {item.value === "—"
                ? "No campaigns to measure"
                : "No activity yet"}
            </p>
          </article>
        ))}
      </section>
      <section
        aria-labelledby="empty-analytics-title"
        className="mt-6 flex min-h-[250px] flex-col items-start justify-center rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 sm:p-8"
      >
        <span className="inline-flex rounded-full bg-[var(--hype-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--hype-pink2)]">
          Platform analytics
        </span>
        <h2
          id="empty-analytics-title"
          className="mt-5 text-xl font-semibold tracking-tight sm:text-2xl"
        >
          No analytics data to show yet.
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--hype-muted)]">
          Acquisition, engagement and marketplace insights will appear here as
          activity is recorded.
        </p>
        <Link
          href="/admin"
          className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[var(--hype-pink)] px-5 text-sm font-semibold text-white hover:opacity-90 sm:w-auto"
        >
          Back to overview
        </Link>
      </section>
    </main>
  );
}
