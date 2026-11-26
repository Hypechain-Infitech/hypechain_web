export { creators, type CreatorPreview } from "@/features/admin/data/user";

export const creatorRelationships = [
  { creatorId: "5", status: "invited", campaign: "The Daily Edit", detail: "Invitation sent · Awaiting response" },
  { creatorId: "6", status: "invited", campaign: "Gather Around", detail: "Invitation sent · Awaiting response" },
  { creatorId: "7", status: "invited", campaign: "Move Together", detail: "Invitation sent · Awaiting response" },
  { creatorId: "8", status: "invited", campaign: "Little Adventures", detail: "Invitation sent · Awaiting response" },
  { creatorId: "9", status: "invited", campaign: "Make Space", detail: "Invitation sent · Awaiting response" },
  { creatorId: "10", status: "working", campaign: "Move Together", detail: "Active collaboration" },
  { creatorId: "11", status: "working", campaign: "Fresh Perspective", detail: "Active collaboration" },
  { creatorId: "12", status: "working", campaign: "Gather Around", detail: "Active collaboration" },
  { creatorId: "13", status: "working", campaign: "Little Adventures", detail: "Active collaboration" },
  { creatorId: "14", status: "working", campaign: "Make Space", detail: "Active collaboration" },
] as const;

export const creatorContracts: { creatorId: string; campaign: string; status: "active" | "terminated" }[] = [
  ...creatorRelationships.filter(item => item.status === "working").map(item => ({ creatorId: item.creatorId, campaign: item.campaign, status: "active" as const })),
  // Additional sample contracts for the collaboration workspace.
  ...["creator-demo-001", "2", "3", "4", "5"].map((creatorId) => ({ creatorId, campaign: "Everyday Rituals", status: "active" as const })),
  ...["2", "3", "4", "5", "6"].map((creatorId) => ({ creatorId, campaign: "Move Together", status: "active" as const })),
  { creatorId: "10", campaign: "Summer in Motion", status: "terminated" },
  { creatorId: "11", campaign: "Everyday Rituals", status: "terminated" },
  { creatorId: "12", campaign: "The Weekend Table", status: "terminated" },
  { creatorId: "13", campaign: "Morning Reset", status: "terminated" },
  { creatorId: "14", campaign: "At Home with Aster", status: "terminated" },
];
