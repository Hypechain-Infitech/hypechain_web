// Illustrative finance data for the brand workspace preview.
export const financeSummary = [
  { label: "Available balance", value: "$24,800", note: "Ready for your next campaign" },
  { label: "Committed to campaigns", value: "$30,000", note: "Across 8 active campaigns" },
  { label: "Creator spend", value: "$20,000", note: "Paid during this reporting period" },
];

export const campaignBudgets = [
  { id: "everyday-rituals", name: "Everyday Rituals", spent: 8400, total: 12000, fundedEth: 0 },
  { id: "move-together", name: "Move Together", spent: 7200, total: 10000, fundedEth: 0 },
  { id: "at-home-with-aster", name: "At Home with Aster", spent: 4400, total: 8000, fundedEth: 0 },
];

export const financeTransactions = [
  { id: "maya", campaignId: "everyday-rituals", transaction: "Creator payment · Maya Chen", campaign: "Everyday Rituals", date: "Nov 12, 2026", status: "Paid", amount: -650, type: "Payments" },
  { id: "deposit", campaignId: null, transaction: "Wallet deposit", campaign: "Bank transfer", date: "Nov 10, 2026", status: "Completed", amount: 10000, type: "Deposits" },
  { id: "alex", campaignId: "move-together", transaction: "Creator payment · Alex Morgan", campaign: "Move Together", date: "Nov 09, 2026", status: "Paid", amount: -550, type: "Payments" },
] as const;
