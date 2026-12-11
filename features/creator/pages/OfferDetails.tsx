"use client";

import { useState } from "react";
import Link from "next/link";
import {
  pendingOffer,
  type partnerships,
} from "@/features/creator/data/offers";
import { offerDetails } from "@/features/creator/data/offerDetails";
import Confirmation from "@/states/confirmation/Confirmation";
import SuspendConfirmation from "@/states/confirmation/SuspendConfirmation";
import DownloadConfirmation from "@/states/confirmation/DownloadConfirmation";

const termsText = [
  pendingOffer.campaign,
  `${offerDetails.reference} · Issued ${offerDetails.issued} · Terms ${offerDetails.version}`,
  "",
  ...offerDetails.terms.map(({ label, value }) => `${label}: ${value}`),
  "",
  offerDetails.approval,
].join("\n");

const collaborationTerms = [
  { title: "1. Collaboration terms", text: "The Brand and Creator agree to the deliverables specified in the Campaign Brief. All content must be original and produced specifically for this campaign." },
  { title: "2. Payment & escrow", text: "Payments are held in a secure Base L2 Smart Contract. Compensation is released only after content verification and approval by the Brand. HypeChain takes a 5% platform fee for escrow & verification services." },
  { title: "3. Intellectual property", text: "The Brand is granted a 12-month non-exclusive license to use the content for promotional purposes. Creator retains the right to display content in their portfolio." },
  { title: "4. Compliance", text: "All content must follow local advertising regulations (e.g., FTC #ad disclosures). No offensive or copyrighted material without permission." },
];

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
        `Accepted ${acceptedOffer.accepted} · ${acceptedOffer.status}`,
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
          <div className="flex flex-wrap gap-3">
          <DownloadConfirmation
            title="Download terms?"
            description="Download a copy of the offer terms."
            filename={`${acceptedOffer?.id ?? pendingOffer.id}-terms.txt`}
            content={downloadText}
            triggerLabel="Download terms"
            triggerClassName="rounded-lg border border-[var(--hype-pink)] bg-[var(--hype-surface)] px-6 py-3 text-center text-[13px] font-semibold text-[var(--hype-pink2)] hover:bg-[var(--hype-soft)]"
          />
          <DownloadConfirmation
            title="Download signed contract?"
            description="Download a copy of your signed contract."
            filename="signed-contract.txt"
            content=""
            triggerLabel="Download Signed Contract"
            confirmDisabled
            triggerClassName="rounded-lg bg-[var(--hype-pink)] px-6 py-3 text-[13px] font-semibold text-white hover:bg-[var(--hype-pink2)]"
          />
          </div>
        </div>
        <p className="mt-2 text-right text-xs text-[var(--hype-muted)]">
          Signed contract download is not available in this preview.
        </p>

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

          <div className="space-y-6">
          <aside className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
            <h2 className="text-[30px] font-semibold">
              {acceptedOffer?.fee ?? pendingOffer.fee} USD
            </h2>
            <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
              {acceptedOffer
                ? `Accepted ${acceptedOffer.accepted} · ${acceptedOffer.status}`
                : "A clear agreement. A shared next step."}
            </p>
            <p className="mt-6 text-sm leading-5">
              {acceptedOffer
                ? "This offer has been accepted. Your agreement is shown for reference."
                : "By accepting, you agree to these deliverables, rights, dates, and compensation terms."}
            </p>
            {!acceptedOffer &&
              (decision ? (
                <div
                  role="status"
                  className="mt-6 rounded-lg bg-[var(--hype-soft)] p-4 text-sm"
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
                  <label className="mt-6 flex items-start gap-2 text-[13px] font-medium">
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
                  <Confirmation
                    title="Accept this offer?"
                    description="Confirm that you accept the offer and its terms."
                    triggerLabel="Accept offer"
                    confirmLabel="Accept offer"
                    disabled={!acceptedTerms}
                    onConfirm={() => setDecision("accepted")}
                    triggerClassName="mt-6 w-full rounded-lg bg-[var(--hype-pink)] px-4 py-3 text-[13px] font-semibold text-white hover:bg-[var(--hype-pink2)] disabled:cursor-not-allowed disabled:opacity-50"
                  />
                  <SuspendConfirmation
                    title="Decline this offer?"
                    description="Are you sure you want to decline this offer?"
                    triggerLabel="Decline offer"
                    confirmLabel="Decline offer"
                    cancelLabel="Keep offer"
                    onConfirm={() => setDecision("declined")}
                    triggerClassName="mt-4 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface2)] px-4 py-3 text-[13px] font-semibold text-[var(--hype-text)] hover:border-[var(--hype-pink)] hover:bg-[var(--hype-soft)]"
                  />
                </>
              ))}
            <p className="mt-6 text-xs text-[var(--hype-amber)]">
              {acceptedOffer
                ? `Accepted ${acceptedOffer.accepted}`
                : `Expires ${offerDetails.expiry}`}
            </p>
          </aside>
          <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6" aria-label="Collaboration terms">
            <div className="space-y-6">
              {collaborationTerms.map((term) => (
                <div key={term.title}>
                  <h2 className="text-xs font-semibold uppercase tracking-wide">{term.title}</h2>
                  <p className="mt-2 text-[13px] leading-6 text-[var(--hype-muted)]">{term.text}</p>
                </div>
              ))}
            </div>
          </section>
          </div>
        </div>
      </div>
    </div>
  );
}
