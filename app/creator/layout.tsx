import CreatorShell from "@/features/creator/navigation/CreatorShell";

export default function CreatorLayout({ children }: { children: React.ReactNode }) {
  return <CreatorShell>{children}</CreatorShell>;
}
