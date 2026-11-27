"use client";

import Link from "next/link";
import { useState } from "react";
import { financeSummary } from "@/features/brand/data/finances";

const presets = [500, 1000, 2500, 5000];

export default function AddFundsPage() {
  const [amount, setAmount] = useState("");
  const balance = financeSummary.find((item) => item.label === "Available balance");

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div><p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">Finances</p><h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.02em]">Add funds to your wallet.</h1><p className="mt-3 text-sm text-[var(--hype-muted)]">Keep your campaigns and creator payments moving.</p></div>
          <Link href="/brand/finances" className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-3 text-sm font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)]">Back to finances</Link>
        </header>

        <div className="mt-10 grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
          <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
            <h2 className="text-xl font-semibold">Choose an amount</h2>
            <p className="mt-3 text-[13px] leading-5 text-[var(--hype-muted)]">Select or enter the amount you would like to add in USD.</p>
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">{presets.map((preset) => <button key={preset} type="button" aria-pressed={amount === String(preset)} onClick={() => setAmount(String(preset))} className={`rounded-lg border px-4 py-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)] ${amount === String(preset) ? "border-[var(--hype-pink)] bg-[var(--hype-soft)] text-[var(--hype-pink2)]" : "border-[var(--hype-line)] text-[var(--hype-muted)] hover:border-[var(--hype-pink)]"}`}>${preset.toLocaleString("en-US")}</button>)}</div>
            <label htmlFor="funding-amount" className="mt-8 block text-xs font-medium">Amount (USD)</label>
            <input id="funding-amount" type="number" min="0.01" step="0.01" inputMode="decimal" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="Enter an amount" className="mt-2 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-3 py-3.5 text-sm text-[var(--hype-text)] placeholder:text-[var(--hype-muted)]" />
            <h3 className="mt-9 text-base font-semibold">Payment method</h3>
            <p className="mt-3 text-[13px] leading-5 text-[var(--hype-muted)]">Payment methods will be available when funding is connected.</p>
            <button type="button" disabled className="mt-8 cursor-not-allowed rounded-lg bg-[var(--hype-pink)] px-10 py-3 text-[13px] font-semibold text-white opacity-50">Continue to payment</button>
            <p className="mt-3 text-xs text-[var(--hype-muted)]">Adding funds is not available in this preview.</p>
          </section>
          <aside className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
            <h2 className="text-xl font-semibold">Wallet overview</h2>
            <p className="mt-7 text-xs text-[var(--hype-muted)]">Available balance · Sample</p>
            <p className="mt-2 text-[30px] font-semibold">{balance?.value ?? "Unavailable"}</p>
            <p className="mt-7 text-[13px] leading-5 text-[var(--hype-muted)]">Your wallet balance supports campaign budgets and creator payments.</p>
          </aside>
        </div>
      </div>
    </div>
  );
}
