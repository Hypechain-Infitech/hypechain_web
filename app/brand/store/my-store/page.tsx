import BrandMyStorePage from "@/features/brand/pages/BrandMyStorePage";
import BrandMyStoreLoadingPage from "@/states/loading/BrandMyStoreLoadingPage";
import { Suspense } from "react";

export default function page() {
  return (
    <Suspense fallback={<BrandMyStoreLoadingPage />}>
      <BrandMyStorePage />
    </Suspense>
  );
}
