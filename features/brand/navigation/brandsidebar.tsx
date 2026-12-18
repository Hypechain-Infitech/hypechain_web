"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { brandNavGroups } from "../constants/navigation";
import { Building2, ChevronLeft, ChevronRight, Search, X } from "lucide-react";

export function Sidebar({
  active,
  setActive,
  collapsed,
  setCollapsed,
  onCloseMobile,
}: {
  active?: string;
  setActive?: (v: string) => void;
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
  onCloseMobile?: () => void;
}) {
  const pathname = usePathname();
  const [search, setSearch] = useState("");
  const current = active;
  const normalizedSearch = search.trim().toLowerCase();
  const visibleGroups = brandNavGroups
    .map((group) => ({
      ...group,
      items: group.items.filter(([label]) =>
        label.toLowerCase().includes(normalizedSearch),
      ),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <aside
      className={`flex h-screen flex-col border-r border-[var(--hype-line)] bg-[var(--hype-surface)] transition-[width] ${collapsed ? "w-[76px]" : "w-[242px]"}`}
    >
      <div className="flex items-center gap-3 px-4 py-6">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--hype-pink)]">
          <Building2 />
        </div>
        <div className={collapsed ? "hidden" : "min-w-0 flex-1"}>
          <div className="font-bold">Hypechain</div>
          <div className="text-xs text-[var(--hype-muted)]">
            Brand Workspace
          </div>
        </div>
        <button
          className="ml-auto text-[var(--hype-muted)] md:hidden"
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
        >
          <X />
        </button>
      </div>
      
      {!collapsed && (
        <label className="mx-4 flex items-center gap-2 rounded-lg border border-[var(--hype-line)] px-3 text-[var(--hype-muted)] [&_svg]:h-4 [&_svg]:w-4">
          <Search aria-hidden="true" />
          <input
            className="w-full min-w-0 bg-transparent py-2 text-sm text-[var(--hype-text)] outline-none"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search menu"
            aria-label="Search navigation menu"
          />
        </label>
      )}

      {/* <div className={`mx-4 mb-4 flex items-center gap-3 ${collapsed ? "justify-center" : ""}`}>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--hype-soft)] text-sm font-bold text-[var(--hype-pink2)]">N</span>
        <span className={collapsed ? "sr-only" : "flex min-w-0 flex-col"}>
          <strong className="truncate text-sm font-semibold">Northstar Studio</strong>
          <small className="text-xs text-[var(--hype-muted)]">Brand account</small>
        </span>
      </div> */}

      <div className="flex-1 overflow-y-auto px-3 py-4">
        {visibleGroups.map((group) => (
          <div className="mb-5" key={group.label}>
            <div className="mb-2 px-3 text-[10px] font-bold uppercase tracking-wider text-[var(--hype-muted)]">
              {!collapsed && group.label}
            </div>
            {group.items.map(([label, Icon, href]) => (
              <Link
                key={label}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors [&_svg]:h-4 [&_svg]:w-4 [&_svg]:shrink-0 ${(current ? current === label : pathname === href || (href !== "/brand" && pathname.startsWith(`${href}/`))) ? "bg-[var(--hype-soft)] text-[var(--hype-pink2)]" : "text-[var(--hype-muted)] hover:bg-[var(--hype-surface2)] hover:text-[var(--hype-text)]"}`}
                href={href}
                onClick={() => {
                  setActive?.(label);
                  onCloseMobile?.();
                }}
                title={collapsed ? label : undefined}
              >
                <Icon />
                {!collapsed && <span>{label}</span>}
              </Link>
            ))}
          </div>
        ))}
        {visibleGroups.length === 0 && !collapsed && (
          <p className="px-3 text-sm text-[var(--hype-muted)]">
            No menu items found.
          </p>
        )}
      </div>
      <div className="border-t border-[var(--hype-line)] p-3">
        <button
          className="hidden w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-[var(--hype-muted)] hover:bg-[var(--hype-surface2)] hover:text-[var(--hype-text)] md:flex [&_svg]:h-4 [&_svg]:w-4"
          type="button"
          aria-label={
            collapsed ? "Expand navigation menu" : "Collapse navigation menu"
          }
          aria-expanded={!collapsed}
          onClick={() => {
            setSearch("");
            setCollapsed(!collapsed);
          }}
        >
          {collapsed ? (
            <ChevronRight />
          ) : (
            <>
              <ChevronLeft />
              <span>Collapse menu</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
