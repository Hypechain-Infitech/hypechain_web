"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

const eventName = "hype-theme-change";
function subscribe(callback: () => void) {
  function syncStorage(event: StorageEvent) {
    if (event.key !== "hype-theme") return;
    document.documentElement.dataset.theme =
      event.newValue === "light" || event.newValue === "dark"
        ? event.newValue
        : window.matchMedia("(prefers-color-scheme: light)").matches
          ? "light"
          : "dark";
    callback();
  }
  window.addEventListener(eventName, callback);
  window.addEventListener("storage", syncStorage);
  return () => {
    window.removeEventListener(eventName, callback);
    window.removeEventListener("storage", syncStorage);
  };
}
function currentTheme() {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}
function serverTheme() {
  return "dark";
}

export default function ThemeToggle({
  dark,
  onTheme,
}: {
  dark?: boolean;
  onTheme?: () => void;
}) {
  const theme = useSyncExternalStore(subscribe, currentTheme, serverTheme);
  const isDark = dark ?? theme === "dark";
  function toggle() {
    if (onTheme) {
      onTheme();
      return;
    }
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("hype-theme", next);
    } catch {
      /* Theme still applies for this session. */
    }
    window.dispatchEvent(new Event(eventName));
  }
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="grid h-[34px] w-[34px] place-items-center rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface2)] text-[var(--hype-muted)] transition-colors hover:border-[var(--hype-pink)] hover:text-[var(--hype-pink2)] [&_svg]:h-4 [&_svg]:w-4"
    >
      {isDark ? <Sun /> : <Moon />}
    </button>
  );
}
