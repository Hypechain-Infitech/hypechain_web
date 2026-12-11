import { Suspense } from "react";
import { notFound } from "next/navigation";
import { creatorSubmissions } from "@/features/creator/data/studio";
import StudioDetails from "@/features/creator/pages/StudioDetails";
import CreatorStudioDetailsLoadingPage from "@/states/loading/CreatorStudioDetailsLoadingPage";

export function generateStaticParams() { return creatorSubmissions.map((item) => ({ id: String(item.id) })); }

export default function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={<CreatorStudioDetailsLoadingPage />}
    >
      <SubmissionPage params={params} />
    </Suspense>
  );
}

async function SubmissionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const submission = creatorSubmissions.find((item) => item.id === id);
  if (!submission) notFound();
  return <StudioDetails submission={submission} />;
}
