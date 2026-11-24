import BrandShell from "@/features/brand/navigation/BrandShell";

export default function BrandLayout({ children }: { children: React.ReactNode }) {
  return <BrandShell>{children}</BrandShell>;
}
