"use client";

import Link from "next/link";
import {
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { adminOverview } from "../data/overview";

const card =
  "rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)]";

export default function AdminOverview() {
  return (
    <div className="mx-auto w-full max-w-[1500px] p-5 text-[var(--hype-text)] md:p-8">
      <div className="mb-8">
        <p className="mb-3 text-xs font-bold uppercase tracking-wide text-[var(--hype-pink2)]">
          Admin workspace / 01
        </p>
        <h1 className="mb-3 text-3xl font-semibold tracking-tight md:text-4xl">
          Overview
        </h1>
        <p className="text-sm text-[var(--hype-muted)]">
          Global performance, operational priorities and platform health.
        </p>
      </div>
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 md:gap-6">
        {adminOverview.metrics.map((metric) => (
          <section key={metric.label} className={`${card} p-5`}>
            <h2 className="text-sm text-[var(--hype-muted)]">{metric.label}</h2>
            <p className="mt-2 text-3xl font-semibold">{metric.value}</p>
            <p
              className={`mt-2 text-xs ${metric.tone === "positive" ? "text-[var(--hype-green)]" : metric.tone === "warning" ? "text-[var(--hype-amber)]" : "text-[var(--hype-muted)]"}`}
            >
              {metric.detail}
            </p>
          </section>
        ))}
      </div>
      <div className="mb-6 grid gap-6 lg:grid-cols-3">
        <section className={`${card} min-w-0 p-5 lg:col-span-2`}>
          <div className="mb-5 flex justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold">Marketplace activity</h2>
              <p className="mt-1 text-xs text-[var(--hype-muted)]">
                Completed collaborations · last 6 months
              </p>
            </div>
            <span className="text-xs text-[var(--hype-muted)]">Monthly</span>
          </div>
          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <BarChart data={[...adminOverview.activity]}>
                <CartesianGrid stroke="var(--hype-line)" vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fill: "var(--hype-muted)", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "var(--hype-muted)", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  width={40}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--hype-surface)",
                    border: "1px solid var(--hype-line)",
                    borderRadius: 8,
                  }}
                  labelStyle={{ color: "var(--hype-pink2)" }}
                  itemStyle={{ color: "var(--hype-pink2)" }}
                  cursor={{ fill: "var(--hype-surface2)" }}
                />
                <Bar
                  dataKey="value"
                  name="Completed collaborations"
                  maxBarSize={48}
                  radius={[4, 4, 0, 0]}
                >
                  {adminOverview.activity.map((item, index) => (
                    <Cell
                      key={item.month}
                      fill={
                        index === adminOverview.activity.length - 1
                          ? "#ff2d8d"
                          : "#55223c"
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className={`${card} p-5`}>
          <h2 className="mb-6 text-lg font-semibold">Operations queue</h2>
          <div className="space-y-5">
            {adminOverview.queue.map((item) => (
              <div key={item.title}>
                <h3 className="text-sm font-medium">{item.title}</h3>
                <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-xs">
                  <span className="text-[var(--hype-muted)]">
                    {item.detail}
                  </span>
                  <Link
                    href={item.href}
                    className="ml-auto text-[var(--hype-pink2)] hover:underline"
                  >
                    {item.action} →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      <section>
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold">Recent platform activity</h2>
          <Link
            href="/admin/audit"
            className="rounded-lg border border-[var(--hype-line)] px-4 py-2 text-sm text-[var(--hype-muted)] hover:text-[var(--hype-text)]"
          >
            View all
          </Link>
        </div>
        <div className="space-y-4 sm:hidden">
          {adminOverview.events.map((row) => (
            <article key={row.event} className={`${card} p-4`}>
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-medium">{row.event}</h3>
                <span className={`shrink-0 rounded-md px-2.5 py-1 text-xs ${row.outcome === "Escalated" ? "bg-[var(--hype-amber)]/10 text-[var(--hype-amber)]" : "bg-[var(--hype-green)]/10 text-[var(--hype-green)]"}`}>{row.outcome}</span>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div><dt className="text-[var(--hype-muted)]">Account / Reference</dt><dd className="mt-1 break-words">{row.reference}</dd></div>
                <div><dt className="text-[var(--hype-muted)]">Time</dt><dd className="mt-1">{row.time}</dd></div>
              </dl>
            </article>
          ))}
        </div>
        <div className={`hidden overflow-x-auto p-5 sm:block ${card}`}>
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="bg-[var(--hype-surface2)] text-xs uppercase text-[var(--hype-muted)]">
              <tr>
                {["Event", "Account / Reference", "Time", "Outcome"].map(
                  (label) => (
                    <th key={label} className="px-3 py-3 font-medium">
                      {label}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {adminOverview.events.map((row) => (
                <tr
                  key={row.event}
                  className="border-b border-[var(--hype-line)] last:border-0"
                >
                  <td className="px-3 py-4">{row.event}</td>
                  <td className="px-3 py-4">{row.reference}</td>
                  <td className="px-3 py-4">{row.time}</td>
                  <td className="px-3 py-4">
                    <span
                      className={`inline-block min-w-[100px] rounded-md px-2.5 py-1 text-xs ${row.outcome === "Escalated" ? "bg-[var(--hype-amber)]/10 text-[var(--hype-amber)]" : "bg-[var(--hype-green)]/10 text-[var(--hype-green)]"}`}
                    >
                      {row.outcome}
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
