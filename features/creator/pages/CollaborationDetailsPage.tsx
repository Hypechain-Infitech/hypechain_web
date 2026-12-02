"use client";
import Link from "next/link";
import { useState } from "react";
import type { collaborations } from "@/features/creator/data/collaborations";
import CollaboratorOverview from "@/features/creator/components/CollaboratorOverview";
import CollaboratorBrief from "@/features/creator/components/CollaboratorBrief";
import CollaboratorDeliverables from "@/features/creator/components/CollaboratorDeliverables";
import CollaboratorConversation from "@/features/creator/components/CollaboratorConversetion";
import CollaboratorPerformance from "@/features/creator/components/CollaboratorPerformance";
import CollaboratorVideos from "../components/CollaboratorVideos";

const tabs = [
  "Overview",
  "Brief",
  "Deliverables",
  "Conversation",
  "Published",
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
              {collaboration.brand} Â· {collaboration.title}
            </h1>
            <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
              Creator workspace Â· All times in UTC
            </p>
          </div>
          <Link
            href="/creator/collaborations"
            className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-3 text-sm font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)]"
          >
            Back to collaborations
          </Link>
        </header>
        <span className="mt-8 inline-block rounded-md bg-[var(--hype-green-soft)] px-3 py-1.5 text-xs text-[var(--hype-green)]">
          Active collaboration
        </span>
        <nav
          aria-label="Collaboration sections"
          className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-b border-[var(--hype-line)]"
        >
          {tabs.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={tab === item}
              onClick={() => setTab(item)}
  
              className={`border-b-2 pb-4 text-sm font-medium ${tab === item ? "border-[var(--hype-pink)] text-[var(--hype-pink2)]" : "border-transparent text-[var(--hype-muted)]"}`}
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
        {tab === "Published" && (
          <CollaboratorVideos collaboration={collaboration} />
        )}
        {tab === "Performance" && (
          <CollaboratorPerformance collaboration={collaboration} />
        )}
      </div>
    </div>
  );
}
