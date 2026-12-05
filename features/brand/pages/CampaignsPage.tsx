"use client";

import { useMemo, useState } from "react";
import { ImageIcon } from "lucide-react";
import Link from "next/link";
import type { CampaignStatus } from "../types/campaigns";
import { campaigns, draftCampaign } from "../data/campaings";

type Tab = "All campaigns" | "Active" | "Drafts" | "Completed";
const tabs: { label: Tab; status?: CampaignStatus }[] = [
  { label: "All campaigns" },
  { label: "Active", status: "ACTIVE" },
  { label: "Drafts", status: "DRAFT" },
  { label: "Completed", status: "COMPLETED" },
];
const control =
  "h-11 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 text-sm text-[var(--hype-muted)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--hype-pink)]";
const formatDate = (date: string | null) =>
  date
    ? new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "2-digit",
        timeZone: "UTC",
      }).format(new Date(date.length === 10 ? `${date}T00:00:00Z` : `${date.replace(/Z$/, "")}Z`))
    : "—";

export default function CampaignsPage() {
  const [tab, setTab] = useState<Tab>("All campaigns");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("ALL");
  const [view, setView] = useState("grid");
  const visible = useMemo(
    () =>
      campaigns.filter((campaign) => {
        const tabStatus = tabs.find((item) => item.label === tab)?.status;
        return (
          (!tabStatus || campaign.status === tabStatus) &&
          (status === "ALL" || campaign.status === status) &&
          campaign.name.toLowerCase().includes(query.toLowerCase().trim())
        );
      }),
    [tab, query, status],
  );
  const showDraft =
    (tab === "All campaigns" || tab === "Drafts") &&
    (status === "ALL" || status === draftCampaign.status) &&
    draftCampaign.name.toLowerCase().includes(query.toLowerCase().trim());

  return (
    <div className="min-h-screen bg-[var(--hype-bg)] px-5 py-8 text-[var(--hype-text)] md:px-8">
      <div className="mx-auto max-w-[1500px]">
        <header className="flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="mb-3 text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
              Campaign management
            </p>
            <h1 className="text-3xl font-semibold tracking-tight">Campaigns</h1>
            <p className="mt-2 text-sm text-[var(--hype-muted)]">
              Turn your next big idea into a creator-led story.
            </p>
          </div>
          <Link
            href="/brand/campaigns/create"
            className="w-full rounded-lg bg-[var(--hype-pink)] px-8 py-3 text-center text-sm font-semibold text-white hover:opacity-90 sm:w-auto"
          >
            + Create campaign
          </Link>
        </header>
        <div
          className="mt-8 flex flex-wrap gap-x-7 gap-y-1 sm:gap-x-10"
          aria-label="Campaign categories"
        >
          {tabs.map((item) => {
            const count =
              item.label === "All campaigns"
                ? campaigns.length + 1
                : item.label === "Drafts"
                  ? campaigns.filter((campaign) => campaign.status === "DRAFT").length + 1
                  : campaigns.filter(
                      (campaign) => campaign.status === item.status,
                    ).length;
            return (
              <button
                key={item.label}
                type="button"
                aria-pressed={tab === item.label}
                onClick={() => setTab(item.label)}
                className={`border-b-[3px] px-0 pb-3 pt-3 text-sm font-semibold sm:pb-5 ${tab === item.label ? "border-[var(--hype-pink)] text-[var(--hype-pink2)]" : "border-transparent text-[var(--hype-muted)]"}`}
              >
                {item.label}<sup className="ml-1.5 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--hype-surface2)] px-1 text-[10px] leading-4">{count}</sup>
              </button>
            );
          })}
        </div>
        <div className="mb-6 mt-5 flex flex-wrap justify-between gap-3">
          <input
            aria-label="Search campaigns by name"
            placeholder="Search campaigns by name..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className={`${control} w-full sm:max-w-[420px]`}
          />
          <div className="flex flex-wrap gap-3">
            <select
              aria-label="Filter by status"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className={`${control} min-w-[150px]`}
            >
              <option value="ALL">All statuses</option>
              <option value="ACTIVE">Active</option>
              <option value="DRAFT">Draft</option>
              <option value="COMPLETED">Completed</option>
            </select>
            <select
              aria-label="Campaign date range"
              disabled
              title="Date filtering is not available yet"
              className={`${control} min-w-[150px]`}
            >
              <option>This month</option>
            </select>
            <select
              aria-label="Campaign view"
              value={view}
              onChange={(event) => setView(event.target.value)}
              className={`${control} min-w-[150px]`}
            >
              <option value="grid">Grid view</option>
              <option value="list">List view</option>
            </select>
          </div>
        </div>
        <div
          className={`grid gap-6 ${view === "grid" ? "md:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"}`}
        >
          {visible.map((campaign) => (
            <article
              key={campaign.id}
              className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-3"
            >
              <div
                className="relative flex h-44 items-center justify-center rounded-lg bg-[var(--hype-surface2)] text-[var(--hype-muted)]"
                aria-label="Campaign image placeholder"
              >
                <ImageIcon aria-hidden="true" size={32} strokeWidth={1.4} />
                <span className={`absolute left-3 top-3 rounded-md px-3 py-1 text-xs font-medium ${campaign.status === "ACTIVE" ? "bg-[var(--hype-green)]/10 text-[var(--hype-green)]" : "bg-[var(--hype-surface)] text-[var(--hype-muted)]"}`}>
                  <span aria-hidden="true">●</span> {campaign.status === "ACTIVE" ? "Live" : campaign.status === "DRAFT" ? "Draft" : "Completed"}
                </span>
              </div>
              <div className="px-2.5 pb-1.5 pt-6">
                <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
                  {campaign.category}
                </p>
                <h2 className="mt-4 text-xl font-semibold">{campaign.name}</h2>
                <p className="mt-1 text-xs text-[var(--hype-muted)]">
                  {formatDate(campaign.launch_at)} –{" "}
                  {formatDate(campaign.ends_at)}
                </p>
                <p className="mt-5 text-xs text-[var(--hype-muted)]">
                  {campaign.target_influencer_count} creators{" "}
                  <span className="mx-1">·</span> {campaign.platforms.join(" + ")}
                </p>
                <div
                  className="mt-8 h-1.5 overflow-hidden rounded-full bg-[var(--hype-soft)]"
                  role="progressbar"
                  aria-label={`${campaign.name} budget used`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={campaign.usedPercent}
                >
                  <div
                    className="h-full rounded-full bg-[var(--hype-pink)]"
                    style={{ width: `${campaign.usedPercent}%` }}
                  />
                </div>
                <div className="mt-3 flex justify-between gap-3 text-xs">
                  <span className="font-medium">
                    Budget{" "}
                    {campaign.currency === "ETH" ? `${campaign.budget_eth} ETH` : new Intl.NumberFormat("en-US", {
                      style: "currency",
                      currency: campaign.currency,
                      maximumFractionDigits: 0,
                    }).format(campaign.budget_eth)}
                  </span>
                  <span className="text-[var(--hype-muted)]">
                    {campaign.usedPercent}% used
                  </span>
                </div>
                <Link
                  href={`/brand/campaigns/${campaign.id}`}
                  className={`${control} mt-7 flex w-full items-center justify-center font-semibold hover:text-[var(--hype-text)]`}
                >
                  Manage campaign →
                </Link>
              </div>
            </article>
          ))}
        </div>
        {showDraft && (
          <section className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
            <div>
              <h2 className="font-semibold">{draftCampaign.name}</h2>
              <p className="mt-2 text-xs text-[var(--hype-muted)]">
                Draft · {draftCampaign.progress} · {draftCampaign.edited}
              </p>
            </div>
            <button
              disabled
              title="Campaign editing is not available yet"
              className={`${control} px-7 font-semibold`}
            >
              Continue editing →
            </button>
          </section>
        )}
        {visible.length === 0 && !showDraft && (
          <p className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-8 text-center text-sm text-[var(--hype-muted)]">
            No campaigns match your filters.
          </p>
        )}
        <p className="mt-4 text-xs text-[var(--hype-muted)]">
          Showing {visible.length + (showDraft ? 1 : 0)}{" "}
          {visible.length + (showDraft ? 1 : 0) === 1 ? "campaign" : "campaigns"} · Sample data
        </p>
      </div>
    </div>
  );
}
