"use client";

import Image from "next/image";
import Link from "next/link";
import { creators } from "@/features/brand/data/creators";
import { asterApplicationDetails } from "@/features/creator/data/applicationDetails";
import { useState } from "react";
import Confirmation from "@/states/confirmation/Confirmation";
import {
  brandApplications,
  type BrandApplicationStatus,
} from "@/features/brand/data/applications";

const tabs: BrandApplicationStatus[] = [
  "Needs review",
  "Shortlisted",
  "Accepted",
  "Declined",
];
const control =
  "rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-3 text-sm text-[var(--hype-muted)] focus:outline-[var(--hype-pink)]";

export default function ApplicationPage() {
  const [applications, setApplications] = useState(brandApplications);
  const [tab, setTab] = useState<BrandApplicationStatus>("Needs review");
  const [campaign, setCampaign] = useState("All campaigns");
  const [sort, setSort] = useState("Best match");
  const [selectedId, setSelectedId] = useState("maya");
  const [notice, setNotice] = useState("");
  const visible = applications
    .filter(
      (item) =>
        item.status === tab &&
        (campaign === "All campaigns" || item.campaign === campaign),
    )
    .sort((a, b) =>
      sort === "Best match" ? b.match - a.match : a.name.localeCompare(b.name),
    );
  const selected = visible.find((item) => item.id === selectedId) ?? visible[0];
  const creatorProfile = creators.find(
    (creator) => creator.name === selected?.name,
  );
  const csv = [
    "Name,Campaign,Followers,Engagement,Match,Status",
    ...applications.map((item) =>
      [
        item.name,
        item.campaign,
        item.followers,
        item.engagement,
        `${item.match}%`,
        item.status,
      ]
        .map((value) => `"${value.replaceAll('"', '""')}"`)
        .join(","),
    ),
  ].join("\n");
  function update(status: BrandApplicationStatus) {
    if (!selected) return;
    setApplications((items) =>
      items.map((item) =>
        item.id === selected.id ? { ...item, status } : item,
      ),
    );
    setNotice(
      `${selected.name} moved to ${status.toLowerCase()} in this preview. No change was submitted.`,
    );
  }
  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-8">
      <div className="mx-auto max-w-[1500px]">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
              Your next brand advocates
            </p>
            <h1 className="mt-3 text-3xl font-semibold">Applications</h1>
            <p className="mt-2 text-sm text-[var(--hype-muted)]">
              Find the creators who see your vision.
            </p>
          </div>
          <a
            href={`data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`}
            download="applications-preview.csv"
            className={`${control} text-center font-semibold`}
          >
            Export applications
          </a>
        </header>
        <div
          className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-b border-[var(--hype-line)]"
          aria-label="Filter applications by status"
        >
          {tabs.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setTab(item);
                setNotice("");
              }}
              aria-pressed={tab === item}
              className={`border-b-2 pb-4 text-sm font-medium ${tab === item ? "border-[var(--hype-pink)] text-[var(--hype-pink2)]" : "border-transparent text-[var(--hype-muted)]"}`}
            >
              {item}
              <sup className="ml-1 text-[10px]">
                {
                  applications.filter(
                    (application) => application.status === item,
                  ).length
                }
              </sup>
            </button>
          ))}
        </div>
        {notice && (
          <p role="status" className="mt-5 text-sm text-[var(--hype-pink2)]">
            {notice}
          </p>
        )}
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1.15fr_1fr]">
          <section>
            <div className="flex flex-wrap gap-4">
              <select
                aria-label="Filter by campaign"
                value={campaign}
                onChange={(e) => setCampaign(e.target.value)}
                className={control}
              >
                <option>All campaigns</option>
                {Array.from(
                  new Set(applications.map((item) => item.campaign)),
                ).map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
              <select
                aria-label="Sort applications"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className={control}
              >
                <option>Best match</option>
                <option>Name</option>
              </select>
            </div>
            <p className="mb-5 mt-7 text-xs text-[var(--hype-muted)]">
              {visible.length} sample{" "}
              {visible.length === 1 ? "application" : "applications"}
            </p>
            <div className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-2">
              {visible.length ? (
                visible.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => {
                      setSelectedId(item.id);
                    }}
                    aria-pressed={selected?.id === item.id}
                    className={`flex w-full items-center gap-4 rounded-lg p-4 text-left ${selected?.id === item.id ? "bg-[var(--hype-soft)]" : "hover:bg-[var(--hype-surface2)]"}`}
                  >
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt=""
                        width={44}
                        height={44}
                        className="h-11 w-11 rounded-lg object-cover"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[var(--hype-surface2)] font-semibold"
                      >
                        {item.name[0]}
                      </span>
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold">
                        {item.name}
                      </span>
                      <span className="mt-2 block text-xs text-[var(--hype-muted)]">
                        {item.campaign}
                      </span>
                      <span className="mt-2 block text-[11px] text-[var(--hype-muted)]">
                        {item.followers} followers · {item.engagement}{" "}
                        engagement
                      </span>
                    </span>
                    <span className="rounded-md bg-[var(--hype-green-soft)] px-3 py-1.5 text-xs text-[var(--hype-green)]">
                      {item.match}% fit
                    </span>
                  </button>
                ))
              ) : (
                <p className="p-6 text-sm text-[var(--hype-muted)]">
                  No sample applications in this view.
                </p>
              )}
            </div>
          </section>
          {selected && (
            <aside className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
              <div className="flex items-center gap-4">
                {selected.image ? (
                  <Image
                    src={selected.image}
                    alt=""
                    width={64}
                    height={64}
                    className="h-16 w-16 rounded-xl object-cover"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-[var(--hype-surface2)] text-xl font-semibold"
                  >
                    {selected.name[0]}
                  </span>
                )}
                <div>
                  <h2 className="text-xl font-semibold">{selected.name}</h2>
                  <p className="mt-1 text-xs text-[var(--hype-muted)]">
                    {[selected.handle, selected.location]
                      .filter(Boolean)
                      .join(" · ") || "Profile details unavailable"}
                  </p>
                </div>
              </div>
              <p className="mt-7 inline-block rounded-md bg-[var(--hype-green-soft)] px-3 py-1.5 text-xs text-[var(--hype-green)]">
                {selected.match}% brand match
              </p>
              <p className="mt-8 text-[10px] font-semibold uppercase text-[var(--hype-muted)]">
                Applied to
              </p>
              <p className="mt-3 font-semibold">{selected.campaign}</p>
              <p className="mt-8 text-[10px] font-semibold uppercase text-[var(--hype-muted)]">
                Why it fits
              </p>
              <p className="mt-4 text-sm leading-6">
                {asterApplicationDetails.why}
              </p>
              <p className="mt-7 text-[10px] font-semibold uppercase text-[var(--hype-muted)]">
                Creative approach
              </p>
              <p className="mt-4 text-sm leading-6">
                {asterApplicationDetails.approach}
              </p>
              <p className="mt-7 text-[10px] font-semibold uppercase text-[var(--hype-muted)]">
                Relevant work
              </p>
              <a
                href={`https://${asterApplicationDetails.work}`}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block break-all text-sm text-[var(--hype-pink2)] hover:underline"
              >
                {asterApplicationDetails.work}
              </a>
              <div className="mt-10 grid grid-cols-3 gap-3">
                {[
                  [selected.followers, "Followers"],
                  [selected.engagement, "Engagement"],
                  [selected.fee ?? "—", "Proposed fee"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <p className="text-xl font-semibold">{value}</p>
                    <p className="mt-1 text-[11px] text-[var(--hype-muted)]">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-8 text-xs text-[var(--hype-muted)]">
                Audience: {selected.audience ?? "Not available"}
              </p>
              {tab === "Needs review" && (
                <div className="mt-8 flex gap-3">
                  <Confirmation
                    title="Shortlist this application?"
                    description={`Move ${selected.name}'s application to the shortlist? This change is available for this session.`}
                    triggerLabel="Shortlist"
                    confirmLabel="Shortlist"
                    onConfirm={() => update("Shortlisted")}
                    triggerClassName={`${control} flex-1 border-[var(--hype-pink)] font-semibold`}
                  />
                  {creatorProfile ? (
                    <Link
                      href={`/brand/creators/${creatorProfile.id}`}
                      className="flex-[2] rounded-lg bg-[var(--hype-pink)] px-4 py-3 text-center text-sm font-semibold text-white hover:bg-[var(--hype-pink2)]"
                    >
                      View creator profile
                    </Link>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="flex-[2] cursor-not-allowed rounded-lg bg-[var(--hype-pink)] px-4 py-3 text-sm font-semibold text-white opacity-60"
                      title="Creator profile unavailable"
                    >
                      Profile unavailable
                    </button>
                  )}
                </div>
              )}
              {tab === "Shortlisted" && (
                <div className="mt-8">
                  <Confirmation
                    title="Send Offer Letter?"
                    description={`Review and send the offer letter to ${selected.name}.`}
                    triggerLabel="Send offer letter"
                    confirmLabel="Send offer letter"
                    confirmDisabled
                    onConfirm={() => {}}
                    triggerClassName="w-full rounded-lg bg-[var(--hype-pink)] px-4 py-3 text-sm font-semibold text-white hover:bg-[var(--hype-pink2)]"
                  />
                </div>
              )}
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
