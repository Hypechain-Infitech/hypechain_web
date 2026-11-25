export type Period = "24h" | "7d" | "30d" | "All";

export const overviewData = {
  nextStep: {
    campaign: "Aster",
    title: "A small revision. A big next step.",
    description: "Morning ritual reel · Version 2 needs changes by 8 Nov.",
  },
  radar: [
    { date: "08 Nov", detail: "Aster · Revision due" },
    { date: "10 Nov", detail: "$1,250 payout scheduled" },
    { date: "12 Nov", detail: "Forme · First draft due" },
  ],
  periods: {
    "24h": { reach: 2840, engagement: 346, sales: 12, earnings: 148, chart: [120, 190, 160, 270, 230, 360, 420], labels: ["12am", "4am", "8am", "12pm", "4pm", "8pm", "Now"] },
    "7d": { reach: 19400, engagement: 2540, sales: 81, earnings: 940, chart: [1800, 2200, 1950, 2600, 2400, 3100, 3400], labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] },
    "30d": { reach: 86500, engagement: 12800, sales: 342, earnings: 4280, chart: [7200, 9800, 8800, 12500, 11600, 15400, 19000], labels: ["Week 1", "", "Week 2", "", "Week 3", "", "Week 4"] },
    "All": { reach: 254000, engagement: 38600, sales: 1028, earnings: 129500, chart: [16000, 23000, 31000, 28000, 42000, 51000, 63000], labels: ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"] },
  },
  sources: [
    { name: "Instagram", value: 45, color: "#ff69ad" },
    { name: "TikTok", value: 30, color: "#8b5cf6" },
    { name: "YouTube", value: 15, color: "#4285f4" },
    { name: "Other", value: 10, color: "#51e08a" },
  ],
  campaigns: [
    { name: "Summer Essentials", reach: "32.4k", engagement: "4.8k", earnings: "$1,450", status: "Active" },
    { name: "Everyday Wellness", reach: "24.1k", engagement: "3.2k", earnings: "$980", status: "Active" },
    { name: "The Weekend Edit", reach: "18.7k", engagement: "2.6k", earnings: "$750", status: "Completed" },
  ],
} as const;
