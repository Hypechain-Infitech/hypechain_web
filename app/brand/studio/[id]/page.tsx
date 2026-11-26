import { notFound } from "next/navigation";
import { studioSubmissions } from "@/features/brand/data/studio";
import StudioDetails from "@/features/brand/pages/StudioDetails";
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const submission = studioSubmissions.find((item) => item.id === id);
  if (!submission) notFound();
  return <StudioDetails submission={submission} />;
}
