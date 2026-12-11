"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { StudioSubmission } from "@/features/brand/data/studio";
import Confirmation from "@/states/confirmation/Confirmation";
import SuspendConfirmation from "@/states/confirmation/SuspendConfirmation";
import { MessageSquareText } from "lucide-react";

export default function StudioDetails({
  submission,
}: {
  submission: StudioSubmission;
}) {
  const [feedback, setFeedback] = useState("");
  const [result, setResult] = useState("");
  const versions = submission.versions ?? [submission];
  const [versionIndex, setVersionIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const current = versions[versionIndex];
  const media = current.media;
  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-8">
      <div className="mx-auto max-w-[1500px]">
        <header className="flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
              Keep the story on brand
            </p>
            <h1 className="mt-3 text-3xl font-semibold">Content review</h1>
            <p className="mt-2 text-sm text-[var(--hype-muted)]">
              A little feedback. A stronger story.
            </p>
          </div>
          <Link
            href="/brand/studio"
            className="w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-3 text-center text-sm font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)] sm:w-auto"
          >
            Back to studio
          </Link>
        </header>
        <div className="mt-10 grid items-start gap-5 lg:grid-cols-[190px_minmax(0,0.9fr)_minmax(0,1fr)]">
          <nav aria-label="Version history" className="min-w-0 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-3">
            <h2 className="px-2 pb-3 pt-1 text-sm font-semibold">Version history</h2>
            <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">{versions.map((version, index) => <button key={version.version} type="button" aria-pressed={versionIndex === index} onClick={() => { setVersionIndex(index); setImageIndex(0); setFeedback(""); setResult(""); }} className={`w-32 shrink-0 rounded-lg p-3 text-left transition-colors lg:w-full ${versionIndex === index ? "bg-[var(--hype-soft)] text-[var(--hype-pink2)]" : "text-[var(--hype-text)] hover:bg-[var(--hype-surface2)]"}`}><span className="block text-sm font-semibold">{version.version}</span><span className="mt-1 block break-words text-[11px] text-[var(--hype-muted)]">{version.submitted.split(" at ")[0]}</span></button>)}</div>
          </nav>
          <section className="min-w-0">
            <div className="overflow-hidden rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface2)]">
              {media?.urls.length ? (media.type === "video" ? <video key={media.urls[0]} controls className="min-h-[400px] max-h-[650px] w-full bg-black sm:min-h-[340px]" src={media.urls[0]}>Your browser does not support video playback.</video> : <div><div className="relative flex min-h-[350px] items-center justify-center"><Image src={media.urls[imageIndex] ?? media.urls[0]} alt={`${submission.title}, image ${imageIndex + 1}`} width={900} height={900} unoptimized className="max-h-[650px] w-full object-contain" /></div>{media.type === "carousel" && media.urls.length > 1 && <div className="flex items-center justify-center gap-5 p-4"><button type="button" disabled={imageIndex === 0} onClick={() => setImageIndex(imageIndex - 1)} className="text-sm text-[var(--hype-pink2)] disabled:opacity-40">Previous</button><span className="text-xs text-[var(--hype-muted)]">{imageIndex + 1} / {media.urls.length}</span><button type="button" disabled={imageIndex === media.urls.length - 1} onClick={() => setImageIndex(imageIndex + 1)} className="text-sm text-[var(--hype-pink2)] disabled:opacity-40">Next</button></div>}</div>) : <div className="flex min-h-[240px] flex-col items-center justify-center p-6 text-center sm:min-h-[440px]"><p className="font-semibold">{submission.title}</p><p className="mt-2 text-sm text-[var(--hype-muted)]">Media preview is not available in this sample.</p></div>}
            </div>
            <div className="mt-6 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5">
              <p className="text-sm font-medium">
                {submission.format}
                {submission.duration ? ` · 9:16 · ${submission.duration}` : ""}
              </p>
              <p className="mt-3 text-xs text-[var(--hype-muted)]">
                Submitted {current.submitted}
              </p>
            </div>
          </section>
          <aside className="min-w-0 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4 sm:p-6">
            <div className="flex items-center gap-4">
              <Image
                src={submission.image}
                alt=""
                width={44}
                height={44}
                className="h-11 w-11 rounded-lg object-cover"
              />
              <div>
                <h2 className="font-semibold">{submission.creator}</h2>
                <p className="mt-1 text-xs text-[var(--hype-muted)]">
                  {submission.campaign}
                </p>
              </div>
            </div>
            <h3 className="mt-9 text-lg font-semibold">{submission.title}</h3>
            <p className="mt-3 inline-block rounded-md bg-[var(--hype-soft)] px-3 py-1.5 text-xs text-[var(--hype-amber)]">
              {submission.version} · {submission.status}
            </p>
            <h4 className="mt-8 text-[10px] font-semibold uppercase text-[var(--hype-muted)]">
              Creator’s note
            </h4>
            <p className="mt-4 text-sm leading-6">
              {current.note
                ? `“${current.note}”`
                : "No creator note available in this preview."}
            </p>
            <h4 className="mt-8 text-[10px] font-semibold uppercase text-[var(--hype-muted)]">
              Brief checklist
            </h4>
            {current.checklist ? (
              <ul className="mt-4 space-y-3 text-xs text-[var(--hype-green)]">
                {current.checklist.map((item) => (
                  <li key={item}>✓ &nbsp;{item}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-xs text-[var(--hype-muted)]">
                Checklist not available in this preview.
              </p>
            )}
            {versionIndex === 0 && current.status === "Awaiting review" &&
              (result ? (
                <p
                  role="status"
                  className="mt-9 rounded-lg bg-[var(--hype-soft)] p-4 text-sm"
                >
                  {result} in this preview. No review was submitted.
                </p>
              ) : (
                <>
                  <label
                    htmlFor="feedback"
                    className="mt-9 block text-sm font-semibold"
                  >
                    Feedback for {submission.creator.split(" ")[0]}
                  </label>
                  <textarea
                    id="feedback"
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="Leave clear, actionable feedback..."
                    className="mt-3 min-h-24 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface2)] p-3 text-sm outline-none focus:border-[var(--hype-pink)]"
                  />
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <SuspendConfirmation
                      title="Request changes?"
                      description="This is a preview. Your feedback will not be sent to the creator."
                      triggerLabel="Request changes"
                      confirmLabel="Request changes"
                      cancelLabel="Keep editing"
                      icon={<MessageSquareText className="h-12 w-12 text-[var(--hype-pink)]" aria-hidden="true" />}
                      onConfirm={() => setResult("Changes requested")}
                      triggerClassName="flex-1 rounded-lg border border-[var(--hype-pink)] px-4 py-3 text-sm font-semibold text-[var(--hype-muted)] hover:bg-[var(--hype-soft)] disabled:opacity-50"
                    />
                    <Confirmation
                      title="Approve this content?"
                      description="This is a preview. No approval will be submitted."
                      triggerLabel="Approve content"
                      confirmLabel="Approve content"
                      onConfirm={() => setResult("Content approved")}
                      triggerClassName="flex-1 rounded-lg bg-[var(--hype-pink)] px-4 py-3 text-sm font-semibold text-white hover:bg-[var(--hype-pink2)]"
                    />
                  </div>
                </>
              ))}
            {versionIndex > 0 && <p className="mt-9 text-xs text-[var(--hype-muted)]">Previous versions are read-only. Select the latest version to submit a review.</p>}
            <p className="mt-5 text-xs text-[var(--hype-muted)]">
              Sample submission for preview only.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
