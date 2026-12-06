type UserRole = "brand" | "creator" | "user" | "admin" | null;
export type PaymentProvider = "stripe" | "paystack" | null;

export interface User {
  id: string;
  account_id: string; // # not in provided model
  name: string;
  email: string;
  role: UserRole;
  bio?: string | null;
  phone?: string | null;
  image?: string; // # not in provided model
  location?: string; // # not in provided model
  email_verified_at?: string | null; // # not in provided model
  otp?: string | null;
  otp_expires_at?: string | null;
  created_at?: string; // # not in provided model
  updated_at?: string; // # not in provided model

  is_super_admin?: boolean;
  suspended_at?: string | null;
  admin_permissions?: { key: string }[]; // # not in provided model
  two_factor_secret?: string | null;
  two_factor_confirmed_at?: string | null;

  instagram?: string | null;
  youtube?: string | null;
  tiktok?: string | null;
  google_id?: string | null;
  tiktok_id?: string | null;
  twitter_id?: string | null;

  wallet_address?: string | null;
  eth_balance?: string;
  withdrawal_pin?: string | null;
  stripe_account_id?: string | null;
  stripe_onboarded?: boolean;
  paystack_recipient_code?: string | null;
  preferred_payment_provider?: PaymentProvider;
  provider_changed_at?: string | null;
  //   payout_method?: PayoutMethodPreview; // # not in provided model
  //   notification_preferences?: NotificationPreferences; // # not in provided model

  // Creator profile and audience details.
  niches?: string[]; // # not in provided model
  followers?: number; // # not in provided model
  engagement?: number; // # not in provided model
  audience?: string; // # not in provided model

  // Brand profile details.
  website?: string; // # not in provided model
  industry?: string; // # not in provided model
  about?: string; // # not in provided model
  tagline?: string; // # not in provided model
  values?: string[]; // # not in provided model
  //   channels?: BrandChannel[]; // # not in provided model

  // Admin user detail fields and displayed aggregates.
  //   accountStatus?: AccountStatus; // # not in provided model
  //   verification?: VerificationStatus; // # not in provided model
  primaryChannel?: string; // # not in provided model
  collaborations?: number; // # not in provided model
  earnings?: number; // # not in provided model
  disputes?: number; // # not in provided model
  //   activity?: UserActivity[]; // # not in provided model
}


export interface AuthResponse {
  user: User;
  access_token: string;
  token_type: string;
}

// {
//     "access_token": "6|6ZSC7BQV715FILsJyJVy7LrFAYH8WXT0kOVxCTXd79e0a096",
//     "token_type": "Bearer",
//     "user": {
//         "id": 1,
//         "name": "Test Creator",
//         "email": "creator@test.com",
//         "email_verified_at": null,
//         "created_at": "2026-12-05T19:20:05.000000Z",
//         "updated_at": "2026-12-05T19:20:05.000000Z",
//         "role": "creator",
//         "wallet_address": "0x71C...976F",
//         "eth_balance": 2.9,
//         "phone": null,
//         "instagram": "@testcreator",
//         "youtube": null,
//         "tiktok": null,
//         "otp": null,
//         "otp_expires_at": null,
//         "stripe_account_id": null,
//         "paystack_recipient_code": null,
//         "stripe_onboarded": 0,
//         "bio": null,
//         "google_id": null,
//         "tiktok_id": null,
//         "twitter_id": null,
//         "preferred_payment_provider": null,
//         "provider_changed_at": null,
//         "two_factor_confirmed_at": null,
//         "is_super_admin": false,
//         "suspended_at": null
//     }
// }

// Consolidated account fields observed in the dashboard and profile screens.
// Optional fields include preview-only and currently unconnected features.
// export type AccountStatus = "Active" | "Review" | "Suspended";
// export type VerificationStatus = "Verified" | "Pending";

// export interface AdminPermission {
//   id?: string | number;
//   key: string;
//   name?: string;
//   description?: string | null;
// }

// export interface UserActivity {
//   time: string;
//   description: string;
// }

// export interface BrandChannel {
//   name: string;
//   handle: string;
// }

// export interface NotificationPreferences {
//   campaign_updates?: boolean;
//   invitations_and_offers?: boolean;
//   payment_updates?: boolean;
// }

// // The payout setup preview displays masked bank identifiers only.
// export interface PayoutMethodPreview {
//   country?: string;
//   currency?: string;
//   holder?: string;
//   routing?: string;
//   account?: string;
//   type?: string;
// }
