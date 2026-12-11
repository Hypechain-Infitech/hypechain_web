"use client";

import Link from "next/link";
import { useState } from "react";
import { applications } from "@/features/creator/data/applications";
import { asterApplicationDetails } from "@/features/creator/data/applicationDetails";
import SuspendConfirmation from "@/states/confirmation/SuspendConfirmation";

type Application = (typeof applications)[number];

export default function ApplicationDetailsPage({
  application,
}: {
  application: Application;
}) {
  const [withdrawn, setWithdrawn] = useState(false);
  const details = application.id === "aster" ? asterApplicationDetails : null;
  const brand = application.campaign.split(" · ")[0];

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header className="relative sm:pr-44">
          <Link
            href="/creator/applications"
            className="mb-5 inline-flex rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-2.5 text-[13px] font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)] hover:text-[var(--hype-text)] sm:absolute sm:right-0 sm:top-0 sm:mb-0"
          >
            Back to applications
          </Link>
          <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
            Applications
          </p>
          <h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.02em]">
            Your application to {brand}.
          </h1>
          <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
            Creator workspace · All times in UTC
          </p>
        </header>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <span className="rounded-md bg-[var(--hype-soft)] px-3 py-1.5 text-[11px] text-[var(--hype-green)]">
            {application.status}
          </span>
          {application.id === "aster" && (
            <Link
              href="/creator/offers/offer-00841"
              className="rounded-lg bg-[var(--hype-pink)] px-14 py-3 text-center text-[13px] font-semibold text-white hover:bg-[var(--hype-pink2)]"
            >
              View offer
            </Link>
          )}
        </div>
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
          <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 lg:min-h-[610px]">
            <h2 className="text-xl font-semibold">Your introduction</h2>
            <p className="mt-4 text-xs text-[var(--hype-muted)]">
              {details
                ? `Submitted ${details.submitted} · ${details.reference}`
                : application.submitted === "Not submitted"
                  ? application.submitted
                  : `Submitted ${application.submitted}`}
            </p>
            {details ? (
              <>
                <h3 className="mt-11 text-[11px] font-semibold uppercase text-[var(--hype-muted)]">
                  Why it fits
                </h3>
                <p className="mt-5 text-sm leading-6">{details.why}</p>
                <h3 className="mt-12 text-[11px] font-semibold uppercase text-[var(--hype-muted)]">
                  Creative approach
                </h3>
                <p className="mt-5 text-sm leading-6">{details.approach}</p>
                <h3 className="mt-16 text-[11px] font-semibold uppercase text-[var(--hype-muted)]">
                  Relevant work
                </h3>
                <a
                  href={`https://${details.work}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-block text-sm text-[var(--hype-pink2)] hover:underline"
                >
                  {details.work}
                </a>
              </>
            ) : (
              <p className="mt-11 text-sm text-[var(--hype-muted)]">
                Application details are not available in this preview.
              </p>
            )}
            <p className="mt-16 text-[13px] text-[var(--hype-muted)]">
              Application locked after submission. Contact support to correct a
              material error.
            </p>
          </section>
          <div>
            <aside className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 lg:min-h-[408px]">
              <h2 className="text-lg font-semibold">Application timeline</h2>
              {details ? (
                <ol className="mt-8 space-y-5">
                  {details.timeline.map((item) => (
                    <li
                      key={item.status}
                      className="text-[13px] leading-5 text-[var(--hype-muted)]"
                    >
                      <p>
                        {item.date} · {item.status}
                      </p>
                      <p>{item.description}</p>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-8 text-[13px] text-[var(--hype-muted)]">
                  Timeline details are not available in this preview.
                </p>
              )}
            </aside>
            {application.filter !== "Closed" &&
              (withdrawn ? (
                <p
                  role="status"
                  className="mt-7 text-sm text-[var(--hype-muted)]"
                >
                  Withdrawal selected in this preview. No request was sent.
                </p>
              ) : (
                <SuspendConfirmation
                  title="Withdraw application?"
                  description="Are you sure you want to withdraw this application?"
                  triggerLabel="Withdraw application"
                  confirmLabel="Withdraw application"
                  cancelLabel="Keep application"
                  onConfirm={() => setWithdrawn(true)}
                  triggerClassName="mt-7 w-full rounded-lg border border-[var(--hype-pink)] bg-[var(--hype-surface)] px-4 py-3 text-[13px] font-semibold text-[var(--hype-muted)] hover:bg-[var(--hype-soft)] hover:text-[var(--hype-text)]"
                />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
