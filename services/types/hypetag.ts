/** Fields used by the creator HypeTag list and detail previews. */
export interface HypeTag {
  slug: string;
  brand: string;
  campaign: string;
  id: string;
  link: string;
  offerCode?: string;
  offerDescription?: string;
  destination?: string;
  attributionWindow?: string;
  trackingPolicy?: string;
  dataFreshness?: string;
}

// Status is a page filter; the sample HypeTag records do not store it.
export type HypeTagStatusFilter = "Active" | "Archived";

/** HypeTag-related fields on the separate campaign record. */
export interface CampaignHypeTagFields {
  hype_tag: string | null;
  hype_tag_on_chain: string | null;
  hype_tag_tx_hash: string | null;
}

/** Aggregate performance shown for assigned HypeTags, not per-tag data. */
export interface HypeTagPerformancePreview {
  period: string;
  updated: string;
  clicks: number;
  orders: number;
  conversion: string;
  sales: number;
  visitors: number;
  redemptions: number;
}
