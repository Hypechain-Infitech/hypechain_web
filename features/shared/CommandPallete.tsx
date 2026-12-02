"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, Sparkles, X } from "lucide-react";
import { creatorNavGroups } from "@/features/creator/constants/navigation";

export type PaletteItem = {
  title: string;
  description: string;
  href: string;
  category: string;
};
type Item = PaletteItem;
const pages: Item[] = creatorNavGroups.flatMap((group) =>
  group.items.map(([title, , href]) => ({
    title,
    href,
    category: group.label,
    description: `Open ${title}`,
  })),
);
const actions: Item[] = [
  {
    title: "Discover campaigns",
    description: "Find campaigns to apply to",
    href: "/creator/discover",
    category: "Campaigns",
  },
  {
    title: "Review invitations",
    description: "View your campaign invitations",
    href: "/creator/invitations",
    category: "Campaigns",
  },
  {
    title: "Prepare a submission",
    description: "Open the content submission preview",
    href: "/creator/studio/new",
    category: "Content",
  },
  {
    title: "View collaborations",
    description: "Open your collaborations",
    href: "/creator/collaborations",
    category: "Content",
  },
  {
    title: "Set up payouts",
    description: "Review your payout setup",
    href: "/creator/earnings/setup",
    category: "Earnings",
  },
  {
    title: "Edit profile",
    description: "Open your creator profile",
    href: "/creator/profile",
    category: "Account",
  },
  {
    title: "Notification settings",
    description: "Manage notification preferences",
    href: "/creator/settings/notifications",
    category: "Account",
  },
];
const recentKey = "creator-recent-pages";

function Highlight({ text, query }: { text: string; query: string }) {
  const index = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1;
  if (index < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, index)}
      <mark className="rounded-sm bg-[var(--hype-soft)] text-[var(--hype-pink2)]">
        {text.slice(index, index + query.length)}
      </mark>
      {text.slice(index + query.length)}
    </>
  );
}

