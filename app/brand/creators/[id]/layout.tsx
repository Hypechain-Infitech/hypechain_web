import { creatorContracts } from "@/features/brand/data/creators";

export function generateStaticParams() {
  return Array.from(new Set(creatorContracts.map((item) => item.creatorId)), (id) => ({ id }));
}

export default function CreatorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
