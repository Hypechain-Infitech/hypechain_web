"use client";

import { useMemo, useRef, useState } from "react";
import { Bookmark, UserRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { creators, creatorRelationships } from "../data/creators";
import { campaigns } from "../data/campaings";

const selectClass =
  "h-11 min-w-0 flex-1 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 text-sm text-[var(--hype-muted)] outline-none focus:border-[var(--hype-pink)]";

export default function CreatorsPage() {
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("");
  const [niche, setNiche] = useState("");
  const [platform, setPlatform] = useState("");
  const [location, setLocation] = useState("");
  const [followers, setFollowers] = useState("");
  const [sort, setSort] = useState("match");
  const [saved, setSaved] = useState<string[]>([]);
  const [savedOnly, setSavedOnly] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [inviteCreator, setInviteCreator] = useState("");
  const [inviteCampaign, setInviteCampaign] = useState("");
  const [inviteMessage, setInviteMessage] = useState("");
  const [cancelledInvites, setCancelledInvites] = useState<string[]>([]);
  const [view, setView] = useState<"discover" | "invited" | "working">(
    "discover",
  );
  const results = useMemo(
    () =>
      creators
        .filter((creator) => {
          const text = [
            creator.name,
            creator.instagram,
            creator.tiktok,
            creator.location,
            ...creator.niches,
          ]
            .join(" ")
            .toLowerCase();
          return (
            text.includes(search.trim().toLowerCase()) &&
            (!niche || creator.niches.includes(niche)) &&
            (!platform ||
              (platform === "Instagram"
                ? Boolean(creator.instagram)
                : platform === "TikTok"
                  ? Boolean(creator.tiktok)
                  : Boolean(creator.youtube))) &&
            (!location || creator.location === location) &&
            (!followers ||
              (creator.followers >= 10000 && creator.followers <= 500000)) &&
            (!savedOnly || saved.includes(creator.id))
          );
        })
        .sort((a, b) =>
          sort === "followers"
            ? b.followers - a.followers
            : sort === "engagement"
              ? b.engagement - a.engagement
              : b.match - a.match,
        ),
    [search, niche, platform, location, followers, savedOnly, saved, sort],
  );
  const niches = Array.from(
    new Set(creators.flatMap((creator) => creator.niches)),
  ).sort();

  return (
    <div className="mx-auto min-h-screen w-full max-w-[1500px] p-5 text-[var(--hype-text)] md:p-8">
      <header className="flex flex-wrap items-center justify-between gap-5">
        <div>
          <p className="mb-3 text-xs font-bold uppercase text-[var(--hype-pink2)]">
            Find your people
          </p>
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Discover creators
          </h1>
          <p className="mt-2 text-sm text-[var(--hype-muted)]">
            The right voices. The right audience. Real brand affinity.
          </p>
        </div>
        {view === "discover" && (
          <button
            type="button"
            aria-pressed={savedOnly}
            onClick={() => setSavedOnly(!savedOnly)}
            className={`rounded-lg border px-6 py-3 text-sm font-semibold ${savedOnly ? "border-[var(--hype-pink)] text-[var(--hype-pink2)]" : "border-[var(--hype-line)] text-[var(--hype-muted)]"}`}
          >
            Saved creators <span className="ml-1">{saved.length}</span>
          </button>
        )}
      </header>
      <nav
        aria-label="Creator sections"
        className="mt-8 flex gap-7 overflow-x-auto border-b border-[var(--hype-line)] sm:gap-10"
      >
        {(
          [
            ["discover", "Discover creators"],
            ["invited", "Invited"],
            ["working", "Working with"],
          ] as const
        ).map(([key, title]) => (
          <button
            key={key}
            type="button"
            aria-current={view === key ? "page" : undefined}
            onClick={() => setView(key)}
            className={`shrink-0 border-b-[3px] pb-4 text-sm font-semibold ${view === key ? "border-[var(--hype-pink)] text-[var(--hype-pink2)]" : "border-transparent text-[var(--hype-muted)] hover:text-[var(--hype-text)]"}`}
          >
            {title}
          </button>
        ))}
      </nav>
      {view === "discover" ? (
        <>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setSearch(query);
            }}
            className="mt-8 flex flex-wrap gap-2 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-2"
          >
            <label className="sr-only" htmlFor="creator-search">
              Search creators
            </label>
            <input
              id="creator-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name, niche, location or keyword..."
              className="min-w-0 flex-1 basis-48 bg-transparent px-3 py-2 text-sm outline-none placeholder:text-[var(--hype-muted)]"
            />
            <button
              type="submit"
              className="rounded-lg bg-[var(--hype-pink)] px-8 py-3 text-sm font-semibold text-white hover:opacity-90"
            >
              Search creators
            </button>
          </form>
          <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <select
              aria-label="Filter by niche"
              className={selectClass}
              value={niche}
              onChange={(event) => setNiche(event.target.value)}
            >
              <option value="">All niches</option>
              {niches.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <select
              aria-label="Filter by platform"
              className={selectClass}
              value={platform}
              onChange={(event) => setPlatform(event.target.value)}
            >
              <option value="">All platforms</option>
              <option>Instagram</option>
              <option>TikTok</option>
              <option>YouTube</option>
            </select>
            <select
              aria-label="Filter by location"
              className={selectClass}
              value={location}
              onChange={(event) => setLocation(event.target.value)}
            >
              <option value="">All locations</option>
              {Array.from(new Set(creators.map((creator) => creator.location))).sort().map((place) => <option key={place}>{place}</option>)}
            </select>
            <select
              aria-label="Filter by followers"
              className={selectClass}
              value={followers}
              onChange={(event) => setFollowers(event.target.value)}
            >
              <option value="">All followers</option>
              <option value="10k-500k">10k–500k followers</option>
            </select>
          </div>
          <div className="mb-5 mt-7 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold">
              {results.length} sample{" "}
              {results.length === 1 ? "creator" : "creators"}
            </p>
            <label className="text-xs text-[var(--hype-muted)]">
              Sort by:{" "}
              <select
                className="bg-[var(--hype-bg)] py-1 text-xs outline-none"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
              >
                <option value="match">Sample match</option>
                <option value="followers">Followers</option>
                <option value="engagement">Engagement</option>
              </select>
            </label>
          </div>
          {results.length ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {results.map((creator) => (
                <article
                  key={creator.id}
                  className="flex flex-col rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-3"
                >
                  <div className="relative flex h-48 items-center justify-center rounded-lg bg-[var(--hype-surface2)] text-[var(--hype-muted)]">
                    {creator.image ? (
                      <Image
                        src={creator.image}
                        alt={`Portrait of ${creator.name}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                        className="rounded-lg object-cover"
                      />
                    ) : (
                      <UserRound
                        size={52}
                        strokeWidth={1.2}
                        aria-hidden="true"
                      />
                    )}
                    <span className="absolute left-3 top-3 rounded-md bg-[var(--hype-green)]/10 px-3 py-1 text-xs text-[var(--hype-green)]">
                      {creator.match}% match
                    </span>
                    <button
                      type="button"
                      aria-label={`${saved.includes(creator.id) ? "Remove" : "Save"} ${creator.name}`}
                      aria-pressed={saved.includes(creator.id)}
                      onClick={() =>
                        setSaved((current) =>
                          current.includes(creator.id)
                            ? current.filter((id) => id !== creator.id)
                            : [...current, creator.id],
                        )
                      }
                      className="absolute right-3 top-3 rounded-lg bg-[var(--hype-surface)] p-2 text-[var(--hype-pink2)]"
                    >
                      <Bookmark
                        size={16}
                        fill={
                          saved.includes(creator.id) ? "currentColor" : "none"
                        }
                      />
                    </button>
                  </div>
                  <div className="flex flex-1 flex-col px-1.5 pb-1 pt-5">
                    <h2 className="text-lg font-semibold">{creator.name}</h2>
                    <p className="mt-1 text-xs text-[var(--hype-muted)]">
                      {creator.instagram ?? creator.tiktok}
                    </p>
                    <p className="mt-4 text-xs font-medium text-[var(--hype-pink2)]">
                      {creator.niches.join(" · ")}
                    </p>
                    <div className="mt-8 grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-xl font-semibold">
                          {Intl.NumberFormat("en-US", {
                            notation: "compact",
                            maximumFractionDigits: 1,
                          }).format(creator.followers)}
                        </p>
                        <p className="mt-1 text-xs text-[var(--hype-muted)]">
                          Followers
                        </p>
                      </div>
                      <div>
                        <p className="text-xl font-semibold">
                          {creator.engagement}%
                        </p>
                        <p className="mt-1 text-xs text-[var(--hype-muted)]">
                          Engagement
                        </p>
                      </div>
                    </div>
                    <p className="mt-6 text-xs text-[var(--hype-muted)]">
                      {[
                        creator.instagram && "Instagram",
                        creator.tiktok && "TikTok",
                        creator.youtube && "YouTube",
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                    <button
                      type="button"
                      onClick={() => { setInviteCreator(creator.name); setInviteCampaign(""); setInviteMessage(""); dialogRef.current?.showModal(); }}
                      className="mt-7 w-full rounded-lg bg-[var(--hype-pink)] px-4 py-3 text-sm font-semibold text-white hover:opacity-90"
                    >
                      Invite to campaign
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-8 text-center text-sm text-[var(--hype-muted)]">
              No creators match your filters.
            </p>
          )}
        </>
      ) : (
        <section className="mt-8">
          <h2 className="text-lg font-semibold">
            {view === "invited"
              ? "Invited creators"
              : "Creators you’re working with"}
          </h2>
          <p className="mt-2 text-sm text-[var(--hype-muted)]">
            Sample {view === "invited" ? "invitations" : "collaborations"} · Not
            connected to live data{view === "invited" && " · Cancellations affect this preview only"}
          </p>
          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {creatorRelationships
              .filter((item) => item.status === view && (item.status !== "invited" || !cancelledInvites.includes(item.creatorId)))
              .map((item) => {
                const creator = creators.find(
                  (person) => person.id === item.creatorId,
                );
                if (!creator) return null;
                return (
                  <article
                    key={item.creatorId}
                    className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5"
                  >
                    <div className="flex items-start gap-4">
                      <div className="relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full bg-[var(--hype-surface2)] text-[var(--hype-muted)]">
                        {creator.image ? (
                          <Image
                            src={creator.image}
                            alt={`Portrait of ${creator.name}`}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        ) : (
                          <UserRound size={22} aria-hidden="true" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-semibold">{creator.name}</h3>
                        <p className="mt-1 text-xs text-[var(--hype-muted)]">
                          {creator.instagram ??
                            creator.tiktok ??
                            creator.youtube}
                        </p>
                        <p className="mt-3 text-xs text-[var(--hype-pink2)]">
                          {creator.niches.join(" · ")}
                        </p>
                      </div>
                    </div>
                    <div className="mt-5 border-t border-[var(--hype-line)] pt-4">
                      <p className="text-sm font-medium">{item.campaign}</p>
                      <p className="mt-2 text-xs text-[var(--hype-muted)]">
                        {item.detail}
                      </p>
                      {item.status === "invited" && <button type="button" onClick={() => setCancelledInvites(current => [...current, item.creatorId])} aria-label={`Cancel sample invitation for ${creator.name}`} className="mt-4 w-full rounded-lg border border-[var(--hype-line)] px-4 py-2 text-sm font-medium text-[var(--hype-muted)] hover:border-[var(--hype-pink)] hover:text-[var(--hype-text)]">Cancel invitation</button>}
                      {item.status === "working" && <Link href={`/brand/creators/${creator.id}/manage-creator`} aria-label={`Manage ${creator.name}`} className="mt-4 block w-full rounded-lg bg-[var(--hype-pink)] px-4 py-2 text-center text-sm font-semibold text-white hover:opacity-90">Manage creator</Link>}
                    </div>
                  </article>
                );
              })}
          </div>
          {view === "invited" && creatorRelationships.filter(item => item.status === "invited").every(item => cancelledInvites.includes(item.creatorId)) && <p className="mt-5 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-8 text-center text-sm text-[var(--hype-muted)]">No sample invitations remain.</p>}
        </section>
      )}
      <dialog ref={dialogRef} aria-labelledby="invite-title" className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 text-[var(--hype-text)] backdrop:bg-black/70">
        <h2 id="invite-title" className="text-xl font-semibold">Invite {inviteCreator}</h2>
        <p className="mt-2 text-sm text-[var(--hype-muted)]">Choose a campaign and prepare a message for this creator.</p>
        <label className="mt-6 block text-sm font-medium">Campaign<select value={inviteCampaign} onChange={event => setInviteCampaign(event.target.value)} className="mt-2 h-11 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface2)] px-3 text-sm"><option value="">Select a campaign</option>{campaigns.filter(campaign => campaign.status === "ACTIVE").map(campaign => <option key={campaign.id} value={campaign.id}>{campaign.name}</option>)}</select></label>
        <label className="mt-5 block text-sm font-medium">Message <span className="text-[var(--hype-muted)]">(optional)</span><textarea value={inviteMessage} onChange={event => setInviteMessage(event.target.value)} className="mt-2 min-h-24 w-full resize-y rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface2)] p-3 text-sm outline-none focus:border-[var(--hype-pink)]" placeholder="Introduce your campaign" /></label>
        <p className="mt-4 text-xs text-[var(--hype-muted)]">Invitations are not connected yet; this message will not be sent.</p>
        <div className="mt-6 flex justify-end gap-3"><button type="button" onClick={() => dialogRef.current?.close()} className="rounded-lg border border-[var(--hype-line)] px-5 py-2.5 text-sm">Close</button><button type="button" disabled title="Invitation sending is not connected yet" className="cursor-not-allowed rounded-lg bg-[var(--hype-pink)] px-5 py-2.5 text-sm font-semibold text-white opacity-60">Send invitation</button></div>
      </dialog>
    </div>
  );
}
