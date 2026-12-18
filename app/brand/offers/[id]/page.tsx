import { Suspense } from "react";
import OfferDetailsPage from "@/features/brand/pages/OffersDetailsPage";

export function generateStaticParams() {
  return ["HC-2048", "HC-2047", "HC-2046", "HC-2045", "HC-2044", "HC-2043", "HC-2042"].map((id) => ({ id }));
}
export default function Page() {
  return (
    <Suspense fallback={<p>Loading offer…</p>}>
      <OfferDetailsPage />
    </Suspense>
  );
}
