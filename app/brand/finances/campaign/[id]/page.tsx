import { Suspense } from "react";
import { notFound } from "next/navigation";
import { campaignBudgets } from "@/features/brand/data/finances";
import CampaignFinanceDetails from "@/features/brand/pages/CampaignFinanceDetails";

type Props = { params: Promise<{ id: string }> };
export function generateStaticParams() { return campaignBudgets.map((item) => ({ id: String(item.id) })); }

export default function Page({ params }: Props) {
  return <Suspense fallback={<div role="status" className="p-8 text-sm text-[var(--hype-muted)]">Loading campaign details...</div>}><Details params={params} /></Suspense>;
}
async function Details({ params }: Props) {
  const { id } = await params;
  const campaign = campaignBudgets.find((item) => item.id === id);
  if (!campaign) notFound();
  return <CampaignFinanceDetails campaign={campaign} />;
}
