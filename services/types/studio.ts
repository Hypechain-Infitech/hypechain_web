// The Studio currently displays sample submissions and formatted dates.
export type StudioStatus = "Awaiting review" | "Changes requested" | "Approved";
export type StudioFilter = "All" | "Draft" | "In review" | "Changes requested" | "Approved";
export type StudioMediaType = "video" | "image" | "carousel";

export interface StudioMedia {
  type: StudioMediaType;
  urls: string[];
}

export interface StudioVersion {
  media?: StudioMedia;
  version: string;
  submitted: string;
  status: StudioStatus;
  note?: string;
  checklist?: string[];
  duration?: string;
}

export interface StudioSubmission extends StudioVersion {
  id: string;
  creator: string;
  image: string;
  campaign: string;
  title: string;
  format: string;
  versions?: StudioVersion[];
}

/** Creator list projection maps "Awaiting review" to "In review". */
export interface CreatorStudioSubmission extends StudioSubmission {
  filter: Exclude<StudioFilter, "All">;
}

/** Browser-only form values; draft saving and submission are not connected. */
export interface StudioSubmissionForm {
  campaign: string;
  type: StudioMediaType;
  files: File[];
  caption: string;
  disclosure: string;
  confirmed: boolean;
}

export interface StudioReadinessCheck {
  label: string;
  done: boolean;
}

/** Example creator review data, including timestamped feedback. */
export interface StudioReviewPreview {
  media: string;
  submitted: string;
  reviewer: string;
  timestamp: string;
  title: string;
  feedback: string;
  versions: readonly StudioReviewVersionPreview[];
}

export interface StudioReviewVersionPreview {
  version: string;
  status: string;
  date: string;
}

// Review actions update only local preview state.
export type StudioReviewResult = "Changes requested" | "Content approved";
export interface StudioReviewForm {
  feedback: string;
  result: StudioReviewResult | null;
}
