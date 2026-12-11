"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowUp,
  DollarSign,
  Heart,
  ShoppingCart,
  Wallet,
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
import { brandOverview, type Period } from "../data/brandoverview";

const periods: Period[] = ["24h", "7d", "30d", "All"];
const card =
  "rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6";

export default function BrandOverview() {
  const [period, setPeriod] = useState<Period>("7d");
  const metrics = [
    {
      label: "Total Reach",
      value: brandOverview.stats.reach,
      change: "24%",
      icon: Activity,
      color: "text-[var(--hype-pink2)]",
    },
    {
      label: "Engagement",
      value: brandOverview.stats.engagement,
      change: "18%",
      icon: Heart,
      color: "text-[var(--hype-pink2)]",
    },
    {
      label: "Sales Conversions",
      value: brandOverview.stats.sales,
      change: "32%",
      icon: ShoppingCart,
      color: "text-[#8b5cf6]",
    },
    {
      label: "Total Spend",
      value: brandOverview.stats.spend,
      change: "28%",
      icon: DollarSign,
      color: "text-[var(--hype-green)]",
    },
  ];
  return (
    <div className="mx-auto w-full max-w-[1500px] p-5 text-[var(--hype-text)] md:p-8">
      <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-wide text-[var(--hype-pink2)]">
            Your workspace at a glance
          </p>
          <h1 className="mb-2 text-3xl font-semibold tracking-tight md:text-4xl">
            Good morning, Olivia.
          </h1>
          <p className="text-sm text-[var(--hype-muted)] md:text-base">
            Here’s what’s moving your brand forward today.
          </p>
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
            href="/brand/campaigns/create"
            className="rounded-lg bg-[var(--hype-pink)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            + Create campaign
          </Link>
        </div>
      </div>
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 md:gap-6">
        {metrics.map(({ label, value, change, icon: Icon, color }) => (
          <div key={label} className={card}>
            <div className="mb-4 flex items-start justify-between">
              <span
                className={`grid h-12 w-12 place-items-center rounded-full bg-[var(--hype-surface2)] ${color}`}
              >
                <Icon size={24} />
              </span>
              <span className="flex items-center text-sm font-medium text-[var(--hype-green)]">
                <ArrowUp size={14} className="mr-1" />
                {change}
              </span>
            </div>
            <h2 className="mb-1 text-3xl font-bold">{value}</h2>
            <p className="text-sm text-[var(--hype-muted)]">{label}</p>
          </div>
        ))}
      </div>
      <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className={`${card} min-w-0 lg:col-span-2`}>
          <h2 className="mb-6 flex items-center gap-2 text-lg font-medium">
            <Activity size={18} className="text-[var(--hype-pink2)]" />
            Reach Over Time
            <span className="ml-auto text-xs font-normal text-[var(--hype-muted)]">
              {period}
            </span>
          </h2>
          <div className="h-[240px] w-full md:h-[300px]">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <AreaChart data={[...brandOverview.chart[period]]}>
                <defs>
                  <linearGradient id="brandReach" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF71D7" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#FF71D7" stopOpacity={0} />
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
                  itemStyle={{ color: "#FF71D7" }}
                />
                <Area
                  type="monotone"
                  dataKey="reach"
                  stroke="#FF71D7"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#brandReach)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className={card}>
          <h2 className="mb-6 text-lg font-medium">Sales by Platform</h2>
          <div className="mb-6 h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <PieChart>
                <Pie
                  data={[...brandOverview.platforms]}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {brandOverview.platforms.map((entry) => (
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
            {brandOverview.platforms.map((platform) => (
              <div
                key={platform.name}
                className="flex items-center justify-between text-sm"
              >
                <span className="flex items-center gap-2 text-[var(--hype-muted)]">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: platform.color }}
                  />
                  {platform.name}
                </span>
                <span className="font-medium">
                  {platform.value.toLocaleString()} sales
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
      <section className={`${card} mb-8`}>
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="text-lg font-medium">Needs your attention</h2>
        </div>
        <div className="flex flex-col gap-6 border-t border-[var(--hype-line)] pt-6">
          {brandOverview.attention.map((item) => (
            <div
              key={item.title}
              className="flex items-start justify-between gap-3"
            >
              <div>
                <h3 className="text-sm font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-[var(--hype-muted)]">
                  {item.description}
                </p>
              </div>
              <Link
                href={item.href}
                className="shrink-0 text-sm font-medium text-[var(--hype-pink2)] hover:underline"
              >
                {item.action} →<span className="sr-only"> {item.title}</span>
              </Link>
            </div>
          ))}
        </div>
      </section>
      <section>
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="text-lg font-medium">Live Campaigns</h2>
          <Link
            href="/brand/campaigns"
            className="text-sm text-[var(--hype-pink2)] hover:underline"
          >
            View all
          </Link>
        </div>
        <div className="space-y-4 sm:hidden">
          {brandOverview.campaigns.map((row) => (
            <article key={row.name} className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-medium">{row.name}</h3>
                <span className={`shrink-0 rounded-full px-3 py-1 text-xs ${row.status === "Active" ? "bg-[var(--hype-green)]/10 text-[var(--hype-green)]" : "bg-[#8b5cf6]/10 text-[#8b5cf6]"}`}>{row.status}</span>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div><dt className="text-[var(--hype-muted)]">Total reach</dt><dd className="mt-1">{row.reach}</dd></div>
                <div><dt className="text-[var(--hype-muted)]">Spend to date</dt><dd className="mt-1">{row.spend}</dd></div>
                <div><dt className="text-[var(--hype-muted)]">Net ROI</dt><dd className="mt-1 text-[var(--hype-green)]">{row.roi}</dd></div>
                {row.status === "Active" && <div><dt className="text-[var(--hype-muted)]">Funding</dt><dd className="mt-1">Funded</dd></div>}
              </dl>
              {row.status !== "Active" && <button type="button" disabled title="Campaign funding is not available yet" className="mt-4 flex w-full cursor-not-allowed items-center justify-center gap-1 rounded-lg border border-[var(--hype-line)] px-3 py-2 text-sm text-[var(--hype-muted)]"><Wallet size={14} /> Base Escrow</button>}
            </article>
          ))}
        </div>
        <div className="hidden overflow-x-auto rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-6 sm:block">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--hype-line)] text-[var(--hype-muted)]">
                {[
                  "Campaign Name",
                  "Total Reach",
                  "Spend to Date",
                  "Net ROI",
                  "Status",
                  "Action",
                ].map((label) => (
                  <th key={label} className="py-4 pr-4 font-medium">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {brandOverview.campaigns.map((row) => (
                <tr
                  key={row.name}
                  className="border-b border-[var(--hype-line)] last:border-0"
                >
                  <td className="py-4 pr-4 font-medium">{row.name}</td>
                  <td className="py-4 pr-4 text-[var(--hype-muted)]">
                    {row.reach}
                  </td>
                  <td className="py-4 pr-4">{row.spend}</td>
                  <td className="py-4 pr-4 text-[var(--hype-green)]">
                    {row.roi}
                  </td>
                  <td className="py-4 pr-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs ${row.status === "Active" ? "bg-[var(--hype-green)]/10 text-[var(--hype-green)]" : "bg-[#8b5cf6]/10 text-[#8b5cf6]"}`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="py-4">
                    {row.status === "Active" ? (
                      <span className="text-[var(--hype-muted)]">Funded</span>
                    ) : (
                      <button
                        type="button"
                        disabled
                        title="Campaign funding is not available yet"
                        className="inline-flex cursor-not-allowed items-center gap-1 rounded-lg border border-[var(--hype-line)] px-3 py-1.5 text-[var(--hype-muted)]"
                      >
                        <Wallet size={14} /> Base Escrow
                      </button>
                    )}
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
