import { campaigns } from "@/features/brand/data/campaings";

export function generateStaticParams() {
  return campaigns
    .filter((campaign) => campaign.status === "ACTIVE")
    .map((campaign) => ({ id: String(campaign.id) }));
}

export default function DiscoverCampaignLayout({ children }: { children: React.ReactNode }) {
  return children;
}
