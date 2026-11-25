export const adminOverview = {
  metrics: [
    { label: "Total users", value: "12,840", detail: "+8.2% vs previous 30 days", tone: "positive" },
    { label: "Active campaigns", value: "248", detail: "32 launched this month", tone: "muted" },
    { label: "Platform revenue", value: "$48,620", detail: "+12.6% vs previous 30 days", tone: "positive" },
    { label: "Needs attention", value: "37", detail: "18 verifications · 12 disputes · 7 payouts", tone: "warning" },
  ],
  activity: [{ month: "Jun", value: 210 }, { month: "Jul", value: 275 }, { month: "Aug", value: 330 }, { month: "Sep", value: 420 }, { month: "Oct", value: 510 }, { month: "Nov", value: 620 }],
  queue: [
    { title: "18 verification requests", detail: "Oldest request: 2 days", action: "Review queue", href: "/admin/verfications" },
    { title: "12 open disputes", detail: "3 high priority", action: "Open cases", href: "/admin/disputes" },
    { title: "7 payouts on hold", detail: "Total held: $8,450", action: "Review payouts", href: "/admin/finances" },
  ],
  events: [
    { event: "Campaign approved", reference: "Aster · Everyday Rituals", time: "10:42 UTC", outcome: "Approved" },
    { event: "Identity review completed", reference: "Maya Chen · Creator", time: "10:28 UTC", outcome: "Verified" },
    { event: "Payout released", reference: "Kinfolk · PAY-0842", time: "10:15 UTC", outcome: "Paid" },
    { event: "Dispute escalated", reference: "DS-0128 · Forme", time: "09:56 UTC", outcome: "Escalated" },
  ],
} as const;
