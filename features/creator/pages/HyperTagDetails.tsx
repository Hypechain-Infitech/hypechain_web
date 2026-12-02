"use client";

import Link from "next/link";
import { useState } from "react";
import type { HypeTag } from "@/features/creator/data/hypeTags";

export default function HyperTagDetails({ tag }: { tag: HypeTag }) {
  const trackingUrl = `https://${tag.link}`;
  const [copyMessage, setCopyMessage] = useState("");

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(trackingUrl);
      setCopyMessage("Link copied.");
    } catch {
      setCopyMessage(
        "Could not copy the link. Please select and copy it above.",
      );
    }
  }

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
          <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
            HypeTag
          </p>
          <h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.02em]">
            {tag.brand} · Your tracking toolkit
          </h1>
          <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
            Creator workspace · All times in UTC
          </p>
          </div>
          <Link href="/creator/hypetag" className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-3 text-sm font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)]">
            Back to HypeTag
          </Link>
        </header>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <span className="rounded-md bg-[var(--hype-green-soft)] px-3 py-1.5 text-xs text-[var(--hype-green)]">
            Active · {tag.brand} collaboration
          </span>
          <Link
            href="/creator/performance"
            className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-10 py-3 text-center text-[13px] font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)]"
          >
            View performance
          </Link>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
          <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 lg:min-h-[500px]">
            <h2 className="text-xl font-semibold">Your assigned HypeTag</h2>
            <p className="mt-6 break-words text-[30px] font-semibold text-[var(--hype-pink2)]">
              {tag.id}
            </p>
            <label
              htmlFor="tracking-url"
              className="mt-8 block text-xs font-medium"
            >
              Tracking URL
            </label>
            <input
              id="tracking-url"
              readOnly
              value={trackingUrl}
              onFocus={(event) => event.currentTarget.select()}
              className="mt-2 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-3 py-3.5 text-[13px] text-[var(--hype-muted)]"
            />
            <div className="mt-6 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={copyLink}
                className="min-w-[172px] rounded-lg bg-[var(--hype-pink)] px-6 py-3 text-[13px] font-semibold text-white hover:bg-[var(--hype-pink2)]"
              >
                Copy link
              </button>
              <a
                href={trackingUrl}
                target="_blank"
                rel="noreferrer"
                className="min-w-[172px] rounded-lg border border-[var(--hype-line)] px-6 py-3 text-center text-[13px] font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)]"
              >
                Test link
              </a>
            </div>
            <p
              role="status"
              className="mt-2 min-h-4 text-xs text-[var(--hype-muted)]"
            >
              {copyMessage}
            </p>
            <label
              htmlFor="offer-code"
              className="mt-5 block text-xs font-medium"
            >
              Offer code · Case insensitive
            </label>
            <input
              id="offer-code"
              readOnly
              value={tag.offerCode ?? "Not available"}
              onFocus={(event) => event.currentTarget.select()}
              className="mt-2 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-3 py-3.5 text-[13px] text-[var(--hype-muted)]"
            />
            <p className="mt-7 text-[13px] text-[var(--hype-muted)]">
              {tag.offerDescription ?? "Offer details are not available for this HypeTag."}
            </p>
          </section>

          <section className="flex flex-col rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 lg:min-h-[500px]">
            <h2 className="text-xl font-semibold">Know what gets measured</h2>
            <dl className="mt-9 space-y-5 text-[13px] leading-5 text-[var(--hype-muted)]">
              <div>
                <dt>Destination</dt>
                <dd>{tag.destination ?? "Not available"}</dd>
              </div>
              <div>
                <dt>Attribution window</dt>
                <dd>{tag.attributionWindow ?? "Not available"}</dd>
              </div>
              <div>
                <dt>Tracking policy</dt>
                <dd>{tag.trackingPolicy ?? "Not available"}</dd>
              </div>
              <div>
                <dt>Data freshness</dt>
                <dd>{tag.dataFreshness ?? "Not available"}</dd>
              </div>
            </dl>
            <p className="mt-12 text-xs leading-5 text-[var(--hype-muted)] lg:mt-auto">
              Consent and privacy choices may limit measurable activity.
            </p>
          </section>
        </div>

        <aside className="mt-7 rounded-xl bg-[var(--hype-soft)] p-6 text-[var(--hype-amber)]">
          <h2 className="text-lg font-semibold">
            Don’t modify or share another creator’s identifier.
          </h2>
          <p className="mt-5 text-[13px] leading-6">
            If the collaboration ends, the link may stop attributing new
            activity. Historical performance remains available.
          </p>
        </aside>
        <p className="mt-5 text-xs text-[var(--hype-muted)]">
          Sample HypeTag for preview only.
        </p>
      </div>
    </div>
  );
}
