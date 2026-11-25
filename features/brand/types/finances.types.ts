

export interface FinanceTransaction {
  user_id: string | number;
  type: "credit" | "debit";
  method: string;
  amount_eth: string | number | null;
  amount_fiat: string | number | null;
  currency: string | null;
  wallet_address: string | null;
  phone_number: string | null;
  bank_account: string | null;
  network: string | null;
  tx_hash: string | null;
  status: "pending" | "processing" | "completed" | "failed";
  reference: string | null;
  provider: string | null;
  provider_reference: string | null;
  notes: string | null;
}
