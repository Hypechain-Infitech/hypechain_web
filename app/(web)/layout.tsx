import type { ReactNode } from "react";
import WebShell from "@/features/web/navigation/WebShell";

export default function WebLayout({ children }: { children: ReactNode }) {
  return <WebShell>{children}</WebShell>;
}
