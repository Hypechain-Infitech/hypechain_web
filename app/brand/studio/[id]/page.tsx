import { notFound } from "next/navigation";
import { Suspense } from "react";
import { studioSubmissions } from "@/features/brand/data/studio";
import StudioDetails from "@/features/brand/pages/StudioDetails";
export function generateStaticParams() { return studioSubmissions.map((item) => ({ id: String(item.id) })); }

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div role="status" className="p-8 text-sm text-[var(--hype-muted)]">Loading submission...</div>}>
      <SubmissionDetails params={params} />
    </Suspense>
  );
}

async function SubmissionDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const submission = studioSubmissions.find((item) => item.id === id);
  if (!submission) notFound();
  return <StudioDetails submission={submission} />;
}
