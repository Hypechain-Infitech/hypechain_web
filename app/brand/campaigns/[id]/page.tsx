import { notFound } from "next/navigation";
import { campaigns } from "@/features/brand/data/campaings";
import CreatorCampaignDetails from "@/features/brand/pages/CreatorCampaignDetails";

export default async function CampaignDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const campaign = campaigns.find((item) => String(item.id) === id);
  if (!campaign) notFound();
  return <CreatorCampaignDetails campaign={campaign} />;
}
