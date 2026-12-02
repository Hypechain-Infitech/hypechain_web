import type { ReactNode } from "react";
import NavBar from "./navbar";

export default function WebShell({ children }: { children: ReactNode }) {
  return (
    <div className="web-typography min-h-screen bg-[var(--hype-bg)] text-[var(--hype-text)]">
      <NavBar />
      {children}
    </div>
  );
}

