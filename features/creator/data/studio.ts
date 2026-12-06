import {
  studioSubmissions,
  type StudioStatus,
} from "@/features/brand/data/studio";

export type StudioFilter =
  | "All"
  | "Draft"
  | "In review"
  | "Changes requested"
  | "Approved";
export const studioFilters: StudioFilter[] = [
  "All",
  "Draft",
  "In review",
  "Changes requested",
  "Approved",
];
const creatorStatus: Record<StudioStatus, Exclude<StudioFilter, "All">> = {
  "Awaiting review": "In review",
  "Changes requested": "Changes requested",
  Approved: "Approved",
};
// The current creator workspace uses Maya's sample profile.
export const creatorSubmissions = studioSubmissions
  .filter((item) => item.creator === "Maya Chen")
  .map((item) => ({ ...item, filter: creatorStatus[item.status] }));
