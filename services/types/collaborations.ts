import type { CampaignPreview } from "./campaigns";
import type { User } from "./user";

// Dashboard records are previews; dates, fees, and statuses are display values.
export type CollaborationCategory = "Active" | "Completed" | "Cancelled";
export type AdminCollaborationStatus = "Active" | "Review" | "Overdue" | "Completed" | "Disputed";
export type CollaborationContractStatus = "active" | "terminated";

export interface Collaboration {
  id: string;
  campaignId: number;
  brand: string;
  title: string;
  campaign: CampaignPreview;
  status: string;
  approved: number;
  total: number;
  deadline: string;
  fee: string;
  category: CollaborationCategory;
}

export interface CollaborationCreator extends User {
  niches: string[];
  followers: number;
  engagement: number;
  location: string;
  match: number;
}

export interface BrandCollaborationPreview {
  id: string;
  creator: CollaborationCreator;
  campaign: CampaignPreview;
  status: string;
}

export interface CollaborationContractPreview {
  creatorId: string;
  campaign: string;
  status: CollaborationContractStatus;
}

export interface CollaborationActivity {
  time: string;
  title: string;
  detail: string;
}

export interface CollaborationDeliverablePreview {
  name: string;
  due: string;
  version: string;
  status: string;
}

export interface CreatorCollaborationDeliverablePreview {
  title: string;
  due: string;
  version: string;
  status: string;
  nextStep: string;
}

export interface CollaborationDetailsPreview {
  creator: string;
  brand: string;
  campaign: string;
  reference: string;
  campaignReference: string;
  status: string;
  funding: string;
  handle: string;
  brandContact: string;
  fee: string;
  deadline: string;
  assignedAdmin: string;
  accepted: string;
  usageRights: string;
  deliverables: CollaborationDeliverablePreview[];
  activity: CollaborationActivity[];
}

export interface AdminCollaborationPreview {
  creator: string;
  brand: string;
  campaign: string;
  due: string;
  deliverable: string;
  status: AdminCollaborationStatus;
  reference?: string;
  campaignReference?: string;
  funding?: string;
  handle?: string;
  brandContact?: string;
  fee?: string;
  deadline?: string;
  assignedAdmin?: string;
  accepted?: string;
  usageRights?: string;
  deliverables?: CollaborationDeliverablePreview[];
  activity?: CollaborationActivity[];
}

export interface CollaborationOverviewPreview {
  nextStep: string;
  nextStepDetail: string;
  team: string;
  teamDetail: string;
  deliverables: readonly CreatorCollaborationDeliverablePreview[];
}

export interface CollaborationBriefPreview {
  title: string;
  version: string;
  sections: readonly { title: string; body: string }[];
  resources: readonly { name: string; detail: string }[];
}

export interface CollaborationMessagePreview {
  id: string;
  sender: string;
  date: string;
  body: string;
  outgoing: boolean;
}

export interface CollaborationConversationPreview {
  contact: string;
  messages: readonly CollaborationMessagePreview[];
}

export interface CollaborationPerformancePreview {
  name: string;
  clicks: number;
  orders: number;
  sales: number;
}

export type SubmissionStatus = "Awaiting review" | "Changes requested" | "Approved";
export type SubmissionMediaType = "video" | "image" | "carousel";
export interface SubmissionMedia {
  type: SubmissionMediaType;
  urls: string[];
}

export interface SubmissionVersionPreview {
  media?: SubmissionMedia;
  version: string;
  submitted: string;
  status: SubmissionStatus;
  note?: string;
  checklist?: string[];
  duration?: string;
}

export interface CollaborationSubmissionPreview extends SubmissionVersionPreview {
  id: string;
  creator: string;
  image: string;
  campaign: string;
  title: string;
  format: string;
  versions?: SubmissionVersionPreview[];
}

// Browser-only form values; submission and upload are not connected yet.
export interface CollaborationSubmissionForm {
  campaign: string;
  type: SubmissionMediaType;
  files: File[];
  caption: string;
  disclosure: string;
  confirmed: boolean;
}
