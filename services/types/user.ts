// Consolidated account fields observed in the dashboard and profile screens.
// Optional fields include preview-only and currently unconnected features.
export type UserRole = "brand" | "creator" | "user" | "admin" | null;
export type PaymentProvider = "stripe" | "paystack" | null;
export type AccountStatus = "Active" | "Review" | "Suspended";
export type VerificationStatus = "Verified" | "Pending";

export interface AdminPermission {
  id?: string | number;
  key: string;
  name?: string;
  description?: string | null;
}

export interface UserActivity {
  time: string;
  description: string;
}

export interface BrandChannel {
  name: string;
  handle: string;
}

export interface NotificationPreferences {
  campaign_updates?: boolean;
  invitations_and_offers?: boolean;
  payment_updates?: boolean;
}

// The payout setup preview displays masked bank identifiers only.
export interface PayoutMethodPreview {
  country?: string;
  currency?: string;
  holder?: string;
  routing?: string;
  account?: string;
  type?: string;
}

export interface User {
  id: string;
  account_id: string;
  name: string;
  email: string;
  role: UserRole;
  bio?: string | null;
  phone?: string | null;
  image?: string;
  location?: string;
  email_verified_at?: string | null;
  created_at?: string;
  updated_at?: string;

  is_super_admin?: boolean;
  suspended_at?: string | null;
  admin_permissions?: AdminPermission[];
  two_factor_confirmed_at?: string | null;

  instagram?: string | null;
  youtube?: string | null;
  tiktok?: string | null;
  google_id?: string | null;
  tiktok_id?: string | null;
  twitter_id?: string | null;

  wallet_address?: string | null;
  eth_balance?: string | number;
  stripe_account_id?: string | null;
  stripe_onboarded?: boolean;
  paystack_recipient_code?: string | null;
  preferred_payment_provider?: PaymentProvider;
  provider_changed_at?: string | null;
  payout_method?: PayoutMethodPreview;
  notification_preferences?: NotificationPreferences;

  // Creator profile and audience details.
  niches?: string[];
  followers?: number;
  engagement?: number;
  audience?: string;

  // Brand profile details.
  website?: string;
  industry?: string;
  about?: string;
  tagline?: string;
  values?: string[];
  channels?: BrandChannel[];

  // Admin user detail fields and displayed aggregates.
  accountStatus?: AccountStatus;
  verification?: VerificationStatus;
  primaryChannel?: string;
  collaborations?: number;
  earnings?: number;
  disputes?: number;
  activity?: UserActivity[];
}
