export const disputeStats = [
  { label: "Open disputes", value: "12", detail: "5 awaiting first response", tone: "text-[var(--hype-muted)]" },
  { label: "High priority", value: "3", detail: "Response due within 24 hours", tone: "text-red-400" },
  { label: "Funds under review", value: "$6,750", detail: "Held until a case is resolved", tone: "text-[var(--hype-muted)]" },
  { label: "Avg. resolution time", value: "2.4 days", detail: "0.6 days faster this month", tone: "text-[var(--hype-green)]" },
];

export const paymentDispute = {
  reference: "DS-0128", subject: "Payment mismatch", parties: "Jordan Ellis / Forme", priority: "High", assignee: "Alex Morgan", status: "Escalated",
  fullParties: "Jordan Ellis / Forme Athletics", campaign: "Move Together", amount: "$500.00 USD · Funds held", opened: "14 Nov 2026 · 14:20 UTC", responseDue: "16 Nov 2026 · 14:20 UTC",
  summary: "Creator reports a $500 difference from the agreed fee.",
  claim: "Jordan Ellis states that a $500 content usage extension was agreed but not included in the scheduled payout. Forme has been asked to confirm the additional usage terms before funds are released.",
  evidence: [
    { name: "Signed agreement.pdf", detail: "Uploaded by Jordan · 14 Nov" },
    { name: "Usage extension thread.pdf", detail: "Uploaded by Jordan · 15 Nov" },
  ],
  timeline: [
    { time: "15 Nov · 09:56", title: "Case escalated to finance review", detail: "Alex Morgan · Additional payment terms need review" },
    { time: "15 Nov · 08:35", title: "Additional evidence received", detail: "Creator uploaded the usage extension conversation" },
    { time: "14 Nov · 15:10", title: "Funds placed on hold", detail: "Disputed amount: $500.00 · Parties notified" },
    { time: "14 Nov · 14:20", title: "Dispute opened by Jordan Ellis", detail: "Reason: Payment differs from agreed terms" },
  ],
};

export const disputes = [
  paymentDispute,
  { reference: "DS-0127", subject: "Content usage", parties: "Zoe Martin / Urban", priority: "High", assignee: "Sam Rivera", status: "Review" },
  { reference: "DS-0126", subject: "Missed deadline", parties: "Sofia Reyes / Kinfolk", priority: "High", assignee: "Alex Morgan", status: "Review" },
  { reference: "DS-0125", subject: "Brief changes", parties: "Ella Park / Muse", priority: "Medium", assignee: "Sam Rivera", status: "Pending" },
  { reference: "DS-0124", subject: "Approval delay", parties: "Liam Brooks / Sunday", priority: "Medium", assignee: "Taylor Lee", status: "Pending" },
  { reference: "DS-0123", subject: "Deliverable scope", parties: "Noah Williams / Aster", priority: "Low", assignee: "Taylor Lee", status: "Review" },
  { reference: "DS-0122", subject: "Cancellation fee", parties: "Ava Scott / Forme", priority: "Medium", assignee: "Alex Morgan", status: "Review" },
];
