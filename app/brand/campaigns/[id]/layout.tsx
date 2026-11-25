import { campaigns } from "@/features/brand/data/campaings";

export function generateStaticParams() {
  return campaigns.map((campaign) => ({ id: String(campaign.id) }));
}

export default function CampaignLayout({ children }: { children: React.ReactNode }) {
  return children;
}
