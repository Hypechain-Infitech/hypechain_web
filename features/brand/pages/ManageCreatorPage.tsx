"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { UserRound } from "lucide-react";
import CreatorPerformance from "./CreatorPerformance";
import { transactions } from "../data/transaction";
import {
  creators,
  creatorContracts,
  type CreatorPreview,
} from "../data/creators";

const panel =
  "rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6";

export default function ManageCreatorPage({
  creator,
  campaignScope,
  collaborationId,
}: {
  creator: CreatorPreview;
  campaignScope?: string;
  collaborationId?: string;
}) {
  const [tab, setTab] = useState<"overview" | "performance" | "payments">(
    "overview",
  );
  const [selectedCampaign, setSelectedCampaign] = useState<string | null>(campaignScope ?? null);
  const brandContracts = creatorContracts.filter(
    (item) => item.creatorId === creator.id && (!campaignScope || item.campaign === campaignScope),
  );
  brandContracts.sort(
    (a, b) =>
      Number(a.status === "terminated") - Number(b.status === "terminated"),
  );
  const selectedContract =
    brandContracts.find((item) => item.campaign === selectedCampaign) ??
    brandContracts[0] ??
    null;
  // Sample transactions have no campaign association; do not attribute them to a scoped campaign.
  const creatorTransactions = campaignScope ? [] : transactions.filter((transaction) => String(transaction.user_id) === creator.id);
  return (
    <div className="mx-auto min-h-screen max-w-[1500px] p-5 text-[var(--hype-text)] md:p-8">
      <header className="flex flex-wrap items-start justify-between gap-5">
        <div>
          <p className="mb-3 text-xs font-bold uppercase text-[var(--hype-pink2)]">
            <Link href="/brand/creators" className="hover:underline">
              Creators
            </Link>{" "}
            / Manage creator
          </p>
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Manage creator
          </h1>
          <p className="mt-2 text-sm text-[var(--hype-muted)]">
            Review your collaboration with {creator.name}.
          </p>
        </div>
        <Link
          href={collaborationId ? `/brand/collaborations/${encodeURIComponent(collaborationId)}` : "/brand/creators"}
          className="rounded-lg border border-[var(--hype-line)] px-5 py-2.5 text-sm font-semibold text-[var(--hype-muted)] hover:text-[var(--hype-text)]"
        >
          {collaborationId ? "Back to collaboration" : "Back to creators"}
        </Link>
      </header>
      {campaignScope && <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-3 text-sm"><p>Campaign: <span className="font-semibold">{campaignScope}</span></p></div>}
      <nav
        aria-label="Creator management sections"
        className="mt-8 flex gap-7 overflow-x-auto border-b border-[var(--hype-line)] sm:gap-10"
      >
        {(
          [
            ["overview", "Overview"],
            ["performance", "Performance"],
            ["payments", "Payment history"],
          ] as const
        ).map(([key, title]) => (
          <button
            key={key}
            type="button"
            aria-current={tab === key ? "page" : undefined}
            onClick={() => setTab(key)}
            className={`shrink-0 border-b-[3px] pb-4 text-sm font-semibold ${tab === key ? "border-[var(--hype-pink)] text-[var(--hype-pink2)]" : "border-transparent text-[var(--hype-muted)] hover:text-[var(--hype-text)]"}`}
          >
            {title}
          </button>
        ))}
      </nav>
      {tab === "overview" && (
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <section className={panel}>
              <div className="flex flex-wrap items-center gap-4">
                <div className="relative grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-full bg-[var(--hype-surface2)] text-[var(--hype-muted)]">
                  {creator.image ? (
                    <Image
                      src={creator.image}
                      alt={`Portrait of ${creator.name}`}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  ) : (
                    <UserRound aria-hidden="true" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-xl font-semibold">{creator.name}</h2>
                  <p className="mt-1 text-sm text-[var(--hype-muted)]">
                    {creator.instagram ?? creator.tiktok ?? creator.youtube}
                  </p>
                  <p className="mt-2 text-xs text-[var(--hype-pink2)]">
                    {creator.niches.join(" · ")}
                  </p>
                </div>
                <span className="rounded-full bg-[var(--hype-green)]/10 px-3 py-1.5 text-xs font-medium text-[var(--hype-green)]">
                  {selectedContract?.status === "terminated" ? "Sample ended collaboration" : "Sample active collaboration"}
                </span>
              </div>
            </section>

            <section className={panel}>
              <h2 className="text-xl font-semibold">Brand contracts</h2>
              <p className="mt-2 text-sm text-[var(--hype-muted)]">
                Sample collaborations between {creator.name} and this brand.
                Contract records are not connected.
              </p>
              <div className="mt-6 overflow-x-auto rounded-lg border border-[var(--hype-line)]">
                <table className="w-full min-w-[480px] text-left text-sm">
                  <thead className="bg-[var(--hype-surface2)] text-xs text-[var(--hype-muted)]">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Creator
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Campaign
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Status
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        <span className="sr-only">Action</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--hype-line)]">
                    {brandContracts.map((item) => {
                      const person = creators.find(
                        (entry) => entry.id === item.creatorId,
                      );
                      if (!person) return null;
                      return (
                        <tr key={`${item.creatorId}-${item.campaign}`}>
                          <td className="px-4 py-4 font-medium">
                            {person.name}
                          </td>
                          <td className="px-4 py-4 text-[var(--hype-muted)]">
                            {item.campaign}
                          </td>
                          <td className="px-4 py-4">
                            <span
                              className={`rounded-full px-2.5 py-1 text-xs ${item.status === "active" ? "bg-[var(--hype-green)]/10 text-[var(--hype-green)]" : "bg-[var(--hype-surface2)] text-[var(--hype-muted)]"}`}
                            >
                              {item.status === "active"
                                ? "Active"
                                : "Terminated"}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-right">
                            <button
                              type="button"
                              onClick={() => setSelectedCampaign(item.campaign)}
                              aria-pressed={
                                selectedContract?.campaign === item.campaign
                              }
                              className="text-sm font-medium text-[var(--hype-pink2)] hover:underline"
                            >
                              View
                              <span className="sr-only">
                                {" "}
                                {item.campaign} contract
                              </span>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-[var(--hype-muted)]">
                These contract statuses are sample data.
              </p>
            </section>
          </div>
          <aside className={`${panel} space-y-5`} aria-live="polite">
            <div>
              <h2 className="text-xl font-semibold">Contract</h2>
              <p className="mt-2 text-sm text-[var(--hype-muted)]">
                {selectedContract
                  ? `Agreement for ${selectedContract.campaign}.`
                  : "Select a contract from the table to view its details."}
              </p>
            </div>
            {selectedContract && (
              <>
                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="text-xs text-[var(--hype-muted)]">
                      Campaign
                    </dt>
                    <dd className="mt-1">{selectedContract.campaign}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[var(--hype-muted)]">Status</dt>
                    <dd className="mt-1">
                      {selectedContract.status === "active"
                        ? "Sample active collaboration"
                        : "Sample terminated contract"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[var(--hype-muted)]">
                      Contract terms
                    </dt>
                    <dd className="mt-1 text-[var(--hype-muted)]">
                      Not available
                    </dd>
                  </div>
                </dl>
                {selectedContract.status === "active" && (
                  <div className="border-t border-[var(--hype-line)] pt-5">
                    <h3 className="font-semibold">Terminate contract</h3>
                    <p className="mt-2 text-xs leading-5 text-[var(--hype-muted)]">
                      Contract termination is unavailable until contract
                      management is connected.
                    </p>
                    <button
                      type="button"
                      disabled
                      title="Contract termination is not connected yet"
                      className="mt-4 w-full cursor-not-allowed rounded-lg border border-red-500/40 px-4 py-2.5 text-sm font-semibold text-red-400 opacity-60"
                    >
                      Terminate contract
                    </button>
                  </div>
                )}
              </>
            )}
          </aside>
        </div>
      )}
      {tab === "performance" && (
        <CreatorPerformance
          contracts={brandContracts}
          selectedCampaign={selectedContract?.campaign ?? null}
          onSelect={setSelectedCampaign}
        />
      )}
      {tab === "payments" && (
        <section className="mt-6">
          <h2 className="text-xl font-semibold">Payment history</h2>
          <p className="mt-2 text-sm text-[var(--hype-muted)]">Sample transactions for {creator.name}. Live payment data is not connected.</p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="bg-[var(--hype-surface2)] text-xs text-[var(--hype-muted)]"><tr><th scope="col" className="px-4 py-3 font-medium">Reference</th><th scope="col" className="px-4 py-3 font-medium">Type</th><th scope="col" className="px-4 py-3 font-medium">Method</th><th scope="col" className="px-4 py-3 font-medium">Amount</th><th scope="col" className="px-4 py-3 font-medium">Status</th></tr></thead>
              <tbody>{creatorTransactions.length ? creatorTransactions.map((transaction, index) => <tr key={transaction.reference ?? index} className="border-t border-[var(--hype-line)]"><td className="px-4 py-4 font-medium">{transaction.reference ?? "—"}</td><td className="px-4 py-4 capitalize text-[var(--hype-muted)]">{transaction.type}</td><td className="px-4 py-4 capitalize text-[var(--hype-muted)]">{transaction.method}</td><td className="px-4 py-4">{transaction.amount_eth != null ? `${transaction.amount_eth} ETH` : transaction.amount_fiat != null ? `${transaction.amount_fiat} ${transaction.currency ?? ""}` : "—"}</td><td className="px-4 py-4"><span className={`rounded-full px-2.5 py-1 text-xs capitalize ${transaction.status === "completed" ? "bg-[var(--hype-green)]/10 text-[var(--hype-green)]" : transaction.status === "failed" ? "bg-red-500/10 text-red-400" : "bg-[var(--hype-amber)]/10 text-[var(--hype-amber)]"}`}>{transaction.status}</span></td></tr>) : <tr className="border-t border-[var(--hype-line)]"><td colSpan={5} className="px-4 py-10 text-center text-sm text-[var(--hype-muted)]">{campaignScope ? "Campaign-specific payment data is unavailable; sample transactions do not identify a campaign." : "No sample transactions for this creator."}</td></tr>}</tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
