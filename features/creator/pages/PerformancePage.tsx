"use client";

import { useState } from "react";
import { performancePeriods } from "@/features/creator/data/performance";
import DownloadConfirmation from "@/states/confirmation/DownloadConfirmation";

const number = (value: number) => new Intl.NumberFormat("en-US").format(value);
const money = (value: number) => `$${number(value)}`;

export default function PerformancePage() {
  const [period, setPeriod] = useState<keyof typeof performancePeriods>("30d");
  const data = performancePeriods[period];
  const metrics = [
    {
      label: "Clicks",
      value: number(data.clicks),
      note: "All assigned HypeTags",
    },
    {
      label: "Orders",
      value: number(data.orders),
      note: "Attributed completed orders",
    },
    {
      label: "Conversion rate",
      value: data.conversion,
      note: "Orders ÷ clicks",
    },
    {
      label: "Attributed sales",
      value: money(data.sales),
      note: "Gross sales · Not earnings",
    },
  ];
  const funnel = [
    { label: "Clicks", value: data.clicks },
    { label: "Unique visitors", value: data.visitors },
    { label: "Redemptions", value: data.redemptions },
    { label: "Orders / conversions", value: data.orders },
  ];
  const csv = [
    "Campaign,Clicks,Orders,Attributed sales",
    ...data.campaigns.map(
      (item) => `"${item.name}",${item.clicks},${item.orders},${item.sales}`,
    ),
  ].join("\n");
  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
              Analytics
            </p>
            <h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.02em]">
              The impact behind your content.
            </h1>
            <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
              Creator workspace · All times in UTC
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <fieldset
              aria-label="Performance period"
              className="flex flex-wrap gap-1 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-1"
            >
              {[
                { value: "24h", label: "24 hours" },
                { value: "7d", label: "7 days" },
                { value: "30d", label: "30 days" },
              ].map((option) => (
                <label
                  key={option.value}
                  className={`cursor-pointer rounded-md px-3 py-2 text-[13px] font-semibold focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--hype-pink)] ${period === option.value ? "bg-[var(--hype-soft)] text-[var(--hype-pink2)]" : "text-[var(--hype-muted)]"}`}
                >
                  <input
                    type="radio"
                    name="performance-period"
                    value={option.value}
                    checked={period === option.value}
                    onChange={() =>
                      setPeriod(option.value as keyof typeof performancePeriods)
                    }
                    className="sr-only"
                  />
                  {option.label}
                </label>
              ))}
            </fieldset>
            <DownloadConfirmation
              title="Export report?"
              description="Download your performance report as a CSV."
              filename={`creator-performance-${period}-preview.csv`}
              content={csv}
              mimeType="text/csv;charset=utf-8"
              triggerLabel="Export report"
              triggerClassName="rounded-lg bg-[var(--hype-pink)] px-10 py-3 text-center text-[13px] font-semibold text-white hover:bg-[var(--hype-pink2)]"
            />
          </div>
        </header>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <section
              key={metric.label}
              className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5"
            >
              <h2 className="text-xs font-medium text-[var(--hype-muted)]">
                {metric.label}
              </h2>
              <p className="mt-3 text-[30px] font-semibold">{metric.value}</p>
              <p className="mt-2 text-[11px] text-[var(--hype-muted)]">
                {metric.note}
              </p>
            </section>
          ))}
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
          <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
            <h2 className="text-xl font-semibold">
              Your audience is taking action.
            </h2>
            <p className="mt-2 text-xs text-[var(--hype-muted)]">
              Daily clicks · Illustrative trend
            </p>
            <div
              aria-label="Illustrative daily clicks trend; exact daily figures are unavailable"
              role="img"
              className="mt-8 flex h-40 items-end gap-1 border-b border-[var(--hype-line)] sm:gap-2"
            >
              {data.chart.map((height, index) => (
                <div
                  key={index}
                  className={`min-w-0 flex-1 rounded-t ${index >= data.chart.length - 4 ? "bg-[var(--hype-pink)]" : "bg-[var(--hype-soft)]"}`}
                  style={{
                    height: `${(height / Math.max(...data.chart)) * 100}%`,
                  }}
                />
              ))}
            </div>
            <div className="mt-3 flex justify-between text-[10px] text-[var(--hype-muted)]">
              {data.labels.map((label, index) => (
                <span key={`${index}-${label}`}>{label}</span>
              ))}
            </div>
          </section>
          <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
            <h2 className="text-xl font-semibold">From interest to action</h2>
            <div className="mt-8 space-y-5">
              {funnel.map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between gap-4 text-[13px]">
                    <span className="text-[var(--hype-muted)]">
                      {item.label}
                    </span>
                    <span>{number(item.value)}</span>
                  </div>
                  <div className="mt-2 h-1.5 rounded-full bg-[var(--hype-line)]">
                    <div
                      className="h-full rounded-full bg-[var(--hype-pink)]"
                      style={{ width: `${(item.value / data.clicks) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
        <section className="mt-10">
          <h2 className="text-xl font-semibold">Campaign breakdown</h2>
          <div className="mt-4 space-y-4 sm:hidden">
            {data.campaigns.map((item) => (
              <article key={item.name} className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4">
                <h3 className="font-medium">{item.name}</h3>
                <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div><dt className="text-[var(--hype-muted)]">Clicks</dt><dd className="mt-1">{number(item.clicks)}</dd></div>
                  <div><dt className="text-[var(--hype-muted)]">Orders</dt><dd className="mt-1">{number(item.orders)}</dd></div>
                  <div><dt className="text-[var(--hype-muted)]">Attributed sales</dt><dd className="mt-1">{money(item.sales)}</dd></div>
                </dl>
              </article>
            ))}
          </div>
          <div className="mt-4 hidden overflow-x-auto rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] sm:block">
            <table className="w-full min-w-[650px] text-left text-[13px]">
              <thead className="text-[10px] uppercase text-[var(--hype-muted)]">
                <tr>
                  {["Campaign", "Clicks", "Orders", "Attributed sales"].map(
                    (item) => (
                      <th
                        key={item}
                        scope="col"
                        className="px-5 py-4 font-medium"
                      >
                        {item}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {data.campaigns.map((item) => (
                  <tr key={item.name}>
                    <th scope="row" className="px-5 py-6 font-medium">
                      {item.name}
                    </th>
                    <td className="px-5 py-6 text-[var(--hype-muted)]">
                      {number(item.clicks)}
                    </td>
                    <td className="px-5 py-6 text-[var(--hype-muted)]">
                      {number(item.orders)}
                    </td>
                    <td className="px-5 py-6 text-[var(--hype-muted)]">
                      {money(item.sales)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
