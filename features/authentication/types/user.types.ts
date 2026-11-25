export type UserRole = "brand" | "creator" | "user" | "admin" | null;

export type PaymentProvider = "stripe" | "paystack" | null;

export interface AdminPermission {
  id?: string | number;
  key: string;
  name?: string;
  description?: string | null;
}

export interface User {
  // Identity
  id: string;
  name: string;
  email: string;
  role: UserRole;

  // Profile
  bio?: string | null;
  phone?: string | null;
  email_verified_at?: string | null;

  // Account status
  is_super_admin?: boolean;
  suspended_at?: string | null;

  // Admin permissions
  admin_permissions?: AdminPermission[];

  // Wallet
  wallet_address?: string | null;
  eth_balance?: string | number;

  // Social media handles
  instagram?: string | null;
  youtube?: string | null;
  tiktok?: string | null;

  // OAuth identifiers (internal; avoid exposing publicly)
  google_id?: string | null;
  tiktok_id?: string | null;
  twitter_id?: string | null;

  // Payment accounts
  stripe_account_id?: string | null;
  stripe_onboarded?: boolean;
  paystack_recipient_code?: string | null;

  // Payment preferences
  preferred_payment_provider?: PaymentProvider;
  provider_changed_at?: string | null;

  // Two-factor authentication status
  two_factor_confirmed_at?: string | null;

  // Timestamps
  created_at?: string;
  updated_at?: string;
}