"use client";

import { CampaignOrdersChart } from "@/features/brand/components/StoreCharts";
import { campaignOrders } from "@/features/brand/data/store";
import Link from "next/link";
import { Award, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const summary = [
  { label: "Total Commission Earned", value: "12,500", note: "This month" },
  { label: "Total GMV", value: "85,000", note: "Value of sales this month" },
  { label: "Orders Count", value: "42 Orders", note: "Completed this month" },
];

const progress = [
  {
    label: "Current Bonus Commission Rate",
    value: "25.00%",
    color: "text-[var(--hype-green)]",
  },
  {
    label: "Total Earnings (This Cycle)",
    value: "2,500.00",
    color: "text-[#7d86c7]",
  },
  {
    label: "KES Remaining till next tier",
    value: "3,750.00",
    color: "text-[#f48132]",
  },
];

const trendData = {
  week: { label: "This week", points: [["Mon", 12000], ["Tue", 13500], ["Wed", 14500], ["Thu", 15000], ["Fri", 16000], ["Sat", 18000], ["Sun", 20000]] },
  month: { label: "This month", points: [["Week 1", 20000], ["Week 2", 38500], ["Week 3", 62000], ["Week 4", 85000]] },
  sixMonths: { label: "Last 6 months", points: [["Jul", 56000], ["Aug", 62000], ["Sep", 68000], ["Oct", 72000], ["Nov", 79000], ["Dec", 85000]] },
  year: { label: "Last year", points: [["Jan", 38000], ["Feb", 41000], ["Mar", 45000], ["Apr", 48000], ["May", 51000], ["Jun", 54000], ["Jul", 56000], ["Aug", 62000], ["Sep", 68000], ["Oct", 72000], ["Nov", 79000], ["Dec", 85000]] },
} as const;
type TrendPeriod = keyof typeof trendData;

export default function MyCommissionPage() {
  const [trendPeriod, setTrendPeriod] = useState<TrendPeriod>("week");
  const trend = trendData[trendPeriod];
  const chartData = trend.points.map(([name, value]) => ({ name, value }));
  return (
    <main className="min-h-screen bg-[var(--hype-bg)] px-4 py-7 text-[var(--hype-text)] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-lg font-bold text-[var(--hype-pink2)]">
            My Commissions
          </h1>
          <div className="flex items-center gap-2">
            <Link
              href="/creator/earnings"
              className="rounded-md bg-[var(--hype-soft)] px-4 py-3 text-xs font-semibold text-[var(--hype-pink2)]"
            >
              Detailed Earnings Report
            </Link>
            <span className="flex items-center gap-2 rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-3 text-xs text-[var(--hype-muted)]">
              This month <SlidersHorizontal size={15} aria-hidden="true" />
            </span>
          </div>
        </header>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {summary.map((item) => (
            <article
              key={item.label}
              className="flex min-h-32 flex-col rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5 shadow-sm"
            >
              <p className="text-xs text-[var(--hype-muted)]">{item.label}</p>
              <p className="mt-2 text-2xl font-bold text-[var(--hype-pink2)]">
                {item.value}
              </p>
              <span className="mt-auto self-end rounded bg-[var(--hype-green-soft)] px-2 py-1 text-[10px] font-medium text-[var(--hype-green)]">
                {item.note}
              </span>
            </article>
          ))}
        </div>

        <section className="mt-6" aria-labelledby="progress-title">
          <h2 id="progress-title" className="text-lg font-bold">
            Your Progress
          </h2>
          <p className="mt-2 text-xs text-[var(--hype-muted)]">
            Track your earnings and unlock new commission tiers.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {progress.map((item) => (
              <article
                key={item.label}
                className="rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4 shadow-sm"
              >
                <h3 className="text-xs font-semibold">{item.label}</h3>
                <p className={`mt-3 text-lg font-bold ${item.color}`}>
                  {item.value}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
          <div className="rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4 shadow-sm">
            <div className="flex items-center justify-between gap-3 text-xs font-semibold">
              <div className="flex flex-wrap items-center gap-2">
                <span className="flex items-center gap-1 rounded-full bg-[var(--hype-surface2)] px-2 py-1 text-[var(--hype-muted)]">
                  <Award size={15} aria-hidden="true" /> Silver
                </span>
                <span className="text-[var(--hype-muted)]">
                  Last update: 25/11/05
                </span>
              </div>
              <span className="flex items-center gap-1 rounded-full bg-[var(--hype-amber)]/10 px-2 py-1 text-[var(--hype-amber)]">
                <Award size={15} aria-hidden="true" /> Gold
              </span>
            </div>
            <div
              className="mx-auto mt-4 flex h-28 w-28 items-center justify-center rounded-full"
              role="progressbar"
              aria-label="Progress to Gold tier"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={40}
              style={{
                background:
                  "conic-gradient(var(--hype-pink) 0% 40%, var(--hype-soft) 40% 100%)",
              }}
            >
              <div className="flex h-[5.5rem] w-[5.5rem] items-center justify-center rounded-full bg-[var(--hype-surface)] text-xs font-semibold text-[var(--hype-muted)]">
                40%
              </div>
            </div>
            <div className="mt-4 text-center text-xs text-[var(--hype-muted)]">
              <p>
                You&apos;ve earned KES 2,500 of the KES 6,250 needed for the
                next tier.
              </p>
              <p className="mt-2 font-semibold text-[var(--hype-pink2)]">
                Earn KES 3,750 more to unlock the Gold tier.
              </p>
            </div>
          </div>
          <article className="rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 shadow-sm">
            <h3 className="text-sm font-semibold">Orders per Campaign</h3>
            <p className="mt-1 text-xs text-[var(--hype-muted)]">Completed orders this month</p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-6">
            <CampaignOrdersChart />
            <dl className="min-w-48 flex-1 space-y-4">
              {campaignOrders.map((campaign) => (
                <div key={campaign.name} className="flex items-center justify-between gap-3 text-sm">
                  <dt className="flex items-center gap-2 text-[var(--hype-muted)]"><span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: campaign.color }} />{campaign.name}</dt>
                  <dd className="font-bold text-[var(--hype-pink2)]">{campaign.value} orders</dd>
                </div>
              ))}
            </dl>
            </div>
          </article>
          </div>
        </section>

        <section className="mt-6" aria-labelledby="trend-title">
          <h2 id="trend-title" className="text-lg font-bold">
            Earnings Trend
          </h2>
          <div className="mt-4 rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-sm font-semibold">Commission Growth</h3>
                <p className="mt-2 text-lg font-bold">{chartData[chartData.length - 1].value.toLocaleString()}</p>
                <p className="text-xs font-semibold">GMV</p>
              </div>
              <label className="text-xs text-[var(--hype-muted)]"><span className="sr-only">Earnings trend period</span><select value={trendPeriod} onChange={(event) => setTrendPeriod(event.target.value as TrendPeriod)} className="rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface)] px-3 py-2 text-xs text-[var(--hype-text)]"><option value="week">This week</option><option value="month">This month</option><option value="sixMonths">Last 6 months</option><option value="year">Last year</option></select></label>
            </div>
            <div className="mt-4 h-60 w-full" role="img" aria-label={`Sample GMV trend for ${trend.label}`}>
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <AreaChart data={chartData}>
                  <defs><linearGradient id="commissionTrend" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#FF71D7" stopOpacity={0.7} /><stop offset="95%" stopColor="#FF71D7" stopOpacity={0} /></linearGradient></defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--hype-line)" vertical={false} />
                  <XAxis dataKey="name" tick={{ fill: "var(--hype-muted)", fontSize: 12 }} axisLine={false} tickLine={false} minTickGap={16} />
                  <YAxis tick={{ fill: "var(--hype-muted)", fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(value: number) => `${value / 1000}k`} />
                  <Tooltip contentStyle={{ backgroundColor: "var(--hype-surface)", borderColor: "var(--hype-line)", borderRadius: "8px" }} formatter={(value) => [Number(value).toLocaleString(), "GMV"]} />
                  <Area type="monotone" dataKey="value" stroke="#FF71D7" strokeWidth={3} fill="url(#commissionTrend)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          <p className="mt-3 text-xs text-[var(--hype-muted)]">
            Sample commission data for preview.
          </p>
        </section>
      </div>
    </main>
  );
}
