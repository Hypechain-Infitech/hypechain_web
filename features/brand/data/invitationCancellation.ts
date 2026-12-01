"use client";

import { useSyncExternalStore } from "react";

const key = "hypechain-cancelled-invitations";
const eventName = "hypechain-invitations-changed";
function snapshot() {
  try { return localStorage.getItem(key) ?? "[]"; } catch { return "[]"; }
}
function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(eventName, callback);
  return () => { window.removeEventListener("storage", callback); window.removeEventListener(eventName, callback); };
}
export function useCancelledInvitations(): string[] {
  const value = useSyncExternalStore(subscribe, snapshot, () => "[]");
  try { const parsed: unknown = JSON.parse(value); return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : []; } catch { return []; }
}
export function cancelInvitation(id: string): boolean {
  try {
    const parsed: unknown = JSON.parse(snapshot());
    const ids = Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
    localStorage.setItem(key, JSON.stringify([...new Set([...ids, id])]));
    window.dispatchEvent(new Event(eventName));
    return true;
  } catch { return false; }
}
