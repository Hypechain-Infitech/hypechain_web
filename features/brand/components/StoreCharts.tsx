"use client";

import { dailyStoreSales, campaignOrders } from "@/features/brand/data/store";
import { useState } from "react";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const tooltipStyle = {
  backgroundColor: "var(--hype-surface)",
  borderColor: "var(--hype-line)",
  borderRadius: "8px",
};

export function StoreSalesChart() {
  const [period, setPeriod] = useState("month");
  const earlierMonths = [
    { name: "Jan", sales: 164000 }, { name: "Feb", sales: 172000 },
    { name: "Mar", sales: 185000 }, { name: "Apr", sales: 193000 },
    { name: "May", sales: 205000 }, { name: "Jun", sales: 212000 },
    { name: "Jul", sales: 225000 }, { name: "Aug", sales: 231000 },
    { name: "Sep", sales: 242000 }, { name: "Oct", sales: 254000 },
    { name: "Nov", sales: 269000 },
  ];
  const monthTotal = dailyStoreSales.reduce((sum, day) => sum + day.sales, 0);
  const weeklySales = [0, 7, 14, 21].map((start, index) => ({
    name: `Week ${index + 1}`,
    sales: dailyStoreSales
      .slice(start, index === 3 ? undefined : start + 7)
      .reduce((sum, day) => sum + day.sales, 0),
  }));
  const monthlySales = [...earlierMonths, { name: "Dec", sales: monthTotal }];
  const data = period === "week" ? dailyStoreSales.slice(-7)
    : period === "month" ? weeklySales
    : period === "half-year" ? monthlySales.slice(-6) : monthlySales;
  const total = data.reduce((sum, point) => sum + point.sales, 0);
  const labels: Record<string, string> = { week: "Last 7 days", month: "Last 30 days", "half-year": "Last 6 months", year: "Last 12 months" };
  return (
    <>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 id="sales-title" className="text-base font-bold">Sales performance</h2>
      <label className="flex items-center gap-2 text-xs text-[var(--hype-muted)]">
        <span className="sr-only">Sales period</span>
        <select value={period} onChange={(event) => setPeriod(event.target.value)} className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-3 py-2 text-sm text-[var(--hype-text)]">
          <option value="week">Week</option>
          <option value="month">Month</option>
          <option value="half-year">Half year</option>
          <option value="year">1 year</option>
        </select>
      </label>
    </div>
    <p className="mt-5 text-3xl font-bold tracking-tight">KSh {total.toLocaleString()}</p>
    <p className="mt-2 text-xs text-[var(--hype-muted)]">{labels[period]} · Illustrative store revenue</p>
    {period === "month" && <p className="mt-1 text-xs text-[var(--hype-muted)]">Weeks 1–3 cover 7 days each; week 4 covers the remaining 9 days.</p>}
    <div
      className="mt-6 h-[240px] w-full md:h-[300px]"
      role="img"
      aria-label={`${labels[period]} illustrative store revenue, totaling KSh ${total.toLocaleString()}`}
    >
      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
        <AreaChart data={data} margin={{ left: 8, right: 10 }}>
          <defs>
            <linearGradient id="storeSalesGradient" x1="0" y1="0" x2="0" y2="1">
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
            minTickGap={24}
          />
          <YAxis
            width={62}
            stroke="var(--hype-muted)"
            tick={{ fill: "var(--hype-muted)", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(value: number) => `KSh ${value / 1000}K`}
          />
          <Tooltip
            contentStyle={tooltipStyle}
            itemStyle={{ color: "#FF71D7" }}
            formatter={(value) => [
              `KSh ${Number(value).toLocaleString()}`,
              "Revenue",
            ]}
          />
          <Area
            type="monotone"
            dataKey="sales"
            stroke="#FF71D7"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#storeSalesGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
    </>
  );
}

export function CampaignOrdersChart() {
  return (
    <div
      className="h-[180px] w-[180px] shrink-0"
      role="img"
      aria-label="42 orders: Move Together 18, Everyday Outdoors 15, Recovery Rituals 9"
    >
      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
        <PieChart>
          <Pie
            data={campaignOrders}
            innerRadius={50}
            outerRadius={75}
            paddingAngle={5}
            dataKey="value"
            stroke="none"
          >
            {campaignOrders.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip contentStyle={tooltipStyle} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
