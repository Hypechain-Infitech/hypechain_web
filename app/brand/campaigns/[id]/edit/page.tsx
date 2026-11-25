import { notFound } from "next/navigation";
import { campaigns } from "@/features/brand/data/campaings";
import EditCampaignPage from "@/features/brand/pages/EditCampaignPage";

export default async function EditCampaign({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const campaign = campaigns.find((item) => String(item.id) === id);
  if (!campaign) notFound();
  return <EditCampaignPage campaign={campaign} />;
}
