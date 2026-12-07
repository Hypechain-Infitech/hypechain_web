import { notFound } from "next/navigation";
import { activeTags } from "@/features/creator/data/hypeTags";
import HyperTagDetails from "@/features/creator/pages/HyperTagDetails";

export function generateStaticParams() { return activeTags.map((item) => ({ slug: item.slug })); }

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tag = activeTags.find((item) => item.slug === slug);
  if (!tag) notFound();
  return <HyperTagDetails tag={tag} />;
}
