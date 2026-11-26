import { campaigns } from "@/features/brand/data/campaings";
import { creatorRelationships, creators } from "@/features/brand/data/creators";

export const brandCollaborations = creatorRelationships.filter((item) => item.status === "working").flatMap((item) => {
  const creator = creators.find((entry) => entry.id === item.creatorId);
  const campaign = campaigns.find((entry) => entry.name === item.campaign);
  return creator && campaign ? [{ id: `${item.creatorId}-${campaign.id}`, creator, campaign, status: item.detail }] : [];
});
export type BrandCollaboration = (typeof brandCollaborations)[number];
