import { Suspense } from "react";
import { notFound } from "next/navigation";
import { collaborations } from "@/features/creator/data/collaborations";
import CollaborationDetailsPage from "@/features/brand/pages/CollaborationDetailsPage";
import BrandCollaborationDetailsLoadingPage from "@/states/loading/BrandCollaborationDetailsLoadingPage";

type PageProps = { params: Promise<{ id: string }> };

export default function Page({ params }: PageProps) {
  return (
    <Suspense fallback={<BrandCollaborationDetailsLoadingPage />}>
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
