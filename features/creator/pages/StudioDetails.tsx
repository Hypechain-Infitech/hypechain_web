"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { creatorSubmissions } from "@/features/creator/data/studio";

type Submission = (typeof creatorSubmissions)[number];
const socialPlatforms = [
  { name: "Instagram", iconSrc: "/socials/instagram.svg" },
  { name: "TikTok", iconSrc: "/socials/tiktok.svg" },
  { name: "YouTube", iconSrc: "/socials/youtube.svg" },
];

export default function StudioDetails({
  submission,
}: {
  submission: Submission;
}) {
  const versions = submission.versions ?? [submission];
  const [selectedVersion, setSelectedVersion] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const [publishNotice, setPublishNotice] = useState("");
  const [isPublishModalOpen, setIsPublishModalOpen] = useState(false);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [publishError, setPublishError] = useState("");
  const active = versions[selectedVersion];
  const media = active.media;
  const latestNumber = Number(submission.version.match(/\d+/)?.[0]);
  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-start">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
              Studio
            </p>
            <h1 className="mt-3 break-words text-2xl font-semibold leading-tight tracking-[-0.02em] sm:text-[30px]">
              {submission.title}
            </h1>
            <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
              {submission.campaign} · {active.version} · All times in UTC
            </p>
          </div>
          <Link
            href="/creator/studio"
            className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-3 text-center text-sm font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)]"
          >
            Back to studio
          </Link>
        </header>
        <div className="mt-7 flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
          <span className="self-start rounded-md bg-[var(--hype-soft)] px-3 py-1.5 text-xs text-[var(--hype-amber)]">
            {active.status === "Awaiting review" ? "In review" : active.status}
          </span>
          {(submission.status === "Changes requested" ||
            active.status === "Approved") && (
            <div className="flex flex-wrap gap-3">
              {submission.status === "Changes requested" && (
                <Link
                  href={`/creator/studio/new?submission=${encodeURIComponent(submission.id)}`}
                  className="rounded-lg bg-[var(--hype-pink)] px-10 py-3 text-center text-[13px] font-semibold text-white hover:bg-[var(--hype-pink2)]"
                >
                  Create version {latestNumber + 1}
                </Link>
              )}
              {active.status === "Approved" && (
                <button
                  type="button"
                  onClick={() => {
                    setPublishNotice("");
                    setPublishError("");
                    setIsPublishModalOpen(true);
                  }}
                  className="rounded-lg bg-[var(--hype-pink)] px-10 py-3 text-[13px] font-semibold text-white hover:bg-[var(--hype-pink2)]"
                >
                  Publish
                </button>
              )}
            </div>
          )}
        </div>
        {publishNotice && (
          <p role="status" className="mt-3 text-sm text-[var(--hype-muted)]">
            {publishNotice}
          </p>
        )}
        <div className="mt-6 grid items-start gap-5 lg:grid-cols-[180px_minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <nav
            aria-label="Version history"
            className="min-w-0 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-3"
          >
            <h2 className="px-2 pb-3 pt-1 text-sm font-semibold">Versions</h2>
            <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
              {versions.map((item, index) => (
                <button
                  type="button"
                  key={item.version}
                  aria-pressed={selectedVersion === index}
                  onClick={() => {
                    setSelectedVersion(index);
                    setImageIndex(0);
                  }}
                  className={`w-32 shrink-0 rounded-lg p-3 text-left lg:w-full ${selectedVersion === index ? "bg-[var(--hype-soft)] text-[var(--hype-pink2)]" : "hover:bg-[var(--hype-surface2)]"}`}
                >
                  <span className="block text-sm font-semibold">
                    {item.version}
                  </span>
                  <span className="mt-1 block break-words text-xs text-[var(--hype-muted)]">
                    {item.submitted.split(" at ")[0]}
                  </span>
                </button>
              ))}
            </div>
          </nav>
          <section className="min-w-0">
            <div className="overflow-hidden rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface2)]">
              {media?.urls.length ? (
                media.type === "video" ? (
                  <video
                    key={media.urls[0]}
                    src={media.urls[0]}
                    controls
                    className="min-h-[400px] max-h-[650px] w-full bg-black sm:min-h-[340px]"
                  >
                    Your browser does not support video playback.
                  </video>
                ) : (
                  <div>
                    <Image
                      src={media.urls[imageIndex] ?? media.urls[0]}
                      alt={`${submission.title}, image ${imageIndex + 1}`}
                      width={900}
                      height={900}
                      unoptimized
                      className="max-h-[650px] w-full object-contain"
                    />
                    {media.type === "carousel" && media.urls.length > 1 && (
                      <div className="flex items-center justify-center gap-5 p-4">
                        <button
                          type="button"
                          disabled={imageIndex === 0}
                          onClick={() => setImageIndex(imageIndex - 1)}
                          className="text-sm text-[var(--hype-pink2)] disabled:opacity-40"
                        >
                          Previous
                        </button>
                        <span className="text-xs text-[var(--hype-muted)]">
                          {imageIndex + 1} / {media.urls.length}
                        </span>
                        <button
                          type="button"
                          disabled={imageIndex === media.urls.length - 1}
                          onClick={() => setImageIndex(imageIndex + 1)}
                          className="text-sm text-[var(--hype-pink2)] disabled:opacity-40"
                        >
                          Next
                        </button>
                      </div>
                    )}
                  </div>
                )
              ) : (
                <div className="flex min-h-[240px] items-center justify-center p-6 text-center text-sm text-[var(--hype-muted)] sm:min-h-[400px]">
                  Media is not available for this sample submission.
                </div>
              )}
            </div>
            <p className="mt-5 text-xs text-[var(--hype-muted)]">
              {submission.format} · Submitted {active.submitted}
            </p>
          </section>
          <section className="min-w-0 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4 sm:p-6 lg:min-h-[540px]">
            <h2 className="text-xl font-semibold">Submission details</h2>
            <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
              {[
                ["Campaign", submission.campaign],
                ["Submission", submission.title],
                ["Version", active.version],
                [
                  "Status",
                  active.status === "Awaiting review"
                    ? "In review"
                    : active.status,
                ],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-xs text-[var(--hype-muted)]">{label}</dt>
                  <dd className="mt-1 break-words">{value}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-9 text-lg font-semibold">Creator’s note</h3>
            <p className="mt-4 text-sm leading-6 text-[var(--hype-muted)]">
              {active.note ?? "No note is available for this version."}
            </p>
            <h3 className="mt-9 text-lg font-semibold">Review feedback</h3>
            <p className="mt-4 text-sm leading-6 text-[var(--hype-muted)]">
              Review feedback is not available for this sample version.
            </p>
            <p className="mt-10 text-xs text-[var(--hype-muted)]">
              Sample submission for preview only. Saving and submitting versions
              are not connected.
            </p>
          </section>
        </div>
      </div>
      {isPublishModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="publish-platform-title"
            aria-describedby="publish-platform-description"
            className="max-h-[calc(100vh-2rem)] w-full max-w-2xl overflow-y-auto rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 text-[var(--hype-text)] shadow-xl sm:min-h-[420px] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="publish-platform-title"
                  className="text-xl font-semibold"
                >
                  Publish To Platforms
                </h2>
                <p
                  id="publish-platform-description"
                  className="mt-2 text-sm text-[var(--hype-muted)]"
                >
                  Select platforms to publish to.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsPublishModalOpen(false)}
                aria-label="Close publish dialog"
                className="rounded-md px-2 py-1 text-[var(--hype-muted)] hover:bg-[var(--hype-soft)] hover:text-[var(--hype-text)]"
              >
                ×
              </button>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-3">
              {socialPlatforms.map(({ name, iconSrc }) => (
                <label
                  key={name}
                  className="flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--hype-line)] p-3 text-sm hover:border-[var(--hype-pink)]"
                >
                  <Image
                    src={iconSrc}
                    width={20}
                    height={20}
                    alt=""
                    aria-hidden="true"
                  />
                  <span>{name}</span>
                  <input
                    type="checkbox"
                    checked={selectedPlatforms.includes(name)}
                    onChange={(event) => {
                      setSelectedPlatforms((current) =>
                        event.target.checked
                          ? [...current, name]
                          : current.filter((item) => item !== name),
                      );
                      setPublishError("");
                    }}
                    className="ml-auto h-4 w-4 accent-[var(--hype-pink)]"
                  />
                </label>
              ))}
            </div>
            {publishError && (
              <p role="alert" className="mt-4 text-sm text-red-400">
                {publishError}
              </p>
            )}
            <button
              type="button"
              onClick={() => {
                if (selectedPlatforms.length === 0) {
                  setPublishError("Select at least one platform.");
                  return;
                }
                setIsPublishModalOpen(false);
                setPublishNotice(
                  `Publishing to ${selectedPlatforms.join(", ")} is not connected in this preview. No content was published.`,
                );
              }}
              className="mt-6 w-full rounded-lg bg-[var(--hype-pink)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--hype-pink2)]"
            >
              PUBLISH CONTENT
            </button>
          </section>
        </div>
      )}
    </div>
  );
}