export default function CommandPalette({
  mode,
  onClose,
  workspace = "creator",
  pageItems = pages,
  actionItems = actions,
}: {
  mode: "search" | "actions";
  onClose: () => void;
  workspace?: string;
  pageItems?: Item[];
  actionItems?: Item[];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [recent] = useState<string[]>(() => {
    try {
      const value: unknown = JSON.parse(
        localStorage.getItem(
          workspace === "creator" ? recentKey : `${workspace}-recent-pages`,
        ) ?? "[]",
      );
      return Array.isArray(value)
        ? value.filter((item): item is string => typeof item === "string")
        : [];
    } catch {
      return [];
    }
  });
  const normalized = query.trim().toLowerCase();
  const source = mode === "search" ? pageItems : actionItems;
  const matches = source.filter((item) =>
    `${item.title} ${item.description} ${item.category}`
      .toLowerCase()
      .includes(normalized),
  );
  const items =
    mode === "search" && !normalized && recent.length
      ? [
          ...recent.flatMap(
            (href) => pageItems.find((item) => item.href === href) ?? [],
          ),
          ...matches.filter((item) => !recent.includes(item.href)),
        ]
      : matches;

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    element.showModal();
    input.current?.focus();
    return () => {
      if (element.open) element.close();
    };
  }, []);

  function navigate(item: Item) {
    if (mode === "search") {
      try {
        localStorage.setItem(
          workspace === "creator" ? recentKey : `${workspace}-recent-pages`,
          JSON.stringify(
            [item.href, ...recent.filter((href) => href !== item.href)].slice(
              0,
              4,
            ),
          ),
        );
      } catch {
        /* Storage is optional. */
      }
    }
    onClose();
    router.push(item.href);
  }

  return (
    <dialog
      ref={dialog}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      aria-labelledby="creator-palette-title"
      className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-xl overflow-hidden rounded-2xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-0 text-[var(--hype-text)] shadow-2xl backdrop:bg-black/60"
    >
      <div className="flex items-start gap-3 px-5 pt-5">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--hype-soft)] text-[var(--hype-pink2)]">
          {mode === "search" ? <Search size={19} /> : <Sparkles size={19} />}
        </div>
        <div className="min-w-0 flex-1">
          <h2 id="creator-palette-title" className="text-base font-semibold">
            {mode === "search" ? "Search workspace" : "Quick actions"}
          </h2>
          <p className="mt-1 text-xs text-[var(--hype-muted)]">
            {mode === "search"
              ? `Find a page in your ${workspace} workspace.`
              : `Jump to a task in your ${workspace} workspace.`}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="rounded-lg p-2 text-[var(--hype-muted)] hover:bg-[var(--hype-surface2)] hover:text-[var(--hype-text)]"
        >
          <X size={18} />
        </button>
      </div>
      <div className="mx-5 mt-5 flex items-center gap-3 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface2)] px-3 focus-within:border-[var(--hype-pink)]">
        <Search size={17} className="shrink-0 text-[var(--hype-muted)]" />
        <input
          ref={input}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" && items.length) {
              event.preventDefault();
              setActive((value) => (value + 1) % items.length);
            } else if (event.key === "ArrowUp" && items.length) {
              event.preventDefault();
              setActive((value) => (value - 1 + items.length) % items.length);
            } else if (event.key === "Enter" && items[active]) {
              event.preventDefault();
              navigate(items[active]);
            }
          }}
          aria-label={mode === "search" ? "Search pages" : "Filter actions"}
          aria-controls="creator-palette-results"
          aria-activedescendant={
            items[active] ? `palette-item-${active}` : undefined
          }
          role="combobox"
          aria-expanded="true"
          autoComplete="off"
          placeholder={
            mode === "search" ? "Search pages..." : "Filter actions..."
          }
          className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--hype-muted)]"
        />
      </div>
      <div
        id="creator-palette-results"
        role="listbox"
        aria-label={mode === "search" ? "Pages" : "Actions"}
        className="max-h-[min(55vh,420px)] overflow-y-auto px-3 py-3"
      >
        {items.length === 0 ? (
          <p className="px-4 py-10 text-center text-sm text-[var(--hype-muted)]">
            No matches for “{query}”. Try a different search.
          </p>
        ) : (
          items.map((item, index) => {
            const category =
              mode === "search" && !normalized && recent.includes(item.href)
                ? "Recent pages"
                : item.category;
            const previous = items[index - 1];
            const previousCategory =
              previous &&
              mode === "search" &&
              !normalized &&
              recent.includes(previous.href)
                ? "Recent pages"
                : previous?.category;
            return (
              <div key={`${item.href}-${item.title}`}>
                {category !== previousCategory && (
                  <p className="px-3 pb-1 pt-3 text-[10px] font-bold uppercase tracking-wider text-[var(--hype-muted)]">
                    {category}
                  </p>
                )}
                <button
                  id={`palette-item-${index}`}
                  role="option"
                  aria-selected={index === active}
                  type="button"
                  onMouseEnter={() => setActive(index)}
                  onClick={() => navigate(item)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left ${index === active ? "bg-[var(--hype-surface2)]" : "hover:bg-[var(--hype-surface2)]"}`}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium">
                      <Highlight text={item.title} query={query.trim()} />
                    </span>
                    <span className="mt-0.5 block text-xs text-[var(--hype-muted)]">
                      <Highlight text={item.description} query={query.trim()} />
                    </span>
                  </span>
                  <ArrowRight
                    size={15}
                    className="shrink-0 text-[var(--hype-muted)]"
                  />
                </button>
              </div>
            );
          })
        )}
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1 border-t border-[var(--hype-line)] px-5 py-3 text-[11px] text-[var(--hype-muted)]">
        <span>↑ ↓ Navigate</span>
        <span>↵ Open</span>
        <span>Esc Close</span>
        {mode === "search" && (
          <span className="ml-auto">Search covers workspace pages</span>
        )}
      </div>
    </dialog>
  );
}
