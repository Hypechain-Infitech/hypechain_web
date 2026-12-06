"use client";

import { useState } from "react";

type Workspace = "brand" | "creator";

const categories = {
  creator: [
    {
      title: "Campaign essentials",
      description: "Applications, invitations, offers, and timelines.",
    },
    {
      title: "Studio & approval",
      description: "Versioning, brand feedback, and publishing safely.",
    },
    {
      title: "Attribution & payouts",
      description: "HypeTag data, earned fees, and transfer status.",
    },
  ],
  brand: [
    {
      title: "Campaign essentials",
      description: "Campaigns, applications, invitations, and timelines.",
    },
    {
      title: "Studio & approval",
      description: "Submissions, creator feedback, and approvals.",
    },
    {
      title: "Attribution & payments",
      description: "HypeTag data, campaign budgets, and payments.",
    },
  ],
};

export default function SupportPage({
  workspace = "brand",
}: {
  workspace?: Workspace;
}) {
  const [search, setSearch] = useState("");
  const matchingCategories = categories[workspace].filter((category) =>
    `${category.title} ${category.description}`
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );

  return (
    <div className="mx-auto w-full max-w-[1200px] p-5 text-[var(--hype-text)] md:p-8">
      <header>
        <p className="text-[10px] font-semibold uppercase text-[var(--hype-pink2)]">
          Support
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">
          A little help, right here.
        </h1>
        <p className="mt-3 text-sm text-[var(--hype-muted)]">
          {workspace === "creator" ? "Creator" : "Brand"} workspace · All times
          in UTC
        </p>
      </header>

      <div className="mt-9">
        <label htmlFor="support-search" className="block text-xs font-medium">
          Search the help center
        </label>
        <input
          id="support-search"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search approvals, HypeTag, payments..."
          className="mt-2 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-3 py-3.5 text-sm outline-none placeholder:text-[var(--hype-muted)] focus:border-[var(--hype-pink)]"
        />
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {matchingCategories.map((category) => (
          <article
            key={category.title}
            className="min-h-[172px] rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6"
          >
            <h2 className="text-lg font-semibold">{category.title}</h2>
            <p className="mt-5 text-sm leading-6 text-[var(--hype-muted)]">
              {category.description}
            </p>
          </article>
        ))}
        {matchingCategories.length === 0 && (
          <p
            className="text-sm text-[var(--hype-muted)] md:col-span-3"
            role="status"
          >
            No help topics match your search.
          </p>
        )}
      </div>

      <div className="mt-7 grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
        <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
          <h2 className="text-xl font-semibold">Need a human?</h2>
          <div className="mt-8 space-y-7">
            <label
              htmlFor="support-topic"
              className="block text-xs font-medium"
            >
              Topic *
              <input
                id="support-topic"
                type="text"
                placeholder="Campaign approval"
                className="mt-2 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-3 py-3.5 text-sm font-normal outline-none placeholder:text-[var(--hype-muted)] focus:border-[var(--hype-pink)]"
              />
            </label>
            <label
              htmlFor="support-details"
              className="block text-xs font-medium"
            >
              Tell us what happened *
              <textarea
                id="support-details"
                rows={3}
                placeholder="Include the campaign, submission, or payout reference. Never include passwords or full bank details."
                className="mt-2 w-full resize-y rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-3 py-3.5 text-sm font-normal outline-none placeholder:text-[var(--hype-muted)] focus:border-[var(--hype-pink)]"
              />
            </label>
          </div>
          <button
            type="button"
            disabled
            className="mt-6 w-full cursor-not-allowed rounded-lg bg-[var(--hype-pink)] px-6 py-3 text-sm font-semibold text-white opacity-50 sm:w-60"
          >
            Send support request
          </button>
          <p className="mt-3 text-xs text-[var(--hype-muted)]">
            Support requests are not connected yet. Your message will not be
            sent.
          </p>
        </section>
        <aside className="min-h-[272px] rounded-xl bg-[var(--hype-soft)] p-6">
          <h2 className="text-2xl font-semibold">We’re here to help.</h2>
          <p className="mt-8 text-sm leading-6 text-[var(--hype-muted)]">
            Support is not connected yet. Your existing cases will appear here
            when available.
          </p>
        </aside>
      </div>
    </div>
  );
}
