import { notFound } from "next/navigation";
import AuditDetailsPage from "@/features/admin/pages/AuditDetailsPage";
import { campaignStatusEvent } from "@/features/admin/data/audit";

export function generateStaticParams() {
  return [{ id: campaignStatusEvent.id }];
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (id.toLowerCase() !== campaignStatusEvent.id.toLowerCase()) notFound();
  return <AuditDetailsPage />;
}
