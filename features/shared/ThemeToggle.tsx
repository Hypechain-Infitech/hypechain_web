"use client";

import { useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

function subscribeToMounted() {
  return () => {};
}

function getMountedSnapshot() {
  return true;
}

function getServerSnapshot() {
  return false;
}

const themeOptions = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
] as const;

export default function ThemeToggle({
  dark,
  onTheme,
}: {
  dark?: boolean;
  onTheme?: () => void;
}) {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribeToMounted,
    getMountedSnapshot,
    getServerSnapshot,
  );
  const activeTheme =
    theme ??
    (dark === undefined
      ? resolvedTheme === "dark"
        ? "dark"
        : "light"
      : dark
        ? "dark"
        : "light");

  function chooseTheme(value: "light" | "dark" | "system") {
    if (onTheme) {
      onTheme();
      return;
    }

    setTheme(value);
  }

  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Switch theme"
        className="grid h-[34px] w-[34px] place-items-center rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface2)] text-[var(--hype-muted)]"
        disabled
      >
        <Sun />
      </button>
    );
  }

  return (
    <details className="relative">
      <summary
        aria-label="Choose theme"
        className="grid h-[34px] w-[34px] cursor-pointer list-none place-items-center rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface2)] text-[var(--hype-muted)] transition-colors hover:border-[var(--hype-pink)] hover:text-[var(--hype-pink2)] [&::-webkit-details-marker]:hidden [&_svg]:h-4 [&_svg]:w-4"
      >
        {activeTheme === "light" ? (
          <Sun />
        ) : activeTheme === "dark" ? (
          <Moon />
        ) : (
          <Monitor />
        )}
      </summary>

      <div className="absolute right-0 z-50 mt-2 w-36 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-1.5 shadow-lg">
        {themeOptions.map(({ value, label, icon: Icon }) => (
          <button
            key={value}
            type="button"
            onClick={(event) => {
              chooseTheme(value);
              event.currentTarget.closest("details")?.removeAttribute("open");
            }}
            aria-pressed={activeTheme === value}
            className={`flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-xs transition-colors ${
              activeTheme === value
                ? "bg-[var(--hype-soft)] text-[var(--hype-pink2)]"
                : "text-[var(--hype-muted)] hover:bg-[var(--hype-surface2)] hover:text-[var(--hype-text)]"
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>
    </details>
  );
}
