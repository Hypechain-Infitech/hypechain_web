"use client";

import Link from "next/link";
import { Suspense, use } from "react";
import { useSearchParams } from "next/navigation";
import { notFound } from "next/navigation";
import { creators, creatorContracts } from "@/features/brand/data/creators";
import { campaigns } from "@/features/brand/data/campaings";
import { collaborations } from "@/features/creator/data/collaborations";
import ManageCreatorPage from "@/features/brand/pages/ManageCreatorPage";
import BrandManageCreatorLoadingPage from "@/states/loading/BrandManageCreatorLoadingPage";

export default function ManageCreator({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return <Suspense fallback={<BrandManageCreatorLoadingPage />}><ManageCreatorContent id={id} /></Suspense>;
}

function ManageCreatorContent({ id }: { id: string }) {
  const searchParams = useSearchParams();
  const campaignParam = searchParams.get("campaign") ?? undefined;
  const collaborationParam = searchParams.get("collaboration") ?? undefined;
  const creator = creators.find((item) => item.id === id);
  const contracts = creatorContracts.filter((item) => item.creatorId === id);
  if (!creator || !contracts.length) notFound();
  const campaign = typeof campaignParam === "string" && /^\d+$/.test(campaignParam) ? campaigns.find((item) => item.id === Number(campaignParam)) : undefined;
  if (campaignParam !== undefined && (!campaign || !contracts.some((item) => item.campaign === campaign.name))) {
    return <div className="mx-auto max-w-[1500px] p-5 text-[var(--hype-text)] md:p-8"><h1 className="text-2xl font-semibold">Campaign unavailable</h1><p className="mt-3 text-sm text-[var(--hype-muted)]">This campaign is not available for {creator.name}.</p><Link href={`/brand/creators/${encodeURIComponent(id)}/manage-creator`} className="mt-5 inline-block text-sm font-semibold text-[var(--hype-pink2)] hover:underline">Show all campaigns</Link></div>;
  }
  const origin = campaign && typeof collaborationParam === "string" ? collaborations.find((item) => item.id === collaborationParam && item.campaign.id === campaign.id) : undefined;
  return <ManageCreatorPage key={`${id}-${campaign?.id ?? "all"}`} creator={creator} campaignScope={campaign?.name} collaborationId={origin?.id} />;
}
