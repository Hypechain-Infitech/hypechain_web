import { financeTransactions } from "@/features/brand/data/finances";
﻿
import FinanceEarningDetails from "@/features/brand/pages/FinanceEarningDetails";
import { payoutDetails as payout } from "@/features/creator/data/earnings";

export function generateStaticParams() { return financeTransactions.map((item) => ({ id: item.id })); }

export default function EarningDetails() {
  return <FinanceEarningDetails payout={payout} />;
}
