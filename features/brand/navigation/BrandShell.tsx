"use client";

import { Suspense, useEffect, useState } from "react";
import Topbar from "./brandtopbar";
import Sidebar from "./brandsidebar";

export default function BrandShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false);
    };
    desktop.addEventListener("change", handleChange);
    return () => desktop.removeEventListener("change", handleChange);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--hype-bg)] text-[var(--hype-text)] md:flex">
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          className="fixed inset-0 z-30 bg-black/70 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <div
        className={`${mobileOpen ? "translate-x-0" : "-translate-x-full"} fixed inset-y-0 left-0 z-40 transition-transform md:sticky md:top-0 md:h-screen md:translate-x-0`}
      >
        <Suspense fallback={<div aria-hidden="true" className={`h-screen border-r border-[var(--hype-line)] bg-[var(--hype-surface)] ${collapsed && !mobileOpen ? "w-[76px]" : "w-[242px]"}`} />}>
          <Sidebar
            collapsed={mobileOpen ? false : collapsed}
            setCollapsed={setCollapsed}
            onCloseMobile={() => setMobileOpen(false)}
          />
        </Suspense>
      </div>
      <div className="min-w-0 flex-1">
        <Topbar onMenu={() => setMobileOpen(true)} />
        <main>{children}</main>
      </div>
    </div>
  );
}
