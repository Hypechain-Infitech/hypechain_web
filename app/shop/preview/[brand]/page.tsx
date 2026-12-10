

import { notFound } from "next/navigation";
import { brandProfile } from "@/features/brand/data/profile";
import BrandStorePreviewPage from "@/features/shop/BrandStorePreviewPage";

export function generateStaticParams() {
  return [{ brand: brandProfile.slug }];
}

export default async function Page({ params }: { params: Promise<{ brand: string }> }) {
  const { brand } = await params;
  if (brand !== brandProfile.slug) notFound();
  return <BrandStorePreviewPage />;
}
