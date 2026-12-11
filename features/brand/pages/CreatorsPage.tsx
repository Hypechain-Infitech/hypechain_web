"use client";

import { useEffect, useMemo, useState } from "react";
import { Bookmark, MapPin, UserRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { creators, creatorRelationships } from "../data/creators";
import BrandCreatorsLoadingPage from "@/states/loading/BrandCreatorsLoadingPage";

const selectClass =
  "h-11 min-w-0 flex-1 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 text-sm text-[var(--hype-muted)] outline-none focus:border-[var(--hype-pink)]";

export default function CreatorsPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("");
  const [niche, setNiche] = useState("");
  const [platform, setPlatform] = useState("");
  const [location, setLocation] = useState("");
  const [followers, setFollowers] = useState("");
  const [sort, setSort] = useState("match");
  const [saved, setSaved] = useState<string[]>([]);
  const [savedOnly, setSavedOnly] = useState(false);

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

  useEffect(() => {
    // Temporary delay for previewing the loading screen.
    const timer = setTimeout(() => setIsLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) return <BrandCreatorsLoadingPage />;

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
              {Array.from(new Set(creators.map((creator) => creator.location)))
                .sort()
                .map((place) => (
                  <option key={place}>{place}</option>
                ))}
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
            <div className="grid gap-4">
              {results.map((creator) => (
                <article
                  key={creator.id}
                  className="flex flex-col rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] shadow-sm sm:flex-row"
                >
                  <div className="flex shrink-0 flex-col items-center justify-center border-b border-[var(--hype-line)] px-6 py-5 sm:w-44 sm:border-b-0 sm:border-r">
                    <div className="relative grid h-24 w-24 place-items-center overflow-hidden rounded-full bg-[var(--hype-surface2)] text-[var(--hype-muted)]">
                      {creator.image ? (
                        <Image
                          src={creator.image}
                          alt={`Portrait of ${creator.name}`}
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      ) : (
                        <UserRound
                          size={42}
                          strokeWidth={1.2}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div className="mt-3 flex items-center justify-center gap-2">
                      {(
                        [
                          ["Instagram", creator.instagram, "instagram"],
                          ["TikTok", creator.tiktok, "tiktok"],
                          ["YouTube", creator.youtube, "youtube"],
                        ] as const
                      ).map(
                        ([name, handle, icon]) =>
                          handle && (
                            <span
                              key={icon}
                              title={`${name}: ${handle}`}
                              aria-label={`${name}: ${handle}`}
                            >
                              <Image
                                src={`/socials/${icon}.svg`}
                                alt=""
                                width={18}
                                height={18}
                              />
                            </span>
                          ),
                      )}
                    </div>
                    <p className="mt-2 text-center text-xs text-[var(--hype-muted)]">
                      <MapPin
                        size={13}
                        className="mr-1 inline-block align-text-bottom"
                        aria-hidden="true"
                      />
                      {creator.location}
                    </p>
                  </div>
                  <div className="min-w-0 flex-1 px-6 py-5">
                    <h2 className="text-xl font-semibold">{creator.name}</h2>
                    <p className="mt-1 text-sm text-[var(--hype-muted)]">
                      {creator.bio || "No creator bio available."}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {creator.niches.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-[var(--hype-surface2)] px-2 py-1 text-xs text-[var(--hype-muted)]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 grid grid-cols-3 gap-3">
                      <div>
                        <p className="text-xs text-[var(--hype-muted)]">
                          Followers
                        </p>
                        <p className="mt-1 text-sm font-bold text-[var(--hype-pink2)]">
                          {Intl.NumberFormat("en-US", {
                            notation: "compact",
                            maximumFractionDigits: 1,
                          }).format(creator.followers)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[var(--hype-muted)]">
                          Engagement
                        </p>
                        <p className="mt-1 text-sm font-bold text-[var(--hype-pink2)]">
                          {creator.engagement}%
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[var(--hype-muted)]">
                          Est. avg. engagements per post
                        </p>
                        <p className="mt-1 text-sm font-bold text-[var(--hype-pink2)]">
                          {Intl.NumberFormat("en-US").format(
                            Math.round(
                              (creator.followers * creator.engagement) / 100,
                            ),
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 border-t border-[var(--hype-line)] p-4 sm:w-36 sm:flex-col sm:justify-between sm:border-l sm:border-t-0">
                    <button
                      type="button"
                      aria-pressed={saved.includes(creator.id)}
                      aria-label={`${saved.includes(creator.id) ? "Remove" : "Save"} ${creator.name}${saved.includes(creator.id) ? " from saved creators" : ""}`}
                      onClick={() =>
                        setSaved((current) =>
                          current.includes(creator.id)
                            ? current.filter((id) => id !== creator.id)
                            : [...current, creator.id],
                        )
                      }
                      className="self-end p-2 text-[var(--hype-pink)] hover:opacity-75"
                    >
                      <Bookmark
                        size={20}
                        fill={
                          saved.includes(creator.id) ? "currentColor" : "none"
                        }
                        aria-hidden="true"
                      />
                    </button>
                    <Link
                      href={`/brand/creators/${creator.id}`}
                      className="flex flex-1 items-center justify-center rounded-full border border-[var(--hype-pink)] px-3 py-2 text-center text-xs font-semibold text-[var(--hype-pink)] hover:bg-[var(--hype-pink)] hover:text-white sm:flex-none"
                    >
                      View profile
                    </Link>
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
            connected to live data
            {view === "invited" && " · Cancellations affect this preview only"}
          </p>
          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {creatorRelationships
              .filter(
                (item) =>
                  item.status === view &&
                  (item.status !== "invited" ||
                    !cancelledInvites.includes(item.creatorId)),
              )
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
                      {item.status === "invited" && (
                        <button
                          type="button"
                          onClick={() =>
                            setCancelledInvites((current) => [
                              ...current,
                              item.creatorId,
                            ])
                          }
                          aria-label={`Cancel sample invitation for ${creator.name}`}
                          className="mt-4 w-full rounded-lg border border-[var(--hype-line)] px-4 py-2 text-sm font-medium text-[var(--hype-muted)] hover:border-[var(--hype-pink)] hover:text-[var(--hype-text)]"
                        >
                          Cancel invitation
                        </button>
                      )}
                      {item.status === "working" && (
                        <Link
                          href={`/brand/creators/${creator.id}/manage-creator`}
                          aria-label={`Manage ${creator.name}`}
                          className="mt-4 block w-full rounded-lg bg-[var(--hype-pink)] px-4 py-2 text-center text-sm font-semibold text-white hover:opacity-90"
                        >
                          Manage creator
                        </Link>
                      )}
                    </div>
                  </article>
                );
              })}
          </div>
          {view === "invited" &&
            creatorRelationships
              .filter((item) => item.status === "invited")
              .every((item) => cancelledInvites.includes(item.creatorId)) && (
              <p className="mt-5 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-8 text-center text-sm text-[var(--hype-muted)]">
                No sample invitations remain.
              </p>
            )}
        </section>
      )}
    </div>
  );
}
