import Link from "next/link";
import type { collaborations } from "@/features/creator/data/collaborations";
import { performanceData } from "@/features/creator/data/performance";
import DownloadConfirmation from "@/states/confirmation/DownloadConfirmation";

export default function CollaboratorPerformance({
  collaboration,
}: {
  collaboration: (typeof collaborations)[number];
}) {
  const name = `${collaboration.brand} · ${collaboration.title}`;
  const data = performanceData.campaigns.find((item) => item.name === name);
  const number = (value: number) =>
    new Intl.NumberFormat("en-US").format(value);
  const conversion =
    data && data.clicks > 0
      ? `${((data.orders / data.clicks) * 100).toFixed(2)}%`
      : "—";
  const metrics = [
    {
      label: "Clicks",
      value: data ? number(data.clicks) : "—",
      note: "Assigned HypeTags",
    },
    {
      label: "Orders",
      value: data ? number(data.orders) : "—",
      note: "Attributed completed orders",
    },
    { label: "Conversion rate", value: conversion, note: "Orders ÷ clicks" },
    {
      label: "Attributed sales",
      value: data ? `$${number(data.sales)}` : "—",
      note: "Gross sales · Not earnings",
    },
  ];
  const csv = data
    ? `Campaign,Clicks,Orders,Attributed sales\n"${data.name}",${data.clicks},${data.orders},${data.sales}`
    : "";
  return (
    <div className="mt-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">
            The impact behind your content.
          </h2>
          <p className="mt-2 text-[13px] text-[var(--hype-muted)]">
            {name} · {performanceData.period} · UTC
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/creator/performance"
            className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-5 py-3 text-center text-[13px] font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)]"
          >
            All analytics
          </Link>
          {data && (
            <DownloadConfirmation
              title="Export report?"
              description="Download the sample campaign performance report as a CSV."
              filename={`${collaboration.id}-performance-preview.csv`}
              content={csv}
              mimeType="text/csv;charset=utf-8"
              triggerLabel="Export report"
              triggerClassName="rounded-lg bg-[var(--hype-pink)] px-6 py-3 text-center text-[13px] font-semibold text-white hover:bg-[var(--hype-pink2)]"
            />
          )}
        </div>
      </div>
      <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <section
            key={metric.label}
            className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5"
          >
            <h3 className="text-xs font-medium text-[var(--hype-muted)]">
              {metric.label}
            </h3>
            <p className="mt-3 text-[30px] font-semibold">{metric.value}</p>
            <p className="mt-2 text-[11px] text-[var(--hype-muted)]">
              {metric.note}
            </p>
          </section>
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
        <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 lg:min-h-[280px]">
          <h3 className="text-xl font-semibold">
            Your audience is taking action.
          </h3>
          <p className="mt-2 text-xs text-[var(--hype-muted)]">
            Daily clicks · UTC
          </p>
          <div className="flex min-h-40 items-center justify-center text-center text-sm text-[var(--hype-muted)]">
            Daily campaign data is not available in this preview.
          </div>
        </section>
        <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
          <h3 className="text-xl font-semibold">From interest to action</h3>
          <div className="mt-8 space-y-5">
            {[
              ["Clicks", data ? number(data.clicks) : "—"],
              ["Unique visitors", "—"],
              ["Redemptions", "—"],
              ["Orders / conversions", data ? number(data.orders) : "—"],
            ].map(([label, value]) => (
              <div key={label}>
                <div className="flex justify-between gap-4 text-[13px]">
                  <span className="text-[var(--hype-muted)]">{label}</span>
                  <span>{value}</span>
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-[var(--hype-line)]" />
              </div>
            ))}
          </div>
        </section>
      </div>
      <p className="mt-5 text-xs leading-5 text-[var(--hype-muted)]">
        {data
          ? `Sample campaign data · Updated ${performanceData.updated}.`
          : "Sample performance data is not available for this campaign."}{" "}
        Unique visitors and redemptions are not available by campaign.
      </p>
    </div>
  );
}
