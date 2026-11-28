"use client";

import { Suspense, useEffect, useState } from "react";
import Sidebar from "./adminsidebar";
import Topbar from "./admintopbar";

export default function AdminShell({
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
        <Suspense fallback={<div aria-hidden="true" className={`h-screen border-r border-[var(--hype-line)] bg-[var(--hype-surface)] ${mobileOpen || !collapsed ? "w-[242px]" : "w-[76px]"}`} />}>
          <Sidebar
            collapsed={mobileOpen ? false : collapsed}
            setCollapsed={setCollapsed}
            onCloseMobile={() => setMobileOpen(false)}
          />
        </Suspense>
      </div>
      <div className="min-w-0 flex-1">
        <Topbar onMenu={() => setMobileOpen(true)} />
        {/* <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-[var(--hype-line)] bg-[var(--hype-bg)] px-5 md:px-8">
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
            className="rounded-lg p-2 text-[var(--hype-muted)] hover:bg-[var(--hype-surface2)] hover:text-[var(--hype-text)] md:hidden"
          >
            <Menu size={20} />
          </button>
          
        </header> */}
        <main>{children}</main>
      </div>
    </div>
  );
}
