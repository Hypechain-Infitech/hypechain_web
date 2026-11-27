// Illustrative earnings and payout information for the creator workspace preview.
export const earningsSummary = [
  { label: "Lifetime paid", value: "$8,600", note: "Completed payouts" },
  { label: "Scheduled", value: "$1,250", note: "Next payout 10 Nov" },
  { label: "Pending earnings", value: "$4,250", note: "Awaiting deliverable verification" },
  { label: "On hold", value: "$0", note: "No action needed" },
];

export const earningsTransactions = [
  { record: "PAY-261106-042", campaign: "Pace · City Miles", amount: "$1,250", status: "Scheduled · 10 Nov" },
  { record: "EARN-00841", campaign: "Aster · Everyday Rituals", amount: "$1,500", status: "Pending verification" },
  { record: "EARN-00822", campaign: "Forme · Move Together", amount: "$1,250", status: "Pending verification" },
  { record: "EARN-00813", campaign: "Kinfolk · At Home", amount: "$1,500", status: "Pending verification" },
  { record: "PAY-261021-018", campaign: "Loom · Layer Up", amount: "$1,750", status: "Paid · 21 Oct" },
];

export const payoutDetails = {
  record: "PAY-261106-042",
  campaign: "Pace / City Miles",
  status: "Scheduled",
  amount: "$1,250.00",
  adjustments: "$0.00",
  transferFee: "$0.00",
  method: "Bank transfer · Chase ending 4821",
  accountHolder: "Maya Chen",
  timeline: [
    { label: "11 Oct · Deliverables verified", complete: true },
    { label: "11 Oct · Earnings approved", complete: true },
    { label: "06 Nov · Payout scheduled", complete: true },
    { label: "10 Nov · Transfer expected", complete: false },
    { label: "Arrival · Typically 1–3 business days", complete: false },
  ],
};
