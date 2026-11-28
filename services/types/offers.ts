// Offer data is currently illustrative. Dates, fees, and terms are display strings.
export type OfferStatusFilter = "Action needed" | "Accepted" | "Declined" | "Expired";
export type OfferDecision = "accepted" | "declined";

export interface OfferTerm {
  label: string;
  value: string;
}

/** Combined fields from the offer list and agreement details. */
export interface Offer {
  id: string;
  campaign: string;
  fee: string;
  status: string;
  deliverables?: string;
  rights?: string;
  expiry?: string;
  feeDescription?: string;
  accepted?: string;
  reference?: string;
  issued?: string;
  version?: string;
  terms?: readonly OfferTerm[];
  approval?: string;
}

export interface PendingOfferPreview {
  id: string;
  status: string;
  campaign: string;
  deliverables: string;
  rights: string;
  expiry: string;
  fee: string;
  feeDescription: string;
}

export interface AcceptedPartnershipPreview {
  id: string;
  campaign: string;
  fee: string;
  accepted: string;
  status: string;
}

/** Terms cover deliverables, compensation, timeline, rights, exclusivity,
 * payment trigger, and cancellation in the current details preview. */
export interface OfferDetailsPreview {
  reference: string;
  issued: string;
  version: string;
  expiry: string;
  terms: readonly OfferTerm[];
  approval: string;
}

export interface OfferStatusCount {
  label: OfferStatusFilter;
  count: number;
}

/** Local preview state; decisions are not submitted. */
export interface OfferDecisionPreview {
  acceptedTerms: boolean;
  decision: OfferDecision | null;
}

/** Brand application screen's unsent offer preview. */
export interface BrandOfferPreview {
  creator: string;
  campaign: string;
  fee?: string;
}
