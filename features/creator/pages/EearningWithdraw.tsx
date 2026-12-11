"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import Confirmation from "@/states/confirmation/Confirmation";
import {
  earningsSummary,
  payoutDetails,
} from "@/features/creator/data/earnings";

export default function EearningWithdraw() {
  const [withdrawalNotice, setWithdrawalNotice] = useState("");
  const [pin, setPin] = useState<string[]>(["", "", "", ""]);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const pinInputs = useRef<(HTMLInputElement | null)[]>([]);
  const formRef = useRef<HTMLFormElement>(null);
  const availableBalance = earningsSummary.find(
    (item) => item.label === "Available Balance",
  );
  const pendingEscrow = earningsSummary.find(
    (item) => item.label === "Pending (Escrow)",
  );

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
              Earnings
            </p>
            <h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.02em]">
              Withdraw your earnings.
            </h1>
            <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
              Creator workspace · All times in UTC
            </p>
          </div>
          <Link
            href="/creator/earnings"
            className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-3 text-sm font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)]"
          >
            Back to earnings
          </Link>
        </header>

        <div className="mt-10 grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
          <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
            <h2 className="text-xl font-semibold">Withdrawal</h2>
            <div className="mt-8 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface2)] p-5">
              <p className="text-xs text-[var(--hype-muted)]">
                Available to withdraw
              </p>
              <p className="mt-3 text-3xl font-semibold">
                {availableBalance?.value ?? "0 ETH"}
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-semibold">Payout method</h3>
                <p className="mt-2 text-[13px] text-[var(--hype-muted)]">
                  {payoutDetails.method} · Sample
                </p>
              </div>
              <Link
                href="/creator/earnings/setup"
                className="rounded-lg border border-[var(--hype-line)] px-5 py-3 text-[13px] font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)]"
              >
                Manage method
              </Link>
            </div>

            <form
              ref={formRef}
              className="mt-8"
              onSubmit={(event) => {
                event.preventDefault();
                setWithdrawalNotice("");
                setConfirmOpen(true);
              }}
            >
              <div className="space-y-5">
                <label
                  htmlFor="withdrawal-method"
                  className="block text-sm font-medium"
                >
                  Withdrawal method
                  <select
                    id="withdrawal-method"
                    name="method"
                    defaultValue=""
                    required
                    className="mt-2 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-3 py-3 text-sm text-[var(--hype-text)]"
                  >
                    <option value="" disabled>
                      Select a withdrawal method
                    </option>
                    <option value="crypto">Base L2 (Crypto ETH)</option>
                    <option value="mpesa">M-Pesa (Mobile Money KES)</option>
                    <option value="bank">Bank Transfer</option>
                    <option value="stripe">Stripe (Card/Bank)</option>
                    <option value="paystack">Paystack (Card/Bank)</option>
                    <option value="transak">
                      Transak (Card/Bank/Mobile Money)
                    </option>
                    <option value="onramper">
                      Onramper (Card/Bank/Mobile Money)
                    </option>
                    <option value="celo">
                      Celo Ramp (M-Pesa via Kotani Pay)
                    </option>
                  </select>
                </label>
                <label
                  htmlFor="withdrawal-amount"
                  className="block text-sm font-medium"
                >
                  Amount ETH
                  <input
                    id="withdrawal-amount"
                    name="amount"
                    type="number"
                    min="0"
                    step="any"
                    required
                    placeholder="Enter amount"
                    className="mt-2 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-3 py-3 text-sm text-[var(--hype-text)]"
                  />
                </label>
                <fieldset>
                  <legend className="text-sm font-medium">Withdrawal PIN</legend>
                  <div className="mt-2 flex gap-3">
                    {pin.map((digit, index) => (
                      <input key={index} ref={(element) => { pinInputs.current[index] = element; }} type="password" inputMode="numeric" autoComplete="off" maxLength={1} required value={digit} aria-label={`Withdrawal PIN digit ${index + 1} of 4`}
                        onChange={(event) => {
                          const value = event.target.value;
                          if (value && !/^\d$/.test(value)) return;
                          setPin((current) => current.map((item, i) => i === index ? value : item));
                          if (value && index < 3) pinInputs.current[index + 1]?.focus();
                        }}
                        onKeyDown={(event) => { if (event.key === "Backspace" && !digit && index > 0) pinInputs.current[index - 1]?.focus(); }}
                        onPaste={(event) => {
                          const value = event.clipboardData.getData("text").trim();
                          if (!/^\d+$/.test(value)) return;
                          event.preventDefault();
                          const digits = value.slice(0, 4 - index).split("");
                          setPin((current) => current.map((item, i) => i >= index && i < index + digits.length ? digits[i - index] : item));
                          pinInputs.current[Math.min(index + digits.length, 3)]?.focus();
                        }}
                        className="h-14 w-14 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface2)] text-center text-lg font-semibold outline-none focus:border-[var(--hype-pink)]" />
                    ))}
                  </div>
                </fieldset>
                <p className="text-xs leading-5 text-[var(--hype-muted)]">
                  Your withdrawal PIN is set.{" "}
                  <Link
                    href="/creator/settings/security"
                    className="font-medium text-[var(--hype-pink2)] hover:underline"
                  >
                    Manage it in Settings
                  </Link>
                </p>
              </div>

              <button
                type="submit"
                className="mt-9 w-full rounded-lg bg-[var(--hype-pink)] px-10 py-3 text-[13px] font-semibold text-[var(--hype-bg)] hover:bg-[var(--hype-pink2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
              >
                Withdraw funds
              </button>
              {withdrawalNotice && (
                <p
                  role="status"
                  className="mt-4 text-sm text-[var(--hype-muted)]"
                >
                  {withdrawalNotice}
                </p>
              )}
            </form>
            <Confirmation
              open={confirmOpen}
              onOpenChange={setConfirmOpen}
              hideTrigger
              title="Withdraw funds?"
              description="Confirm your withdrawal request."
              triggerLabel="Withdraw funds"
              confirmLabel="Withdraw funds"
              onConfirm={() => {
                formRef.current?.reset();
                setPin(["", "", "", ""]);
                setWithdrawalNotice("Withdrawals are not connected in this preview. No request was sent.");
              }}
            />
          </section>

          <div className="space-y-6">
            <aside className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
              <h2 className="text-xl font-semibold">Your earnings</h2>
              <dl className="mt-8 space-y-6 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-[var(--hype-muted)]">
                    Available Balance
                  </dt>
                  <dd className="font-semibold">
                    {availableBalance?.value ?? "0 ETH"}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[var(--hype-muted)]">Pending (Escrow)</dt>
                  <dd className="font-semibold">
                    {pendingEscrow?.value ?? "0 ETH"}
                  </dd>
                </div>
              </dl>
              <p className="mt-8 text-[13px] leading-5 text-[var(--hype-muted)]">
                Pending escrow is in processing and is not included in your
                available balance.
              </p>
              <Link
                href="/creator/earnings/pay-261106-042"
                className="mt-6 inline-block text-sm font-medium text-[var(--hype-pink2)] hover:underline"
              >
                View scheduled payout
              </Link>
            </aside>
            <section className="flex items-center justify-between gap-4 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
              <div>
                <h3 className="text-sm font-medium">Withdrawal PIN</h3>
                <p className="mt-1 text-xs text-[var(--hype-muted)]">
                  PIN is set for your account
                </p>
              </div>
              <span className="rounded-full bg-[var(--hype-green)]/10 px-3 py-1 text-xs font-semibold text-[var(--hype-green)]">
                Set
              </span>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
