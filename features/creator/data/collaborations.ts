import { campaigns } from "@/features/brand/data/campaings";

export type CollaborationStatus = "Active" | "Completed" | "Cancelled";

// Collaboration-specific terms and progress supplement the shared campaign records.
const collaborationRecords = [
  { id: "aster-everyday-rituals", campaignId: 1, brand: "Aster", status: "Changes requested", approved: 1, total: 2, deadline: "Revision due 8 Nov", fee: "$1,500", category: "Active" },
  { id: "forme-move-together", campaignId: 2, brand: "Forme", status: "In progress", approved: 0, total: 2, deadline: "First draft due 12 Nov", fee: "$1,250", category: "Active" },
] as const;

export const collaborations = collaborationRecords.flatMap((record) => {
  const campaign = campaigns.find((item) => item.id === record.campaignId);
  return campaign ? [{ ...record, title: campaign.name, campaign }] : [];
});

export const collaborationTabs: { label: CollaborationStatus; count: number }[] = [
  { label: "Active", count: collaborations.filter((item) => item.category === "Active").length },
  { label: "Completed", count: 0 },
  { label: "Cancelled", count: 0 },
];
