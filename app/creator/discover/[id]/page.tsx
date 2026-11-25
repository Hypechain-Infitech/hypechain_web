import { notFound } from "next/navigation";
import { campaigns } from "@/features/brand/data/campaings";
import DicoverCampaignsDetails from "@/features/creator/pages/DicoverCampaignsDetails";

export default async function DiscoverCampaign({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const campaign = campaigns.find((item) => String(item.id) === id && item.status === "ACTIVE");
  if (!campaign) notFound();
  return <DicoverCampaignsDetails campaign={campaign} />;
}
