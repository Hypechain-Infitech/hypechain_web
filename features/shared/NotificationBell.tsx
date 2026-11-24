import { Bell } from "lucide-react";

export default function NotificationBell() {
  return (
    <button type="button" disabled aria-label="Notifications unavailable" title="Notifications are not available yet" className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface2)] text-[var(--hype-muted)] disabled:cursor-not-allowed">
      <Bell size={16} aria-hidden="true" />
    </button>
  );
}
