"use client";

import { Flag } from "lucide-react";
import SuspendConfirmation from "@/states/confirmation/SuspendConfirmation";

export default function FlagForReview() {
  return (
    <SuspendConfirmation
      title="Flag for review?"
      description="Review actions are not connected yet. This collaboration will not be flagged."
      triggerLabel="Flag for review"
      confirmLabel="Flag for review"
      onConfirm={() => { }}
      icon={<Flag className="h-12 w-12 text-[var(--hype-pink)]" aria-hidden="true" />}
      triggerClassName="w-full rounded-lg border border-[var(--hype-pink)] px-4 py-2 text-sm text-[var(--hype-muted)] hover:bg-[var(--hype-soft)]"
    />
  );
}
