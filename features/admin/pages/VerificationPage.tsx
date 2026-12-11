"use client";

import { useState } from "react";
import Confirmation from "@/states/confirmation/Confirmation";
import SuspendConfirmation from "@/states/confirmation/SuspendConfirmation";
import {
  verificationMetrics,
  verificationRequests,
} from "@/features/admin/data/verification";

type Filter = "Pending" | "Brands" | "Creators";
const filters: { label: Filter; count: number }[] = [
  { label: "Pending", count: 18 },
  { label: "Brands", count: 6 },
  { label: "Creators", count: 12 },
];
const card =
  "rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)]";

export default function VerificationPage() {
  const [selectedId, setSelectedId] = useState<string>(
    verificationRequests[0].id,
  );
  const [filter, setFilter] = useState<Filter>("Pending");
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState("");
  const visible = verificationRequests.filter(
    (item) =>
      filter === "Pending" ||
      (filter === "Brands" ? item.type === "Brand" : item.type === "Creator"),
  );
  const selected = visible.find((item) => item.id === selectedId) ?? visible[0];

  return (
    <div className="mx-auto w-full max-w-[1500px] p-5 text-[var(--hype-text)] md:p-8">
      <header className="mb-8">
        <p className="mb-3 text-xs font-bold uppercase tracking-wide text-[var(--hype-pink2)]">
          Admin workspace / 05
        </p>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Verification
        </h1>
        <p className="mt-3 text-sm text-[var(--hype-muted)]">
          Review identity and business documents with a clear decision trail.
        </p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 md:gap-6">
        {verificationMetrics.map((item) => (
          <section key={item.label} className={`${card} p-5`}>
            <h2 className="text-sm text-[var(--hype-muted)]">{item.label}</h2>
            <p className="mt-2 text-3xl font-semibold">{item.value}</p>
            <p
              className={`mt-2 text-xs ${item.tone === "positive" ? "text-[var(--hype-green)]" : item.tone === "warning" ? "text-[var(--hype-amber)]" : "text-[var(--hype-muted)]"}`}
            >
              {item.detail}
            </p>
          </section>
        ))}
      </div>
      <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-[minmax(280px,1fr)_minmax(0,1.9fr)]">
        <section className={`${card} flex flex-col p-4 sm:p-5`}>
          <h2 className="text-lg font-semibold">Verification queue</h2>
          <div
            aria-label="Filter verification queue"
            className="mt-3 flex flex-wrap gap-3"
          >
            {filters.map((item) => (
              <button
                type="button"
                key={item.label}
                aria-pressed={filter === item.label}
                onClick={() => setFilter(item.label)}
                className={`text-xs hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)] ${filter === item.label ? "font-semibold text-[var(--hype-pink2)]" : "text-[var(--hype-muted)]"}`}
              >
                {item.label} ({item.count})
              </button>
            ))}
          </div>
          <div className="mt-6 space-y-1">
            {visible.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected?.id === item.id}
                onClick={() => {
                  setSelectedId(item.id);
                  setNotice("");
                }}
                className={`block w-full rounded-lg p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hype-pink)] ${selected?.id === item.id ? "bg-[var(--hype-soft)]" : "hover:bg-[var(--hype-surface2)]"}`}
              >
                <span
                  className={`block text-[13px] font-medium ${selected?.id === item.id ? "text-[var(--hype-pink2)]" : ""}`}
                >
                  {item.name}
                </span>
                <span className="mt-1 block text-xs text-[var(--hype-muted)]">
                  {item.type} · {item.id}
                </span>
                <span className="mt-1 block text-xs text-[var(--hype-muted)]">
                  Submitted {item.submitted}
                </span>
              </button>
            ))}
          </div>
          <button
            type="button"
            disabled
            className="mt-5 w-full cursor-not-allowed rounded-lg border border-[var(--hype-line)] px-4 py-3 text-[13px] font-semibold text-[var(--hype-muted)] opacity-50 lg:mt-auto"
          >
            Next requests
          </button>
          <p className="mt-2 text-xs text-[var(--hype-muted)]">
            Only five sample requests are available.
          </p>
        </section>
        {selected && (
          <section className={`${card} min-w-0 p-5 sm:p-6`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-2xl font-semibold">{selected.name}</h2>
                <p className="mt-2 text-xs text-[var(--hype-muted)]">
                  {selected.id} · {selected.type} identity · Sample request
                </p>
              </div>
              <span className="rounded-md bg-[var(--hype-soft)] px-3 py-1.5 text-xs text-[var(--hype-amber)]">
                Pending review
              </span>
            </div>
            {selected.details ? (
              <div className="mt-7 grid gap-6 sm:grid-cols-2">
                <section className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface2)] p-5">
                  <h3 className="text-xs uppercase text-[var(--hype-muted)]">
                    Identity document
                  </h3>
                  <p className="mt-5 text-lg font-semibold">
                    {selected.details.document}
                  </p>
                  <p className="mt-4 text-[13px] leading-5">
                    Name: {selected.name}
                    <br />
                    Uploaded: {selected.details.uploaded}
                    <br />
                    Expires: {selected.details.expires}
                    <br />
                    Document number: {selected.details.maskedNumber}
                  </p>
                  <button
                    type="button"
                    disabled
                    className="mt-4 w-full cursor-not-allowed rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-3 py-2.5 text-[13px] font-semibold text-[var(--hype-muted)] opacity-50"
                  >
                    Open secure document
                  </button>
                </section>
                <section>
                  <h3 className="text-lg font-semibold">Review checklist</h3>
                  <ul className="mt-4 space-y-3">
                    {selected.details.checklist.map((item) => (
                      <li key={item.label}>
                        <p className="text-[13px] font-medium">{item.label}</p>
                        <p
                          className={`mt-1 text-xs ${item.status === "Needs review" ? "text-[var(--hype-amber)]" : "text-[var(--hype-green)]"}`}
                        >
                          {item.status}
                        </p>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            ) : (
              <p className="mt-7 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface2)] p-5 text-sm text-[var(--hype-muted)]">
                Document and checklist details are not available for this sample
                request.
              </p>
            )}
            <label
              htmlFor="review-note"
              className="mt-7 block text-[13px] font-medium"
            >
              Internal review note
            </label>
            <textarea
              id="review-note"
              rows={3}
              value={notes[selected.id] ?? ""}
              onChange={(event) =>
                setNotes((current) => ({
                  ...current,
                  [selected.id]: event.target.value,
                }))
              }
              placeholder="Record the evidence supporting your decision..."
              className="mt-3 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface2)] p-4 text-sm text-[var(--hype-text)] placeholder:text-[var(--hype-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hype-pink)]"
            />
            <p className="mt-3 text-xs text-[var(--hype-muted)]">
              A reason is required for rejection or an information request.
              Notes are temporary in this preview.
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              <button
                type="button"
                disabled
                className="cursor-not-allowed rounded-lg border border-[var(--hype-line)] px-4 py-3 text-[13px] font-semibold text-[var(--hype-muted)] opacity-50"
              >
                Request information
              </button>
              <SuspendConfirmation
                title={`Reject ${selected.name}'s verification?`}
                description={`${selected.name}'s verification request will be declined and they will be notified with your review note. A review note is required.`}
                triggerLabel="Reject"
                confirmLabel="Confirm rejection"
                onConfirm={() => {
                  const note = notes[selected.id]?.trim();
                  if (!note) {
                    setNotice(
                      "Please add a review note before rejecting this request.",
                    );
                    return;
                  }

                  // Call your rejection API/mutation here, e.g.:
                  // rejectVerification(selected.id, note);
                  setNotice(
                    `${selected.name}'s verification request has been rejected.`,
                  );
                }}
                triggerClassName="w-full rounded-lg border border-[var(--hype-line)] px-4 py-3 text-[13px] font-semibold text-[var(--hype-muted)] hover:border-red-500 hover:text-red-500"
              />

              <Confirmation
                title={`Approve ${selected.name}'s verification?`}
                description={`${selected.name}'s account will be marked as verified and granted full verified access.`}
                triggerLabel="Approve account"
                confirmLabel="Confirm approval"
                onConfirm={() =>
                  setNotice("Preview only: no approval was submitted.")
                }
                triggerClassName="w-full rounded-lg bg-[var(--hype-pink)] px-4 py-3 text-[13px] font-semibold text-white hover:bg-[var(--hype-pink2)]"
              />
            </div>
            {notice && (
              <p
                role="status"
                className="mt-3 text-sm text-[var(--hype-muted)]"
              >
                {notice}
              </p>
            )}
            <p className="mt-3 text-xs text-[var(--hype-muted)]">
              Document access and review decisions are not connected.
            </p>
          </section>
        )}
      </div>
      <footer className="mt-8 flex flex-wrap justify-between gap-3 text-xs text-[var(--hype-muted)]">
        <p>Hypechain administration · Example data</p>
        <p>All times UTC</p>
      </footer>
    </div>
  );
}
