import { notFound } from "next/navigation";
import { applications } from "@/features/creator/data/applications";
import ApplicationDetailsPage from "@/features/creator/pages/ApplicationDetailsPage";

export function generateStaticParams() { return applications.map((item) => ({ id: String(item.id) })); }

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const application = applications.find((item) => item.id === id);
  if (!application) notFound();
  return <ApplicationDetailsPage application={application} />;
}
