
import FinanceEarningDetails from "@/features/brand/pages/FinanceEarningDetails";
import { payoutDetails as payout } from "@/features/creator/data/earnings";

export default function EarningDetails() {
  return <FinanceEarningDetails payout={payout} />;
}
