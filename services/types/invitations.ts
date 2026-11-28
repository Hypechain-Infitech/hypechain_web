// Invitation screens currently use sample data and different dashboard views.
// Dates and creator-side fees below are formatted display strings.
export type BrandInvitationStatus = "Pending" | "Accepted";
export type CreatorInvitationStatus = "Pending" | "Responded" | "Expired";
export type InvitationResponse = "interested" | "declined";

/** Fields combined from the invitation list, detail, and creation screens. */
export interface Invitation {
  id: string;
  creator?: string;
  image?: string;
  brand?: string;
  campaign?: string;
  title?: string;
  category?: string;
  platform?: string;
  offer?: number;
  fee?: string;
  status?: BrandInvitationStatus | CreatorInvitationStatus;
  sent?: string;
  expiry?: string;
  message?: string;
  sender?: string;
  brief?: string;
  timeline?: string;
  rights?: string;
}

/** Brand invitation list and expanded details. */
export interface BrandInvitationPreview {
  id: string;
  creator: string;
  image: string;
  campaign: string;
  offer: number;
  status: BrandInvitationStatus;
  sent: string;
}

/** Creator invitation cards; status is selected by the surrounding tab. */
export interface CreatorInvitationPreview {
  id: string;
  brand: string;
  title: string;
  category: string;
  platform: string;
  fee: string;
  expiry: string;
  accent: "pink" | "green";
}

export interface InvitationBriefPreview {
  message: string;
  sender: string;
  brief: string;
  timeline: string;
  rights: string;
}

export interface InvitationStatusCount {
  label: CreatorInvitationStatus;
  count: number;
}

/** Values in the brand's currently unconnected invitation dialog. */
export interface InvitationForm {
  creator: string;
  campaign: string;
  message: string;
}

/** Creator directory's invitation relationship preview. */
export interface InvitedCreatorPreview {
  creatorId: string;
  status: "invited";
  campaign: string;
  detail: string;
}
