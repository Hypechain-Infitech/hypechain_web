import { notFound } from "next/navigation";
import { collaborations } from "@/features/creator/data/collaborations";
import CollaborationDetailsPage from "@/features/brand/pages/CollaborationDetailsPage";
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const collaboration = collaborations.find((item) => item.id === id);
  if (!collaboration) notFound();
  return <CollaborationDetailsPage collaboration={collaboration} />;
}
