export type FinanceTransactionType = "credit" | "debit";
export type FinanceTransactionStatus = "pending" | "processing" | "completed" | "failed";

/** Existing transaction model used in the brand creator workspace. */
export interface FinanceTransaction {
  user_id: string | number;
  type: FinanceTransactionType;
  method: string;
  amount_eth: string | number | null;
  amount_fiat: string | number | null;
  currency: string | null;
  wallet_address: string | null;
  phone_number: string | null;
  bank_account: string | null;
  network: string | null;
  tx_hash: string | null;
  status: FinanceTransactionStatus;
  reference: string | null;
  provider: string | null;
  provider_reference: string | null;
  notes: string | null;
}

// The remaining models describe illustrative dashboard data. Dates, amounts,
// and statuses may be formatted for display rather than normalized values.
export interface FinanceSummaryPreview {
  label: string;
  value: string;
  note: string;
}

export interface AdminFinanceStatPreview {
  label: string;
  value: string;
  detail: string;
  tone: string;
}

export interface CampaignBudgetPreview {
  id: string;
  name: string;
  spent: number;
  total: number;
}

export type BrandFinanceTransactionType = "Payments" | "Deposits";
export type BrandFinanceFilter = "All transactions" | BrandFinanceTransactionType;
export interface BrandFinanceTransactionPreview {
  id: string;
  campaignId: string | null;
  transaction: string;
  campaign: string;
  date: string;
  status: string;
  amount: number;
  type: BrandFinanceTransactionType;
}

export interface AdminFinanceTransactionPreview {
  reference: string;
  account: string;
  type: string;
  amount: string;
  date: string;
  status: string;
}

export interface PayoutBreakdownItem {
  description: string;
  reference: string;
  amount: string;
}

export interface PayoutHistoryItem {
  time: string;
  title: string;
  detail: string;
}

export interface AdminPayoutDetailsPreview extends AdminFinanceTransactionPreview {
  recipientId: string;
  method: string;
  paymentDate: string;
  providerReference: string;
  reviewedBy: string;
  breakdown: readonly PayoutBreakdownItem[];
  history: readonly PayoutHistoryItem[];
}

export interface CreatorEarningsTransactionPreview {
  record: string;
  campaign: string;
  amount: string;
  status: string;
}

export interface PayoutTimelineItem {
  label: string;
  complete: boolean;
}

export interface CreatorPayoutDetailsPreview extends CreatorEarningsTransactionPreview {
  adjustments: string;
  transferFee: string;
  method: string;
  accountHolder: string;
  timeline: readonly PayoutTimelineItem[];
}

// The setup page shows masked sample bank details only.
export type { PayoutMethodPreview, PaymentProvider } from "./user";

/** Local value from the unconnected USD funding form. */
export interface AddFundsForm {
  amount: string;
}
