import CollaborationXDetailsPage from "@/features/brand/pages/CollaborationXDetails";
import { creatorContracts, creators } from "@/features/brand/data/creators";
import { buildCollaborationDetails } from "@/features/brand/data/collaborationDetails";
import { collaborations } from "@/features/creator/data/collaborations";
import { notFound } from "next/navigation";

export default async function Page({ params, searchParams }: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ creator?: string }>;
}) {
  const { id } = await params;
  const { creator: creatorId } = await searchParams;
  const collaboration = collaborations.find(item => item.id === id);
  const creator = creators.find(item => item.id === creatorId);
  const contract = collaboration && creator && creatorContracts.find(item => item.creatorId === creator.id && item.campaign === collaboration.campaign.name);
  if (!collaboration || !creator || !contract) notFound();
  return <CollaborationXDetailsPage collaboration={buildCollaborationDetails(collaboration, creator, contract)} />;
}
