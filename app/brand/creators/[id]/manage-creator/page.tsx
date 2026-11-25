import { notFound } from "next/navigation";
import { creators, creatorRelationships } from "@/features/brand/data/creators";
import ManageCreatorPage from "@/features/brand/pages/ManageCreatorPage";

export default async function ManageCreator({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const creator = creators.find(item => item.id === id);
  const relationship = creatorRelationships.find(item => item.creatorId === id && item.status === "working");
  if (!creator || !relationship) notFound();
  return <ManageCreatorPage creator={creator} />;
}
