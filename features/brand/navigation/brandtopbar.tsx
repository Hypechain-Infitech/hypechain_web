"use client";

import NotificationBell from "@/features/shared/NotificationBell";
import { useEffect, useState } from "react";
import CommandPalette, {
  type PaletteItem,
} from "@/features/shared/CommandPallete";

import { Menu, Search, Sun, Moon, LogOut } from "lucide-react";

const actions: PaletteItem[] = [
  {
    title: "Create campaign",
    description: "Open the campaign creation preview",
    href: "/brand/campaigns/create",
    category: "Campaigns",
  },
  {
    title: "Invite creator",
    description: "Choose a creator to invite to campaign",
    href: "/brand/creators",
    category: "Campaigns",
  },
  {
    title: "Review applications",
    description: "View creator applications",
    href: "/brand/applications",
    category: "Campaigns",
  },
  {
    title: "Find creators",
    description: "Browse creators for your campaigns",
    href: "/brand/creators",
    category: "Collaborations",
  },
  {
    title: "Review collaborations",
    description: "Open your collaborations",
    href: "/brand/collaborations",
    category: "Collaborations",
  },
  {
    title: "Review content",
    description: "Open your content studio",
    href: "/brand/studio",
    category: "Collaborations",
  },
  {
    title: "Add funds",
    description: "Open the add funds page",
    href: "/brand/finances/add-funds",
    category: "Finances",
  },
  {
    title: "View analytics",
    description: "Review campaign performance",
    href: "/brand/analytics",
    category: "Reports",
  },
  {
    title: "Manage settings",
    description: "Open workspace settings",
    href: "/brand/settings",
    category: "Account",
  },
];
export default function BrandTopbar({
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
  const [palette, setPalette] = useState<"search" | "actions" | null>(null);
  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if (!(event.ctrlKey || event.metaKey) || event.altKey) return;
      if (event.key.toLowerCase() === "k" && !event.shiftKey) {
        event.preventDefault();
        setPalette("actions");
      } else if (event.key.toLowerCase() === "p" && event.shiftKey) {
        event.preventDefault();
        setPalette("actions");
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
        <button
          className="flex h-[38px] min-w-0 flex-1 items-center gap-2 rounded-[9px] border border-[var(--hype-line)] bg-[var(--hype-surface2)] px-3 text-[var(--hype-muted)] transition-colors hover:border-[var(--hype-pink)] md:w-[min(360px,42vw)] md:flex-none [&_svg]:h-4 [&_svg]:w-4 [&_svg]:shrink-0"
          type="button"
          onClick={() => {
            if (onSearch) onSearch();
            else setPalette("actions");
          }}
        >
          <Search />
          <span className="min-w-0 truncate text-xs">Search actions...</span>
          <kbd className="ml-auto hidden rounded border border-[var(--hype-line)] bg-[var(--hype-surface)] px-1.5 py-0.5 text-[9px] sm:block">
            Ctrl K
          </kbd>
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
      {palette && (
        <CommandPalette
          key={palette}
          mode={palette}
          onClose={() => setPalette(null)}
          workspace="brand"
          actionItems={actions}
        />
      )}
    </>
  );
}
