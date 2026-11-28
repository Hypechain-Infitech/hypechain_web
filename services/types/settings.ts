// Settings screens currently use preview values and do not persist changes.
export interface AdminGeneralSettings {
  platformName: string;
  supportEmail: string;
  currency: string;
  timezone: string;
}

export type AdminSettingsSection =
  | "General"
  | "Fees & payments"
  | "Verification policy"
  | "Roles & permissions"
  | "Notifications"
  | "Security & sessions";

export interface AdminSettingItemPreview {
  label: string;
  detail: string;
  value: string;
}

export interface AdminSettingSectionPreview {
  description: string;
  items: readonly AdminSettingItemPreview[];
}

export type AdminSettingSectionsPreview = Record<
  Exclude<AdminSettingsSection, "General">,
  AdminSettingSectionPreview
>;

export interface AdminSafeguardPreview extends AdminSettingItemPreview {
  tone: "positive" | "warning";
}

export interface AdminGeneralSettingField {
  key: keyof AdminGeneralSettings;
  label: string;
  detail: string;
  type?: string;
}

export type CreatorPreferenceKey = "campaign" | "payout" | "eligible" | "product";
export type CreatorNotificationPreferences = Record<CreatorPreferenceKey, boolean>;

export interface CreatorSettingsPreview {
  preferences: CreatorNotificationPreferences;
  timezone: string;
  currency: string;
}

export interface CreatorPreferenceOption {
  key: CreatorPreferenceKey;
  title: string;
  description: string;
}

export type CreatorSettingsDetailSection = "notifications" | "security";

// The separate notifications subpage is unconnected and uses these fields.
export type { NotificationPreferences } from "./user";
export type { PaymentProvider } from "./user";
