import { creatorRelationships } from "@/features/brand/data/creators";

export function generateStaticParams() {
  return creatorRelationships.filter(item => item.status === "working").map(item => ({ id: item.creatorId }));
}

export default function CreatorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
