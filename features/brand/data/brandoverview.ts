export type Period = "24h" | "7d" | "30d" | "All";

export const brandOverview = {
  attention: [
    { title: "6 submissions ready", description: "Review creator content", action: "Review", href: "/brand/studio" },
    { title: "18 new applications", description: "Find your next brand advocates", action: "View", href: "/brand/applications" },
    { title: "3 payments upcoming", description: "$2,450 due this week", action: "Manage", href: "/brand/finances" },
  ],
  stats: { reach: "1.2M", engagement: "84.6K", sales: "2,430", spend: "$18,450" },
  chart: {
    "24h": [{ name: "12am", reach: 1200 }, { name: "4am", reach: 1800 }, { name: "8am", reach: 2600 }, { name: "12pm", reach: 4200 }, { name: "4pm", reach: 3700 }, { name: "8pm", reach: 5100 }],
    "7d": [{ name: "Mon", reach: 42000 }, { name: "Tue", reach: 54000 }, { name: "Wed", reach: 49000 }, { name: "Thu", reach: 68000 }, { name: "Fri", reach: 63000 }, { name: "Sat", reach: 81000 }, { name: "Sun", reach: 92000 }],
    "30d": [{ name: "Week 1", reach: 180000 }, { name: "Week 2", reach: 220000 }, { name: "Week 3", reach: 260000 }, { name: "Week 4", reach: 310000 }],
    "All": [{ name: "Jun", reach: 260000 }, { name: "Jul", reach: 340000 }, { name: "Aug", reach: 410000 }, { name: "Sep", reach: 480000 }, { name: "Oct", reach: 620000 }, { name: "Nov", reach: 710000 }],
  },
  platforms: [{ name: "Instagram", value: 1040, color: "#ff69ad" }, { name: "TikTok", value: 820, color: "#8b5cf6" }, { name: "YouTube", value: 360, color: "#4285f4" }, { name: "Other", value: 210, color: "#51e08a" }],
  campaigns: [{ name: "Summer Essentials", reach: "425K", spend: "$6,200", roi: "+145%", status: "Active" }, { name: "Everyday Wellness", reach: "312K", spend: "$4,800", roi: "+98%", status: "Active" }, { name: "The Weekend Edit", reach: "180K", spend: "$3,200", roi: "+72%", status: "Pending" }],
} as const;
