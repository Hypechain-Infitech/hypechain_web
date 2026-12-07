import { creators } from "@/features/brand/data/creators";

export function generateStaticParams() {
  return creators.map((creator) => ({ id: creator.id }));
}

export default function CreatorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
