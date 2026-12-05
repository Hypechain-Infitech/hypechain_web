"use client";

import { useState } from "react";
import {
  analyticsCampaigns,
  analyticsFunnel,
  analyticsMetrics,
} from "@/features/brand/data/analytics";

const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);

export default function AnalyticsPage() {
  const [campaign, setCampaign] = useState("All campaigns");
  const visible = analyticsCampaigns.filter(
    (item) => campaign === "All campaigns" || item.name === campaign,
  );
  const csv = [
    ["Campaign", "Spend (USD)", "Revenue (USD)", "Conversions", "ROAS"],
    ...visible.map((item) => [
      item.name,
      String(item.spend),
      String(item.revenue),
      String(item.conversions),
      item.roas,
    ]),
  ]
    .map((row) =>
      row.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(","),
    )
    .join("\n");

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
              Know your impact
            </p>
            <h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.02em]">
              Analytics
            </h1>
            <p className="mt-3 text-sm text-[var(--hype-muted)]">
              Creator stories. Measurable results.
            </p>
          </div>
          <a
            href={`data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`}
            download="brand-campaign-analytics-preview.csv"
            className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-10 py-3 text-center text-[13px] font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)]"
          >
            Export report
          </a>
        </header>
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <span className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-6 py-3 text-[13px] font-semibold text-[var(--hype-muted)]">
            All campaigns
          </span>
          <span className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-6 py-3 text-[13px] font-semibold text-[var(--hype-muted)]">
            Oct 15 – Nov 13, 2026
          </span>
          <span className="text-xs text-[var(--hype-muted)]">
            vs. previous 30 days
          </span>
        </div>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {analyticsMetrics.map((item) => (
            <section
              key={item.label}
              className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5"
            >
              <h2 className="text-[13px] text-[var(--hype-muted)]">
                {item.label}
              </h2>
              <p className="mt-3 text-[30px] font-semibold leading-tight">
                {item.value}
              </p>
              <p className="mt-3 text-[11px] text-[var(--hype-green)]">
                {item.change}
              </p>
            </section>
          ))}
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
          <section className="min-w-0 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
            <h2 className="text-base font-semibold">Cumulative revenue</h2>
            <p className="mt-2 text-xs text-[var(--hype-muted)]">
              Illustrative trend · Attributed revenue and previous period
            </p>
            <div
              role="img"
              aria-label="Illustrative cumulative revenue trends for the current and previous periods; exact daily values are unavailable"
              className="mt-7"
            >
              <div className="flex">
                <div className="flex h-[160px] flex-col justify-between pr-3 text-xs text-[var(--hype-muted)]">
                  <span>$90k</span>
                  <span>$60k</span>
                  <span>$30k</span>
                  <span>$0</span>
                </div>
                <svg
                  viewBox="0 0 600 160"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="h-[160px] min-w-0 flex-1 overflow-visible"
                >
                  <path
                    d="M0 5H600 M0 55H600 M0 105H600 M0 155H600"
                    fill="none"
                    stroke="var(--hype-line)"
                    strokeWidth="1"
                  />
                  <polyline
                    points="0,155 80,148 160,140 240,126 320,115 400,100 480,81 560,61 600,50"
                    fill="none"
                    stroke="var(--hype-muted)"
                    strokeWidth="2"
                    opacity="0.45"
                  />
                  <polyline
                    points="0,155 80,146 160,136 240,119 320,100 400,80 480,52 560,30 600,14"
                    fill="none"
                    stroke="var(--hype-pink)"
                    strokeWidth="3"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </div>
              <div className="ml-10 mt-4 flex justify-between gap-2 text-[10px] text-[var(--hype-muted)] sm:text-xs">
                <span>Oct 15</span>
                <span>Oct 22</span>
                <span>Oct 29</span>
                <span>Nov 05</span>
                <span>Nov 13</span>
              </div>
            </div>
          </section>
          <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
            <h2 className="text-base font-semibold">
              From discovery to purchase
            </h2>
            <p className="mt-2 text-xs text-[var(--hype-muted)]">
              Share of impressions
            </p>
            <div className="mt-7 space-y-5">
              {analyticsFunnel.map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between gap-3 text-xs">
                    <span className="text-[var(--hype-muted)]">
                      {item.label}
                    </span>
                    <span className="font-semibold">{item.display}</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--hype-soft)]">
                    <div
                      className="h-full rounded-full bg-[var(--hype-pink)]"
                      style={{
                        width: `${(item.value / analyticsFunnel[0].value) * 100}%`,
                        minWidth: "2px",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
        <section className="mt-9">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-lg font-semibold">Performance by campaign</h2>
            <label className="flex items-center gap-2 text-xs text-[var(--hype-muted)]">
              Filter table{" "}
              <select
                value={campaign}
                onChange={(event) => setCampaign(event.target.value)}
                className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-3 py-2 text-[13px] text-[var(--hype-text)]"
              >
                <option>All campaigns</option>
                {analyticsCampaigns.map((item) => (
                  <option key={item.name}>{item.name}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="mt-4 space-y-4 sm:hidden">
            {visible.map((item) => (
              <article key={item.name} className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4">
                <h3 className="font-medium">{item.name}</h3>
                <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div><dt className="text-[var(--hype-muted)]">Spend</dt><dd className="mt-1">{money(item.spend)}</dd></div>
                  <div><dt className="text-[var(--hype-muted)]">Revenue</dt><dd className="mt-1">{money(item.revenue)}</dd></div>
                  <div><dt className="text-[var(--hype-muted)]">Conversions</dt><dd className="mt-1">{item.conversions.toLocaleString("en-US")}</dd></div>
                  <div><dt className="text-[var(--hype-muted)]">ROAS</dt><dd className="mt-1 text-[var(--hype-green)]">{item.roas}</dd></div>
                </dl>
              </article>
            ))}
          </div>
          <div className="mt-4 hidden overflow-x-auto rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] sm:block">
            <table className="w-full min-w-[650px] text-left text-[13px]">
              <thead className="bg-[var(--hype-surface2)] text-[10px] uppercase text-[var(--hype-muted)]">
                <tr>
                  {["Campaign", "Spend", "Revenue", "Conversions", "ROAS"].map(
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
                {visible.map((item) => (
                  <tr
                    key={item.name}
                    className="border-t border-[var(--hype-line)]"
                  >
                    <th scope="row" className="px-5 py-5 font-medium">
                      {item.name}
                    </th>
                    <td className="px-5 py-5 text-[var(--hype-muted)]">
                      {money(item.spend)}
                    </td>
                    <td className="px-5 py-5 text-[var(--hype-muted)]">
                      {money(item.revenue)}
                    </td>
                    <td className="px-5 py-5 text-[var(--hype-muted)]">
                      {item.conversions.toLocaleString("en-US")}
                    </td>
                    <td className="px-5 py-5 text-[var(--hype-green)]">
                      {item.roas}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <p className="mt-5 text-xs leading-5 text-[var(--hype-muted)]">
          Attribution: 7-day click · Revenue is tracked sales, not creator
          earnings. Sample data for preview; the revenue trend is illustrative.
        </p>
      </div>
    </div>
  );
}
