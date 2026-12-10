import PreviewShopPage from "@/features/shop/PreviewShopPage";
import { storeCreator } from "@/features/creator/data/store";

// Static export requires every supported shop URL to be generated at build time.
export function generateStaticParams() {
  return [{ creatorusername: "preview" }, { creatorusername: storeCreator.username }];
}

export default async function page({ params }: { params: Promise<{ creatorusername: string }> }) {
  const { creatorusername } = await params;
  return <PreviewShopPage username={creatorusername} />;
}
