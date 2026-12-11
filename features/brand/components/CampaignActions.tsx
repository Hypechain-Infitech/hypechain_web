"use client";

import DeleteConfirmation from "@/states/confirmation/DeleteConfirmation";
import SuspendConfirmation from "@/states/confirmation/SuspendConfirmation";

export default function CampaignActions() {
  return (
    <div className="mt-8 space-y-3">
      <SuspendConfirmation
        title="Put this campaign on hold?"
        description="Campaign suspension is not connected yet. No changes will be made."
        triggerLabel="Put campaign on hold"
        confirmLabel="Put on hold"
        triggerClassName="w-full rounded-lg border border-[var(--hype-pink)] bg-[var(--hype-soft)] px-4 py-3 text-sm font-medium text-white [[data-theme=light]_&]:text-[var(--hype-pink)] hover:opacity-90"
        onConfirm={() => {}}
      />
      <DeleteConfirmation
        title="Delete this campaign?"
        description="Campaign deletion is not connected yet. No changes will be made."
        triggerLabel="Delete campaign"
        triggerClassName="w-full rounded-lg bg-red-600 px-4 py-3 text-sm font-medium text-white hover:bg-red-700"
        onConfirm={() => {}}
      />
    </div>
  );
}
