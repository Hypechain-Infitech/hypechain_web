// Shared analytics shapes are re-exported to keep performance and analytics
// consumers aligned. Values reflect the dashboards' illustrative preview data.
export type {
  BrandCampaignAnalytics,
  BrandOverviewPerformance,
  CreatorCampaignPerformance,
  CreatorOverviewPerformance,
  CreatorOverviewPeriod,
  CreatorPerformance,
  CreatorPerformancePeriod,
  CreatorPerformancePeriodData,
  CreatorPerformancePeriods,
  PerformanceFunnelStage,
} from "./analytics";

export interface PerformanceMetricPreview {
  label: string;
  value: string;
  note: string;
}

export interface BrandCreatorPerformanceMetricPreview {
  label: string;
  value: string;
  hint: string;
}

export interface PerformanceSourcePreview {
  name: string;
  value: number;
  color: string;
}

export interface BrandReachChartPoint {
  name: string;
  reach: number;
}

export interface CreatorOverviewCampaignPreview {
  name: string;
  reach: string;
  engagement: string;
  earnings: string;
  status: string;
}

export interface BrandOverviewCampaignPreview {
  name: string;
  reach: string;
  spend: string;
  roi: string;
  status: string;
}

/** Contract selection used by the brand creator performance screen. */
export interface PerformanceContractPreview {
  campaign: string;
  status: "active" | "terminated";
}
