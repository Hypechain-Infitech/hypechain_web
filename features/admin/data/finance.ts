export const financeStats = [
  { label: "Gross transaction volume", value: "$486,200", detail: "Last 30 days · all transactions", tone: "text-[var(--hype-muted)]" },
  { label: "Platform revenue", value: "$48,620", detail: "10% effective platform fee", tone: "text-[var(--hype-muted)]" },
  { label: "Available for payout", value: "$72,350", detail: "128 approved creator payouts", tone: "text-[var(--hype-muted)]" },
  { label: "Held payouts", value: "$8,450", detail: "7 payouts need review", tone: "text-[var(--hype-amber)]" },
];

export const samplePayout = {
  reference: "PAY-0842", account: "Maya Chen", type: "Creator payout", amount: "$1,250.00", date: "12 Nov 2026", status: "Paid",
  recipientId: "USR-10482", method: "Bank transfer · ending 4821", paymentDate: "12 Nov 2026 · 11:30 UTC", providerReference: "tr_0842_hc_1126", reviewedBy: "Alex Morgan",
  breakdown: [
    { description: "Approved creator earnings", reference: "EARN-0842", amount: "$1,250.00" },
    { description: "Payout processing fee", reference: "Covered by platform", amount: "$0.00" },
    { description: "Net paid to creator", reference: "Bank transfer", amount: "$1,250.00" },
  ],
  history: [
    { time: "12 Nov · 11:30", title: "Payout completed", detail: "Bank confirmed settlement · $1,250.00 USD" },
    { time: "12 Nov · 09:14", title: "Transfer submitted", detail: "Provider accepted transfer · tr_0842_hc_1126" },
    { time: "11 Nov · 16:05", title: "Payout approved", detail: "Alex Morgan · Identity and payment checks passed" },
    { time: "11 Nov · 14:42", title: "Payout created", detail: "Approved earnings added to payout batch" },
  ],
};

export const transactions = [
  samplePayout,
  { reference: "TXN-2184", account: "Aster", type: "Campaign funding", amount: "$24,000.00", date: "12 Nov 2026", status: "Completed" },
  { reference: "PAY-0843", account: "Sofia Reyes", type: "Creator payout", amount: "$850.00", date: "13 Nov 2026", status: "Held" },
  { reference: "FEE-2184", account: "Aster", type: "Platform fee", amount: "$2,400.00", date: "13 Nov 2026", status: "Completed" },
  { reference: "PAY-0844", account: "Jordan Ellis", type: "Creator payout", amount: "$1,600.00", date: "14 Nov 2026", status: "Pending" },
  { reference: "REF-0128", account: "Forme", type: "Refund", amount: "$500.00", date: "14 Nov 2026", status: "Review" },
  { reference: "PAY-0845", account: "Liam Brooks", type: "Creator payout", amount: "$975.00", date: "15 Nov 2026", status: "Failed" },
];
