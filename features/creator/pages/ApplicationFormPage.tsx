"use client";

import { useState } from "react";
import Link from "next/link";
import type { CampaignPreview } from "@/features/brand/data/campaings";
import Confirmation from "@/states/confirmation/Confirmation";

const input =
  "mt-2 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface2)] px-3 py-3 text-sm text-[var(--hype-text)] outline-none focus:border-[var(--hype-pink)]";

export default function ApplicationFormPage({
  campaign,
}: {
  campaign: CampaignPreview;
}) {
  const [pitch, setPitch] = useState("");
  const [approach, setApproach] = useState("");
  const [workUrl, setWorkUrl] = useState("");
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="mx-auto min-h-screen w-full max-w-[1500px] p-5 text-[var(--hype-text)] md:p-8">
      <header className="flex flex-wrap items-start justify-between gap-5">
        <div>
          <p className="mb-3 text-xs font-bold uppercase text-[var(--hype-pink2)]">
            Applications
          </p>
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Make your introduction.
          </h1>
          <p className="mt-3 text-sm text-[var(--hype-muted)]">
            Creator workspace · All times in UTC
          </p>
        </div>
        <Link
          href={`/creator/discover/${campaign.id}`}
          className="rounded-lg border border-[var(--hype-line)] px-5 py-2.5 text-sm font-semibold text-[var(--hype-muted)] hover:text-[var(--hype-text)]"
        >
          ← Back to campaign
        </Link>
      </header>
      <div className="mt-8 grid items-start gap-6 lg:grid-cols-3">
        <form
          onSubmit={(event) => event.preventDefault()}
          className="space-y-7 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 lg:col-span-2"
        >
          <div>
            <h2 className="text-xl font-semibold">Your pitch</h2>
            <p className="mt-3 text-sm text-[var(--hype-muted)]">
              {campaign.name} · {campaign.category}{" "}
              <span className="mx-1">/</span> Creator fee not specified
            </p>
          </div>
          <label className="block text-sm font-medium">
            Why is this campaign a fit? <span className="text-red-500">*</span>
            <textarea
              required
              maxLength={1000}
              className={`${input} min-h-28 resize-y`}
              value={pitch}
              onChange={(event) => setPitch(event.target.value)}
              placeholder="Tell the brand why this campaign is a good fit for you and your audience."
            />
            <span className="mt-2 block text-xs font-normal text-[var(--hype-muted)]">
              {pitch.length} / 1,000 characters
            </span>
          </label>
          <label className="block text-sm font-medium">
            Proposed creative approach <span className="text-red-500">*</span>
            <textarea
              required
              className={`${input} min-h-24 resize-y`}
              value={approach}
              onChange={(event) => setApproach(event.target.value)}
              placeholder="Describe your idea for the content."
            />
          </label>
          <label className="block text-sm font-medium">
            Relevant work URL <span className="text-red-500">*</span>
            <input
              type="url"
              required
              className={input}
              value={workUrl}
              onChange={(event) => setWorkUrl(event.target.value)}
              placeholder="https://example.com/your-work"
            />
          </label>
          <label className="flex items-start gap-3 text-sm">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(event) => setAgreed(event.target.checked)}
              className="mt-0.5 accent-[var(--hype-pink)]"
            />
            I can meet the campaign timeline and disclosure requirements.
          </label>
          <div className="flex flex-wrap gap-3">
            <Confirmation
              title="Submit application?"
              description="Submit your application for the brand to review?"
              triggerLabel="Submit application"
              confirmLabel="Submit application"
              onConfirm={() => {}}
              triggerClassName="rounded-lg bg-[var(--hype-pink)] px-8 py-3 text-sm font-semibold text-white hover:bg-[var(--hype-pink2)]"
            />
            <Confirmation
              title="Save draft?"
              description="Save your application as a draft to continue later?"
              triggerLabel="Save draft"
              confirmLabel="Save draft"
              onConfirm={() => {}}
              triggerClassName="rounded-lg border border-[var(--hype-pink)] px-8 py-3 text-sm font-semibold text-[var(--hype-muted)] hover:bg-[var(--hype-soft)]"
            />
          </div>
          <p className="text-xs text-[var(--hype-muted)]">
            Preview only · Applications and drafts cannot be submitted or saved
            yet.
          </p>
        </form>
        <aside className="flex min-h-[420px] flex-col rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
          <h2 className="text-xl font-semibold">A clear next step</h2>
          <ol className="mt-8 space-y-6 text-sm leading-6">
            <li className="flex gap-3">
              <span>1</span> Brand reviews your application
            </li>
            <li className="flex gap-3">
              <span>2</span> If selected, you receive an offer
            </li>
            <li className="flex gap-3">
              <span>3</span> Accept terms to activate your workspace
            </li>
          </ol>
        </aside>
      </div>
    </div>
  );
}
