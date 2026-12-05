"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowUp,
  DollarSign,
  Heart,
  ShoppingCart,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { overviewData, type Period } from "../data/overview";

const periods: Period[] = ["24h", "7d", "30d", "All"];
const card =
  "rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6";
const compact = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});

export default function Overview() {
  const [period, setPeriod] = useState<Period>("30d");
  const data = overviewData.periods[period];
  const metrics = [
    { label: "Total Reach", value: compact.format(data.reach), icon: Activity },
    {
      label: "Engagement",
      value: compact.format(data.engagement),
      icon: Heart,
    },
    {
      label: "Sales Driven",
      value: data.sales.toLocaleString(),
      icon: ShoppingCart,
    },
    {
      label: "Total Earnings",
      value: new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }).format(data.earnings),
      icon: DollarSign,
    },
  ];
  const chartData = data.chart.map((reach, index) => ({
    name: data.labels[index],
    reach,
  }));

  return (
    <div className="mx-auto w-full max-w-[1500px] p-5 text-[var(--hype-text)] md:p-8">
      <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-wide text-[var(--hype-pink2)]">
            Overview
          </p>
          <h1 className="mb-2 text-3xl font-semibold tracking-tight md:text-4xl">
            Your next move, Maya.
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div
            aria-label="Reporting period"
            className="flex self-start rounded-full border border-[var(--hype-line)] bg-[var(--hype-surface)] p-1 md:self-auto"
          >
            {periods.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={period === item}
                onClick={() => setPeriod(item)}
                className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors md:px-4 ${period === item ? "bg-[var(--hype-pink)] text-white" : "text-[var(--hype-muted)] hover:text-[var(--hype-text)]"}`}
              >
                {item}
              </button>
            ))}
          </div>
          <Link
            href="/creator/discover"
            className="rounded-lg bg-[var(--hype-pink)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Explore campaigns
          </Link>
        </div>
      </div>
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 md:gap-6">
        {metrics.map(({ label, value, icon: Icon }) => (
          <div key={label} className={card}>
            <div className="mb-4 flex flex-row items-start justify-between">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--hype-surface2)] text-[var(--hype-pink2)]">
                <Icon size={24} />
              </span>
              <ArrowUp
                size={16}
                className="text-[var(--hype-green)]"
                aria-hidden="true"
              />
            </div>
            <h2 className="mb-1 text-3xl font-bold">{value}</h2>
            <p className="text-sm text-[var(--hype-muted)]">{label}</p>
          </div>
        ))}
      </div>
      <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="rounded-lg bg-[var(--hype-soft)] p-6 lg:col-span-2">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--hype-pink2)]">
            Up next / {overviewData.nextStep.campaign}
          </p>
          <h2 className="mt-4 text-xl font-semibold md:text-2xl">
            {overviewData.nextStep.title}
          </h2>
          <p className="mt-3 text-sm text-[var(--hype-muted)]">
            {overviewData.nextStep.description}
          </p>
          <Link
            href="/creator/collaborations"
            className="mt-5 inline-block rounded-lg bg-[var(--hype-pink)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Review feedback
          </Link>
        </section>
        <section className={card}>
          <h2 className="mb-5 text-lg font-semibold">On your radar</h2>
          <ul className="space-y-4 text-sm">
            {overviewData.radar.map((item) => (
              <li key={`${item.date}-${item.detail}`} className="flex gap-3">
                <span className="shrink-0 text-[var(--hype-muted)]">
                  {item.date}
                </span>
                <span>{item.detail}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className={`${card} min-w-0 lg:col-span-2`}>
          <h2 className="mb-6 flex items-center gap-2 text-lg font-medium">
            <Activity size={18} className="text-[var(--hype-pink2)]" />
            Audience Growth
            <span className="ml-auto text-xs font-normal text-[var(--hype-muted)]">
              {period}
            </span>
          </h2>
          <div className="h-[240px] w-full md:h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient
                    id="colorReachFlow"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#4285F4" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#4285F4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--hype-line)"
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  stroke="var(--hype-muted)"
                  tick={{ fill: "var(--hype-muted)", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  stroke="var(--hype-muted)"
                  tick={{ fill: "var(--hype-muted)", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--hype-surface)",
                    borderColor: "var(--hype-line)",
                    borderRadius: "8px",
                  }}
                  itemStyle={{ color: "#4285F4" }}
                />
                <Area
                  type="monotone"
                  dataKey="reach"
                  stroke="#4285F4"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorReachFlow)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className={card}>
          <h2 className="mb-6 text-lg font-medium">Traffic Sources</h2>
          <div className="mb-6 h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[...overviewData.sources]}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {overviewData.sources.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--hype-surface)",
                    borderColor: "var(--hype-line)",
                    borderRadius: "8px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3">
            {overviewData.sources.map((source) => (
              <div
                key={source.name}
                className="flex items-center justify-between text-sm"
              >
                <span className="flex items-center gap-2 text-[var(--hype-muted)]">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: source.color }}
                  />
                  {source.name}
                </span>
                <span className="font-medium">{source.value}%</span>
              </div>
            ))}
          </div>
        </section>
      </div>
      <section>
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="text-lg font-medium">Recent Campaigns</h2>
          <Link
            href="/creator/collaborations"
            className="rounded-lg border border-[var(--hype-line)] px-4 py-2 text-sm font-medium text-[var(--hype-muted)] transition-colors hover:border-[var(--hype-pink)] hover:text-[var(--hype-text)]"
          >
            View all
          </Link>
        </div>
        <div className="space-y-4 sm:hidden">
          {overviewData.campaigns.map((row) => (
            <article key={row.name} className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-medium">{row.name}</h3>
                <span className={`shrink-0 rounded-full px-3 py-1 text-xs ${row.status === "Active" ? "bg-[var(--hype-green)]/10 text-[var(--hype-green)]" : "bg-[var(--hype-amber)]/10 text-[var(--hype-amber)]"}`}>
                  {row.status}
                </span>
              </div>
              <dl className="mt-4 grid grid-cols-3 gap-3 text-sm">
                <div><dt className="text-[var(--hype-muted)]">Reach</dt><dd className="mt-1">{row.reach}</dd></div>
                <div><dt className="text-[var(--hype-muted)]">Engagement</dt><dd className="mt-1">{row.engagement}</dd></div>
                <div><dt className="text-[var(--hype-muted)]">Earnings</dt><dd className="mt-1">{row.earnings}</dd></div>
              </dl>
            </article>
          ))}
        </div>
        <div className="hidden overflow-x-auto rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-6 sm:block">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--hype-line)] text-[var(--hype-muted)]">
                <th scope="col" className="py-4 pr-4 font-medium">Campaign Name</th>
                <th scope="col" className="hidden py-4 pr-4 font-medium sm:table-cell">Reach</th>
                <th scope="col" className="hidden py-4 pr-4 font-medium md:table-cell">Engagement</th>
                <th scope="col" className="py-4 pr-4 font-medium">Earnings</th>
                <th scope="col" className="py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {overviewData.campaigns.map((row) => (
                <tr
                  key={row.name}
                  className="border-b border-[var(--hype-line)] last:border-0"
                >
                  <td className="py-4 pr-4 font-medium">{row.name}</td>
                  <td className="hidden py-4 pr-4 text-[var(--hype-muted)] sm:table-cell">
                    {row.reach}
                  </td>
                  <td className="hidden py-4 pr-4 text-[var(--hype-muted)] md:table-cell">
                    {row.engagement}
                  </td>
                  <td className="py-4 pr-4">{row.earnings}</td>
                  <td className="py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs ${row.status === "Active" ? "bg-[var(--hype-green)]/10 text-[var(--hype-green)]" : "bg-[var(--hype-amber)]/10 text-[var(--hype-amber)]"}`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
