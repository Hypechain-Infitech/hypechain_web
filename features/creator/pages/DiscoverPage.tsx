"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { campaigns } from "@/features/brand/data/campaings";

const control = "h-12 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 text-sm text-[var(--hype-text)] outline-none focus:border-[var(--hype-pink)]";
const platformNames: Record<string, string> = { INSTAGRAM: "Instagram", TIKTOK: "TikTok", YOUTUBE: "YouTube" };

export default function DiscoverPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [platform, setPlatform] = useState("");
  const active = campaigns.filter((campaign) => campaign.status === "ACTIVE");
  const categories = Array.from(new Set(active.map((campaign) => campaign.category).filter((value): value is string => Boolean(value))));
  const results = useMemo(() => campaigns.filter((campaign) => campaign.status === "ACTIVE" && (!category || campaign.category === category) && (!platform || campaign.platforms.some((item) => item === platform)) && [campaign.name, campaign.category, campaign.description].some((value) => value?.toLowerCase().includes(query.trim().toLowerCase()))), [category, platform, query]);

  return (
    <div className="mx-auto min-h-screen w-full max-w-[1500px] p-5 text-[var(--hype-text)] md:p-8">
      <header><p className="mb-3 text-xs font-bold uppercase text-[var(--hype-pink2)]">Discover</p><h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Find your next great partnership.</h1><p className="mt-3 text-sm text-[var(--hype-muted)]">Creator workspace · All dates in UTC</p></header>
      <div className="mt-8 flex flex-wrap items-end gap-4"><label className="min-w-0 flex-1 basis-72 text-sm font-medium">Search campaigns<input value={query} onChange={(event) => { setQuery(event.target.value); }} placeholder="Search campaign or category" className={`${control} mt-2 w-full`} /></label><select aria-label="Filter by category" value={category} onChange={(event) => { setCategory(event.target.value); }} className={`${control} min-w-40 flex-1 lg:flex-none`}><option value="">All categories</option>{categories.map((item) => <option key={item} value={item}>{item}</option>)}</select><select aria-label="Filter by platform" value={platform} onChange={(event) => { setPlatform(event.target.value); }} className={`${control} min-w-40 flex-1 lg:flex-none`}><option value="">All platforms</option>{Object.entries(platformNames).map(([key, name]) => <option key={key} value={key}>{name}</option>)}</select></div>
      <p className="mb-5 mt-7 text-sm text-[var(--hype-muted)]">{results.length} active sample {results.length === 1 ? "campaign" : "campaigns"}</p>
      {results.length ? <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{results.map((campaign) => <article key={campaign.id} className="flex flex-col overflow-hidden rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)]"><div className="flex min-h-[164px] flex-col justify-between rounded-lg bg-[var(--hype-soft)] p-6"><p className="text-xs font-semibold uppercase text-[var(--hype-pink2)]">{campaign.category ?? "Campaign"}</p><h2 className="mt-6 max-w-[240px] text-3xl font-semibold leading-tight">{campaign.name}</h2></div><div className="flex flex-1 flex-col p-6"><p className="text-xs font-medium text-[var(--hype-pink2)]">{campaign.category} · {campaign.platforms.map((item) => platformNames[item] ?? item).join(" + ")}</p><h3 className="mt-4 text-xl font-semibold">{campaign.name}</h3><p className="mt-2 text-sm leading-6 text-[var(--hype-muted)]">{campaign.headline ?? campaign.description}</p><div className="mt-10"><p className="text-xl font-semibold">{campaign.currency === "ETH" ? `${campaign.budget_eth} ETH` : new Intl.NumberFormat("en-US", { style: "currency", currency: campaign.currency }).format(campaign.budget_eth)} <span className="text-sm font-normal text-[var(--hype-muted)]">campaign budget</span></p><p className="mt-3 text-xs text-[var(--hype-muted)]">Deadline: {campaign.deadline ? new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${campaign.deadline.slice(0, 10)}T00:00:00Z`)) : "Not specified"}</p></div><Link href={`/creator/discover/${campaign.id}`} className="mt-7 block rounded-lg border border-[var(--hype-line)] px-4 py-3 text-center text-sm font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)] hover:text-[var(--hype-text)]">View campaign</Link></div></article>)}</div> : <p className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-8 text-center text-sm text-[var(--hype-muted)]">No campaigns match your filters.</p>}
      <p className="mt-8 text-xs leading-5 text-[var(--hype-muted)]">Sample campaigns are shown for preview. Eligibility and creator fees have not been confirmed.</p>
    </div>
  );
}
