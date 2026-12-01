import { Suspense } from "react";
import { notFound } from "next/navigation";
import { creators } from "@/features/brand/data/creators";
import CreatorDetailsPage from "@/features/brand/pages/CreatorDetailsPage";
type Props = { params: Promise<{ id: string }> };
export default function Page({ params }: Props) {
  return <Suspense fallback={<p role="status" className="p-8 text-sm text-[var(--hype-muted)]">Loading creator...</p>}><CreatorContent params={params} /></Suspense>;
}
async function CreatorContent({ params }: Props) {
  const { id } = await params;
  const creator = creators.find((item) => item.id === id);
  if (!creator) notFound();
  return <CreatorDetailsPage creator={creator} />;
}
