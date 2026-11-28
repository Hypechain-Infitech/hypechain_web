// Analytics currently uses sample data; formatted values and chart heights are
// presentation data rather than a live analytics API contract.
export interface AdminAnalyticsMetric {
  label: string;
  value: string;
  detail: string;
  positive: boolean;
}

export interface AcquisitionChartPoint {
  month: string;
  height: number;
}

export interface AccountDistribution {
  label: string;
  count: string;
  share: string;
  percent: number;
}

export interface MarketplaceConversionStage {
  label: string;
  count: string;
  share: string;
}

export interface CampaignCategoryAnalytics {
  name: string;
  gmv: string;
  share: string;
}

export interface AdminAnalytics {
  metrics: readonly AdminAnalyticsMetric[];
  acquisition: readonly AcquisitionChartPoint[];
  accounts: readonly AccountDistribution[];
  conversion: readonly MarketplaceConversionStage[];
  categories: readonly CampaignCategoryAnalytics[];
}

export interface BrandAnalyticsMetric {
  label: string;
  value: string;
  change: string;
}

export interface BrandAnalyticsFunnelStage {
  label: string;
  display: string;
  value: number;
}

export interface BrandCampaignAnalytics {
  name: string;
  spend: number;
  revenue: number;
  conversions: number;
  roas: string;
}

export interface BrandAnalytics {
  metrics: readonly BrandAnalyticsMetric[];
  funnel: readonly BrandAnalyticsFunnelStage[];
  campaigns: readonly BrandCampaignAnalytics[];
}

export type CreatorPerformancePeriod = "24h" | "7d" | "30d";

export interface CreatorCampaignPerformance {
  name: string;
  clicks: number;
  orders: number;
  sales: number;
}

export interface CreatorPerformance {
  period: string;
  updated: string;
  clicks: number;
  orders: number;
  conversion: string;
  sales: number;
  visitors: number;
  redemptions: number;
  chart: readonly number[];
  campaigns: readonly CreatorCampaignPerformance[];
}

export interface CreatorPerformancePeriodData extends CreatorPerformance {
  labels: readonly string[];
  chartLabel: string;
}

export type CreatorPerformancePeriods = Record<CreatorPerformancePeriod, CreatorPerformancePeriodData>;

export interface PerformanceFunnelStage {
  label: string;
  value: number;
}

// The creator overview uses a separate reporting period and metric set.
export type CreatorOverviewPeriod = CreatorPerformancePeriod | "All";
export interface CreatorOverviewPerformance {
  reach: number;
  engagement: number;
  sales: number;
  earnings: number;
  chart: readonly number[];
  labels: readonly string[];
}

export interface BrandOverviewPerformance {
  reach: string;
  engagement: string;
  sales: string;
  spend: string;
}
