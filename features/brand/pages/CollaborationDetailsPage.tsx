"use client";
import Link from "next/link";
import { useState } from "react";
import type { collaborations } from "@/features/creator/data/collaborations";
import CollaboratorOverview from "../components/CollaboratorOverview";
import CollaboratorBrief from "../components/CollaboratorBrief";
import CollaboratorDeliverables from "../components/CollaboratorDeliverables";
import CollaboratorConversation from "../components/CollaboratorConversetion";
import CollaboratorPerformance from "../components/CollaboratorPerformance";
import CreatorsSections from "../components/CreatorsSections";

const tabs = [
  "Overview",
  "Brief",
  "Deliverables",
  "Conversation",
  "Creators",
  "Performance",
] as const;
type Tab = (typeof tabs)[number];
export default function CollaborationDetailsPage({
  collaboration,
}: {
  collaboration: (typeof collaborations)[number];
}) {
  const [tab, setTab] = useState<Tab>("Overview");
  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
              Collaborations
            </p>
            <h1 className="mt-3 text-3xl font-semibold">
              {collaboration.brand} · {collaboration.title}
            </h1>
            <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
              Creator workspace · All times in UTC
            </p>
          </div>
          <Link
            href="/brand/collaborations"
            className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-3 text-sm font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)]"
          >
            Back to collaborations
          </Link>
        </header>
        <span className="mt-8 inline-block rounded-md bg-[#10291d] px-3 py-1.5 text-xs text-[var(--hype-green)]">
          Active collaboration
        </span>
        <nav
          aria-label="Collaboration sections"
          className="mt-8 flex flex-wrap gap-x-8 gap-y-3"
        >
          {tabs.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={tab === item}
              onClick={() => setTab(item)}
              className={`text-sm text-[var(--hype-pink2)] hover:underline ${tab === item ? "font-semibold" : "font-medium"}`}
            >
              {item}
            </button>
          ))}
        </nav>
        {tab === "Overview" && (
          <CollaboratorOverview
            collaboration={collaboration}
            onConversation={() => setTab("Conversation")}
          />
        )}
        {tab === "Brief" && <CollaboratorBrief collaboration={collaboration} />}
        {tab === "Deliverables" && (
          <CollaboratorDeliverables collaboration={collaboration} />
        )}
        {tab === "Conversation" && (
          <CollaboratorConversation collaboration={collaboration} />
        )}
        {tab === "Creators" && <CreatorsSections collaboration={collaboration} />}
        {tab === "Performance" && (
          <CollaboratorPerformance collaboration={collaboration} />
        )}
        <p className="mt-8 text-xs text-[var(--hype-muted)]">
          Sample collaboration for preview only.
        </p>
      </div>
    </div>
  );
}
