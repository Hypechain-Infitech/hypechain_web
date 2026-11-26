export const performanceData = {
  period: "8 Oct – 6 Nov 2026",
  updated: "6 Nov, 08:00 UTC",
  clicks: 8420,
  orders: 246,
  conversion: "2.92%",
  sales: 18420,
  visitors: 6980,
  redemptions: 310,
  // The screenshot gives totals but not daily figures; these heights illustrate the chart only.
  chart: [12, 15, 13, 19, 16, 20, 25, 24, 32, 26, 36, 33, 39, 43, 37, 45, 49, 46, 52, 54, 50, 58, 56, 62],
  campaigns: [
    { name: "Aster · Everyday Rituals", clicks: 0, orders: 0, sales: 0 },
    { name: "Forme · Move Together", clicks: 0, orders: 0, sales: 0 },
    { name: "Pace · City Miles", clicks: 8420, orders: 246, sales: 18420 },
  ],
} as const;

// Illustrative figures for the shorter periods; no live analytics are connected.
export const performancePeriods = {
  "30d": { ...performanceData, labels: ["8 Oct", "22 Oct", "6 Nov"], chartLabel: "Daily clicks · Illustrative trend" },
  "7d": { ...performanceData, period: "31 Oct – 6 Nov 2026", clicks: 3100, orders: 93, conversion: "3.00%", sales: 6950, visitors: 2600, redemptions: 120, chart: [24, 30, 28, 35, 39, 36, 45], labels: ["31 Oct", "3 Nov", "6 Nov"], chartLabel: "Daily clicks · Illustrative trend", campaigns: [{ name: "Aster · Everyday Rituals", clicks: 0, orders: 0, sales: 0 }, { name: "Forme · Move Together", clicks: 0, orders: 0, sales: 0 }, { name: "Pace · City Miles", clicks: 3100, orders: 93, sales: 6950 }] },
  "24h": { ...performanceData, period: "5–6 Nov 2026", clicks: 560, orders: 17, conversion: "3.04%", sales: 1250, visitors: 470, redemptions: 22, chart: [10, 14, 16, 25, 33, 28, 39, 45], labels: ["08:00", "20:00", "08:00"], chartLabel: "Clicks over 24 hours · Illustrative trend", campaigns: [{ name: "Aster · Everyday Rituals", clicks: 0, orders: 0, sales: 0 }, { name: "Forme · Move Together", clicks: 0, orders: 0, sales: 0 }, { name: "Pace · City Miles", clicks: 560, orders: 17, sales: 1250 }] },
} as const;
