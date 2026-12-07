import type { User } from "./user";

// The core campaign shape follows the existing brand campaign data model.
export type CampaignPaymentType = "FIXED" | "PERFORMANCE" | "HYBRID";
export type CampaignPlatform = "INSTAGRAM" | "TIKTOK" | "YOUTUBE";
export type CampaignObjective = "BRAND_AWARENESS";
export type CampaignContentType = "VIDEO" | "STORY";
export type CampaignStatus =
  | "DRAFT"
  | "PENDING"
  | "ACTIVE"
  | "COMPLETED"
  | "CANCELLED"
  | "PAUSED";

  // did i make changes 
export interface CampaignDeliverable {
  title: string;
  description: string;
  content_type: CampaignContentType;
  quantity: number;
  platforms: CampaignPlatform[];
  is_required: boolean;
}

// The create screen has its own free-text deliverable form shape.
export interface CampaignDeliverableForm {
  title: string;
  description: string;
  quantity: number;
  platform: string;
  required: boolean;
}

export interface CampaignTargeting {
  niches: string[];
  locations: string[];
  age_range: { min: number; max: number };
}

export interface CampaignRequirements {
  hashtags: string[];
  brand_mentions_required: boolean;
  content_guidelines: string[];
}

export interface CampaignCategory {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface CampaignApplication {
  id: number;
  campaign_id: number;
  reach: number;
  engagement: number;
  created_at?: string;
  updated_at?: string;
}

export interface Campaign {
  id: number;
  campaign_id: string;
  reference: string;
  brand_id: number;
  name: string;
  description: string | null;
  objective?: CampaignObjective | null;
  headline?: string;
  objectives?: string[];
  creator_instructions?: string[];
  creative_direction?: string;
  key_message?: string;
  content_restrictions?: string[];
  platforms?: CampaignPlatform[];
  deliverables?: CampaignDeliverable[];
  targeting?: CampaignTargeting;
  requirements?: CampaignRequirements;
  payment_type: CampaignPaymentType;
  category: string | null;
  category_id: number | null;
  category_relation?: CampaignCategory | null;
  target_niche: string | null;
  target_influencer_count: number;
  required_followers: number | null;
  tags: string[] | null;
  currency: string;
  budget_eth: number;
  funded_eth: number;
  earnings_eth: number;
  deadline: string | null;
  launch_at: string | null;
  ends_at: string | null;
  is_launched: boolean;
  status: CampaignStatus;
  hype_tag: string | null;
  hype_tag_on_chain: string | null;
  hype_tag_tx_hash: string | null;
  brand?: User | null;
  applications?: CampaignApplication[];
  created_at: string;
  updated_at: string;
}

export interface CampaignResponse {
  data: Campaign;
  message?: string;
}

export interface CampaignListResponse {
  data: Campaign[];
  message?: string;
  meta?: { current_page: number; last_page: number; per_page: number; total: number };
}

export interface CampaignStats {
  total_reach: number;
  total_engagement: number;
}

// Dashboard-only projections, including sample or formatted display values.
export type CampaignPreview = Campaign & {
  platforms: CampaignPlatform[];
  usedPercent: number;
};

export type CampaignDraftPreview = Pick<Campaign, "name" | "status"> & {
  progress: string;
  edited: string;
};

export interface AdminCampaignCollaborationPreview {
  creator: string;
  deliverable: string;
  due: string;
  status: string;
}

export interface AdminCampaignPreview {
  name: string;
  brand: string;
  budget: string;
  creators: number;
  status: "Active" | "Review" | "Pending" | "Completed";
  reference?: string;
  policy?: string;
  dates?: string;
  brandOwner?: string;
  channels?: string;
  assignedAdmin?: string;
  lastUpdated?: string;
  overview?: string;
  deliverables?: number;
  brief?: string[];
  onTrack?: number;
  awaitingReview?: number;
  collaborations?: AdminCampaignCollaborationPreview[];
}

export interface CampaignBudgetPreview {
  id: string;
  name: string;
  spent: number;
  total: number;
}

export interface CampaignAnalyticsPreview {
  name: string;
  spend: number;
  revenue: number;
  conversions: number;
  roas: string;
}

export type BrandCampaignApplicationStatus = "Needs review" | "Shortlisted" | "Accepted" | "Declined";
export interface BrandCampaignApplicationPreview {
  id: string;
  name: string;
  handle: string;
  image: string;
  campaign: string;
  followers: string;
  engagement: string;
  match: number;
  status: BrandCampaignApplicationStatus;
  location?: string;
  note?: string;
  fee?: string;
  audience?: string;
}

export interface CampaignApplicationForm {
  pitch: string;
  approach: string;
  workUrl: string;
  agreed: boolean;
}

export interface CreatorCampaignApplicationPreview {
  id: string;
  campaign: string;
  submitted: string;
  compensation: string;
  status: string;
  filter: "Offered" | "In review" | "Draft" | "Closed";
}

export interface CampaignApplicationDetailPreview {
  reference: string;
  submitted: string;
  why: string;
  approach: string;
  work: string;
  timeline: readonly { date: string; status: string; description: string }[];
}
