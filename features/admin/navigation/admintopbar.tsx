"use client";

import NotificationBell from "@/features/shared/NotificationBell";
import { useEffect, useState } from "react";
import CommandPalette, { type PaletteItem } from "@/features/shared/CommandPallete";

import {
  Menu,
  Search,
  Sun,
  Moon,
  LogOut,
} from "lucide-react";

const actions: PaletteItem[] = [
  { title: "Find a user account", description: "Search and view user accounts", href: "/admin/users", category: "Users" },
  { title: "Review verification requests", description: "Open the verification queue", href: "/admin/verfications", category: "Users" },
  { title: "Review campaigns", description: "Search and review campaigns", href: "/admin/campaigns", category: "Campaigns" },
  { title: "Review collaborations", description: "View collaboration records", href: "/admin/collaborations", category: "Campaigns" },
  { title: "Review disputes", description: "Search and review dispute cases", href: "/admin/disputes", category: "Operations" },
  { title: "Search transactions", description: "Review financial records and payouts", href: "/admin/finances", category: "Operations" },
  { title: "View analytics", description: "Review platform performance", href: "/admin/analytics", category: "Reports" },
  { title: "Search audit log", description: "Review administrative events", href: "/admin/audit", category: "Reports" },
  { title: "Manage settings", description: "Open platform settings", href: "/admin/settings", category: "Settings" },
];
export default function AdminTopbar({
  onSearch,
  dark,
  onTheme,
  onMenu,
  onLogout,
}: {
  onSearch?: () => void;
  onSync?: () => void;
  dark?: boolean;
  onTheme?: () => void;
  onMenu?: () => void;
  onLogout?: () => void;
}) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if (!(event.ctrlKey || event.metaKey) || event.altKey) return;
      if ((event.key.toLowerCase() === "k" && !event.shiftKey) || (event.key.toLowerCase() === "p" && event.shiftKey)) {
        event.preventDefault();
        setOpen(true);
      }
    }
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);
  return (
    <>
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-[var(--hype-line)] bg-[var(--hype-surface)]/95 px-3.5 shadow-sm backdrop-blur-[12px] md:h-[72px] md:px-[30px]">
      <button
        className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[var(--hype-line)] text-[var(--hype-muted)] hover:text-[var(--hype-text)] md:hidden"
        type="button"
        onClick={onMenu}
        aria-label="Open navigation menu"
      >
        <Menu />
      </button>
      <button className="flex h-[38px] min-w-0 flex-1 items-center gap-2 rounded-[9px] border border-[var(--hype-line)] bg-[var(--hype-surface2)] px-3 text-[var(--hype-muted)] transition-colors hover:border-[var(--hype-pink)] md:w-[min(360px,42vw)] md:flex-none [&_svg]:h-4 [&_svg]:w-4 [&_svg]:shrink-0" type="button" onClick={() => { if (onSearch) onSearch(); else setOpen(true); }}>
        <Search />
        <span className="min-w-0 truncate text-xs">Search actions...</span>
        <kbd className="ml-auto hidden rounded border border-[var(--hype-line)] bg-[var(--hype-surface)] px-1.5 py-0.5 text-[9px] sm:block">Ctrl K</kbd>
      </button>
      <div className="ml-auto flex shrink-0 items-center gap-1.5 md:gap-2.5">
        <button
          className="grid h-[34px] w-[34px] place-items-center rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface2)] text-[var(--hype-muted)] transition-colors hover:border-[var(--hype-pink)] hover:text-[var(--hype-pink2)] disabled:opacity-50 [&_svg]:h-4 [&_svg]:w-4"
          disabled={!onTheme}
          onClick={onTheme}
          aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {dark ? <Sun /> : <Moon />}
        </button>
        <NotificationBell />
        <button
          className="inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--hype-line)] px-3 py-2 text-xs text-[var(--hype-muted)] hover:text-[var(--hype-text)] disabled:opacity-50"
          disabled={!onLogout}
          type="button"
          onClick={onLogout}
          aria-label="Log out"
        >
          <LogOut size={16} aria-hidden="true" />
          Log out
        </button>
      </div>
    </header>
    {open && <CommandPalette mode="actions" onClose={() => setOpen(false)} workspace="admin" actionItems={actions} />}
    </>
  );
}
