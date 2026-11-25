import { User } from "@/features/authentication/types/user.types";

export type CampaignPaymentType = "FIXED" | "PERFORMANCE" | "HYBRID";

export type CampaignPlatform = "INSTAGRAM" | "TIKTOK" | "YOUTUBE";
export type CampaignObjective = "BRAND_AWARENESS";
export type CampaignContentType = "VIDEO" | "STORY";

export interface CampaignDeliverable {
  title: string;
  description: string;
  content_type: CampaignContentType;
  quantity: number;
  platforms: CampaignPlatform[];
  is_required: boolean;
}

export type CampaignStatus =
  | "DRAFT"
  | "PENDING"
  | "ACTIVE"
  | "COMPLETED"
  | "CANCELLED"
  | "PAUSED";

export interface Campaign {
  // Identity
  id: number;
  brand_id: number;

  // Basic information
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
  targeting?: { niches: string[]; locations: string[]; age_range: { min: number; max: number } };
  requirements?: { hashtags: string[]; brand_mentions_required: boolean; content_guidelines: string[] };

  // Classification
  payment_type: CampaignPaymentType;
  category: string | null;
  category_id: number | null;
  category_relation?: CampaignCategory | null;

  // Targeting
  target_niche: string | null;
  target_influencer_count: number;
  required_followers: number | null;
  tags: string[] | null;

  // Financial information
  currency: string;
  budget_eth: number;
  funded_eth: number;
  earnings_eth: number;

  // Scheduling
  deadline: string | null;
  launch_at: string | null;
  ends_at: string | null;
  is_launched: boolean;

  // Status
  status: CampaignStatus;

  // Blockchain information
  hype_tag: string | null;
  hype_tag_on_chain: string | null;
  hype_tag_tx_hash: string | null;

  // Relationships
  brand?: User | null;
  applications?: CampaignApplication[];

  // Timestamps
  created_at: string;
  updated_at: string;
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

// API response types
export interface CampaignResponse {
  data: Campaign;
  message?: string;
}

export interface CampaignListResponse {
  data: Campaign[];
  message?: string;
  meta?: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

// Campaign statistics
export interface CampaignStats {
  total_reach: number;
  total_engagement: number;
}
