import { Suspense } from "react";
import { notFound } from "next/navigation";
import { collaborations } from "@/features/creator/data/collaborations";
import CollaborationDetailsPage from "@/features/creator/pages/CollaborationDetailsPage";
import CreatorCollaborationDetailsLoadingPage from "@/states/loading/CreatorCollaborationDetailsLoadingPage";

type PageProps = { params: Promise<{ id: string }> };

export function generateStaticParams() { return collaborations.map((item) => ({ id: String(item.id) })); }

export default function Page({ params }: PageProps) {
  return (
    <Suspense fallback={<CreatorCollaborationDetailsLoadingPage />}>
      <CollaborationDetails params={params} />
    </Suspense>
  );
}

async function CollaborationDetails({ params }: PageProps) {
  const { id } = await params;
  const collaboration = collaborations.find((item) => item.id === id);
  if (!collaboration) notFound();
  return <CollaborationDetailsPage collaboration={collaboration} />;
}
