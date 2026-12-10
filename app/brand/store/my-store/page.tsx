import BrandMyStorePage from "@/features/brand/pages/BrandMyStorePage";
import { Suspense } from "react";

export default function page() {
  return <Suspense fallback={null}><BrandMyStorePage /></Suspense>;
}
