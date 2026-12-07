import { Suspense } from "react";
import { notFound } from "next/navigation";
import InvitationDetails from "@/features/brand/pages/InvitationDetails";
import { brandInvitations } from "@/features/brand/data/invitations";

type Props = { params: Promise<{ id: string }> };
export function generateStaticParams() { return brandInvitations.map((item) => ({ id: String(item.id) })); }

export default function Page({ params }: Props) {
  return <Suspense fallback={<p role="status" className="p-8 text-sm text-[var(--hype-muted)]">Loading invitation...</p>}><InvitationContent params={params} /></Suspense>;
}
async function InvitationContent({ params }: Props) {
  const { id } = await params;
  const invitation = brandInvitations.find((item) => item.id === id);
  if (!invitation) notFound();
  return <InvitationDetails invitation={invitation} />;
}
