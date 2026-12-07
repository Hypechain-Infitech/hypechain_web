import { collaborations } from "@/features/creator/data/collaborations";

export function generateStaticParams() {
  return collaborations.map((item) => ({ id: item.id }));
}

export default function CollaborationLayout({ children }: { children: React.ReactNode }) {
  return children;
}
