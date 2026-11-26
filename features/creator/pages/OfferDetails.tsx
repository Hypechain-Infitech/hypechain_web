"use client";

import { useState } from "react";
import Link from "next/link";
import {
  pendingOffer,
  type partnerships,
} from "@/features/creator/data/offers";
import { offerDetails } from "@/features/creator/data/offerDetails";

const termsText = [
  pendingOffer.campaign,
  `${offerDetails.reference} · Issued ${offerDetails.issued} · Terms ${offerDetails.version}`,
  "",
  ...offerDetails.terms.map(({ label, value }) => `${label}: ${value}`),
  "",
  offerDetails.approval,
].join("\n");

export default function OfferDetails({
  acceptedOffer,
}: {
  acceptedOffer?: (typeof partnerships)[number];
}) {
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [decision, setDecision] = useState<"accepted" | "declined" | null>(
    null,
  );

  const displayedTerms = acceptedOffer
    ? offerDetails.terms.map((term) => ({
        label: term.label,
        value:
          term.label === "Agreed compensation"
            ? `${acceptedOffer.fee} USD`
            : "Not available",
      }))
    : offerDetails.terms;
  const downloadText = acceptedOffer
    ? [
        acceptedOffer.campaign,
        `Accepted ${acceptedOffer.accepted} ? ${acceptedOffer.status}`,
        "",
        ...displayedTerms.map(({ label, value }) => `${label}: ${value}`),
      ].join("\n")
    : termsText;

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header className="relative pr-0 sm:pr-40">
          <Link
            href="/creator/offers"
            className="mb-5 inline-flex rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-2.5 text-[13px] font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)] hover:text-[var(--hype-text)] sm:absolute sm:right-0 sm:top-0 sm:mb-0"
          >
            Back to offers
          </Link>
          <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
            Offers
          </p>
          <h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.02em]">
            {acceptedOffer?.campaign ?? pendingOffer.campaign}
          </h1>
          <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
            Creator workspace · All times in UTC
          </p>
        </header>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <span className="rounded-md bg-[var(--hype-soft)] px-3 py-1.5 text-[11px] text-[var(--hype-amber)]">
            {acceptedOffer
              ? "Accepted"
              : decision
                ? `Offer ${decision}`
                : "Decision required"}
          </span>
          <a
            href={`data:text/plain;charset=utf-8,${encodeURIComponent(downloadText)}`}
            download={`${acceptedOffer?.id ?? pendingOffer.id}-terms.txt`}
            className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-12 py-3 text-center text-[13px] font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)] hover:text-[var(--hype-text)]"
          >
            Download terms
          </a>
        </div>

        <div className="mt-5 grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
          <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 lg:min-h-[666px]">
            <h2 className="text-xl font-semibold">
              Your agreement, at a glance
            </h2>
            <p className="mt-4 text-xs text-[var(--hype-muted)]">
              {offerDetails.reference} · Issued {offerDetails.issued} · Terms{" "}
              {offerDetails.version}
            </p>
            <dl className="mt-11 space-y-8">
              {displayedTerms.map(({ label, value }) => (
                <div
                  key={label}
                  className="grid gap-2 text-[13px] sm:grid-cols-[165px_1fr] sm:gap-7"
                >
                  <dt className="text-xs text-[var(--hype-muted)]">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-16 text-[13px] font-medium text-[var(--hype-pink2)] lg:mt-20">
              {acceptedOffer
                ? "Additional agreement terms are not available in this preview."
                : offerDetails.approval}
            </p>
          </section>

          <aside className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 lg:min-h-[547px]">
            <h2 className="text-[30px] font-semibold">
              {acceptedOffer?.fee ?? pendingOffer.fee} USD
            </h2>
            <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
              {acceptedOffer
                ? `Accepted ${acceptedOffer.accepted} ? ${acceptedOffer.status}`
                : "A clear agreement. A shared next step."}
            </p>
            <p className="mt-14 text-sm leading-5">
              {acceptedOffer
                ? "This offer has been accepted. Your agreement is shown for reference."
                : "By accepting, you agree to these deliverables, rights, dates, and compensation terms."}
            </p>
            {!acceptedOffer &&
              (decision ? (
                <div
                  role="status"
                  className="mt-16 rounded-lg bg-[var(--hype-soft)] p-4 text-sm"
                >
                  You {decision} this sample offer in the preview. No decision
                  was submitted.
                  <Link
                    href="/creator/offers"
                    className="mt-3 block font-semibold text-[var(--hype-pink2)]"
                  >
                    Back to offers
                  </Link>
                </div>
              ) : (
                <>
                  <label className="mt-16 flex items-start gap-2 text-[13px] font-medium">
                    <input
                      type="checkbox"
                      checked={acceptedTerms}
                      onChange={(event) =>
                        setAcceptedTerms(event.target.checked)
                      }
                      className="mt-0.5 accent-[var(--hype-pink)]"
                    />
                    I have read and accept the offer terms.
                  </label>
                  <button
                    type="button"
                    disabled={!acceptedTerms}
                    onClick={() => setDecision("accepted")}
                    className="mt-12 w-full rounded-lg bg-[var(--hype-pink)] px-4 py-3 text-[13px] font-semibold text-white hover:bg-[var(--hype-pink2)] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Accept offer
                  </button>
                  <button
                    type="button"
                    onClick={() => setDecision("declined")}
                    className="mt-4 w-full rounded-lg border border-[var(--hype-line)] px-4 py-3 text-[13px] font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)] hover:text-[var(--hype-text)]"
                  >
                    Decline offer
                  </button>
                </>
              ))}
            <p className="mt-10 text-xs text-[var(--hype-amber)]">
              {acceptedOffer
                ? `Accepted ${acceptedOffer.accepted}`
                : `Expires ${offerDetails.expiry}`}
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
