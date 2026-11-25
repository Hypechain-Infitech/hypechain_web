import { notFound } from "next/navigation";
import { adminUsers } from "@/features/admin/data/user";
import UserDetailsPage from "@/features/admin/pages/UserDetailsPage";

export function generateStaticParams() { return adminUsers.map(user => ({ id: user.id })); }
export default async function UserDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = adminUsers.find(item => item.id === id);
  if (!user) notFound();
  return <UserDetailsPage user={user} />;
}
