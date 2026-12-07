import { Suspense } from "react";
import { notFound } from "next/navigation";
import { creatorSubmissions } from "@/features/creator/data/studio";
import StudioDetails from "@/features/creator/pages/StudioDetails";

export function generateStaticParams() { return creatorSubmissions.map((item) => ({ id: String(item.id) })); }

export default function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div
          role="status"
          className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pt-9 text-sm text-[var(--hype-muted)] md:px-9"
        >
          Loading submission…
        </div>
      }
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
