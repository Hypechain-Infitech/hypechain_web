import { notFound } from "next/navigation";
import { creatorSubmissions } from "@/features/creator/data/studio";
import StudioDetails from "@/features/creator/pages/StudioDetails";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const submission = creatorSubmissions.find((item) => item.id === id);
  if (!submission) notFound();
  return <StudioDetails submission={submission} />;
}
