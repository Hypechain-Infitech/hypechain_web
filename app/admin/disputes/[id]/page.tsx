import { notFound } from "next/navigation";
import DisputesDetailsPage from "@/features/admin/pages/DisputesDetailsPage";
import { paymentDispute } from "@/features/admin/data/disputes";

export function generateStaticParams() { return [{ id: paymentDispute.reference.toLowerCase() }]; }

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (id.toLowerCase() !== paymentDispute.reference.toLowerCase()) notFound();
  return <DisputesDetailsPage />;
}
