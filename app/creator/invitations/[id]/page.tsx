import { notFound } from "next/navigation";
import { invitations } from "@/features/creator/data/invitations";
import InvitationDetails from "@/features/creator/pages/InvitationDetails";

export function generateStaticParams() { return invitations.map((item) => ({ id: String(item.id) })); }

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const invitation = invitations.find((item) => item.id === id);
  if (!invitation) notFound();
  return <InvitationDetails invitation={invitation} />;
}
