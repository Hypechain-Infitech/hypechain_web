"use client";

import { Suspense, use } from "react";
import { useSearchParams } from "next/navigation";
import CollaborationXDetailsPage from "@/features/brand/pages/CollaborationXDetails";
import { creatorContracts, creators } from "@/features/brand/data/creators";
import { buildCollaborationDetails } from "@/features/brand/data/collaborationDetails";
import { collaborations } from "@/features/creator/data/collaborations";
import { notFound } from "next/navigation";

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return <Suspense fallback={<p className="p-8">Loading collaboration...</p>}><CollaborationContent id={id} /></Suspense>;
}

function CollaborationContent({ id }: { id: string }) {
  const creatorId = useSearchParams().get("creator");
  const collaboration = collaborations.find(item => item.id === id);
  const creator = creators.find(item => item.id === creatorId);
  const contract = collaboration && creator && creatorContracts.find(item => item.creatorId === creator.id && item.campaign === collaboration.campaign.name);
  if (!collaboration || !creator || !contract) notFound();
  return <CollaborationXDetailsPage collaboration={buildCollaborationDetails(collaboration, creator, contract)} />;
}
