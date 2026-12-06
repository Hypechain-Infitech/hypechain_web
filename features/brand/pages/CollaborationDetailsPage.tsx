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
import CollaboratorVideos from "../components/CollaboratorVideos";

const tabs = [
  "Overview",
  "Brief",
  "Deliverables",
  "Conversation",
  "Creators",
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
    <div className="min-h-[calc(100vh-72px)] min-w-0 bg-[var(--hype-bg)] px-4 pb-16 pt-6 text-[var(--hype-text)] sm:px-6 md:px-9 md:pb-20 md:pt-9">
      <div className="mx-auto min-w-0 max-w-[1400px]">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
              Collaborations
            </p>
            <h1 className="mt-3 break-words text-2xl font-semibold sm:text-3xl">
              {collaboration.brand} · {collaboration.title}
            </h1>
            <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
              Creator workspace · All times in UTC
            </p>
          </div>
          <Link
            href="/brand/collaborations"
            className="w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-3 text-center text-sm font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)] sm:w-auto"
          >
            Back to collaborations
          </Link>
        </header>
        <span className="mt-8 inline-block rounded-md bg-[var(--hype-green-soft)] px-3 py-1.5 text-xs text-[var(--hype-green)]">
          Active collaboration
        </span>
        <nav
          aria-label="Collaboration sections"
          className="mt-6 flex flex-wrap gap-x-6 gap-y-1 border-b border-[var(--hype-line)] sm:mt-8 sm:gap-x-8"
        >
          {tabs.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={tab === item}
              onClick={() => setTab(item)}
              className={`shrink-0 border-b-2 px-1 pb-3 pt-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--hype-pink2)] ${tab === item ? "border-[var(--hype-pink2)] font-semibold text-[var(--hype-pink2)]" : "border-transparent font-medium text-[var(--hype-muted)] hover:text-[var(--hype-pink2)]"}`}
            >
              {item}
            </button>
          ))}
        </nav>
        {tab === "Overview" && (
          <>
            <div className="mt-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
              {[
                { label: "Budget", value: "1.5 ETH" },
                { label: "Per Creator", value: "0.185 ETH" },
                { label: "Creators Hired", value: "1 / 10" },
                { label: "Total Paid Out", value: "0.1850 ETH" },
              ].map((item) => (
                <section
                  key={item.label}
                  className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5"
                >
                  <h2 className="text-sm text-[var(--hype-muted)]">
                    {item.label}
                  </h2>
                  <p className="mt-3 text-xl font-semibold sm:text-2xl">
                    {item.value}
                  </p>
                </section>
              ))}
            </div>
            <CollaboratorOverview collaboration={collaboration} />
          </>
        )}
        {tab === "Brief" && <CollaboratorBrief collaboration={collaboration} />}
        {tab === "Deliverables" && (
          <CollaboratorDeliverables collaboration={collaboration} />
        )}
        {tab === "Conversation" && (
          <CollaboratorConversation collaboration={collaboration} />
        )}
        {tab === "Creators" && (
          <CreatorsSections collaboration={collaboration} />
        )}
        {tab === "Published" && (
          <CollaboratorVideos collaboration={collaboration} />
        )}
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
