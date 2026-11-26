"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  studioStatuses,
  studioSubmissions,
  type StudioStatus,
} from "@/features/brand/data/studio";

export default function StudioPage() {
  const [status, setStatus] = useState<StudioStatus>("Awaiting review");
  const results = studioSubmissions.filter((item) => item.status === status);
  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-8">
      <div className="mx-auto max-w-[1500px]">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
              Keep the story on brand
            </p>
            <h1 className="mt-3 text-3xl font-semibold">Content review</h1>
            <p className="mt-2 text-sm text-[var(--hype-muted)]">
              A little feedback. A stronger story.
            </p>
          </div>
          <span className="rounded-md bg-[var(--hype-soft)] px-3 py-2 text-xs text-[var(--hype-amber)]">
            {
              studioSubmissions.filter(
                (item) => item.status === "Awaiting review",
              ).length
            }{" "}
            awaiting review
          </span>
        </header>
        <div
          className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-b border-[var(--hype-line)]"
          aria-label="Filter content by status"
        >
          {studioStatuses.map((item) => (
            <button
              type="button"
              key={item}
              aria-pressed={status === item}
              onClick={() => setStatus(item)}
              className={`border-b-2 pb-4 text-sm font-medium ${status === item ? "border-[var(--hype-pink)] text-[var(--hype-pink2)]" : "border-transparent text-[var(--hype-muted)]"}`}
            >
              {item}
              <sup className="ml-1 text-[10px]">
                {
                  studioSubmissions.filter((entry) => entry.status === item)
                    .length
                }
              </sup>
            </button>
          ))}
        </div>
        <p className="mt-7 text-sm text-[var(--hype-muted)]">
          Select a submission to review its details.
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {results.map((item) => (
            <Link
              href={`/brand/studio/${item.id}`}
              key={item.id}
              className="group flex min-h-[190px] flex-col rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5 transition-colors hover:border-[var(--hype-pink)]"
            >
              <div className="flex items-center gap-3">
                <Image
                  src={item.image}
                  alt=""
                  width={44}
                  height={44}
                  className="h-11 w-11 rounded-lg object-cover"
                />
                <div>
                  <p className="text-sm font-semibold">{item.creator}</p>
                  <p className="mt-1 text-xs text-[var(--hype-muted)]">
                    {item.campaign}
                  </p>
                </div>
              </div>
              <h2 className="mt-6 text-lg font-semibold">{item.title}</h2>
              <p className="mt-2 text-xs text-[var(--hype-muted)]">
                {item.format} · {item.version} · {item.submitted}
              </p>
              <span className="mt-auto pt-5 text-sm font-semibold text-[var(--hype-pink2)] group-hover:underline">
                View submission →
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-8 text-xs text-[var(--hype-muted)]">
          Sample submissions for preview only.
        </p>
      </div>
    </div>
  );
}
