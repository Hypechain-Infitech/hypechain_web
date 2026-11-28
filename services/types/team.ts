import type { BrandChannel } from "./user";

// The brand team and organization pages are placeholders. These types cover
// the related profile and team contact information currently shown elsewhere.
export interface BrandOrganizationProfilePreview {
  name: string;
  website: string;
  industry: string;
  location: string;
  about: string;
  tagline: string;
  values: string[];
  channels: BrandChannel[];
}

/** Formatted team contact fields from the collaboration overview. */
export interface CollaborationTeamPreview {
  team: string;
  teamDetail: string;
}

/** Formatted contact field from the collaboration conversation. */
export interface CollaborationTeamConversationPreview {
  contact: string;
}

export type { AdminPermission } from "./user";
