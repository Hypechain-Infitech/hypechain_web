"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowLeftRight,
  Building2,
  CreditCard,
  Landmark,
  Repeat2,
  Smartphone,
  SmartphoneNfc,
  Wallet,
} from "lucide-react";
import Confirmation from "@/states/confirmation/Confirmation";

export const depositMethods = [
  { value: "crypto", label: "Base L2 (Crypto ETH)", icon: Wallet },
  { value: "transak", label: "Debit Card / Apple Pay", icon: CreditCard },
  { value: "onramper", label: "Onramper", icon: ArrowLeftRight },
  { value: "celo", label: "Celo Ramp (Kotani Pay)", icon: Smartphone },
];

export const withdrawalMethods = [
  { value: "crypto", label: "Base L2 (Crypto ETH)", icon: Wallet },
  { value: "mpesa", label: "M-Pesa", icon: Smartphone },
  { value: "bank", label: "Bank Transfer", icon: Landmark },
  { value: "stripe", label: "Stripe", icon: CreditCard },
  { value: "paystack", label: "Paystack", icon: Building2 },
  { value: "transak", label: "Transak", icon: ArrowLeftRight },
  { value: "onramper", label: "Onramper", icon: Repeat2 },
  { value: "celo", label: "Celo / Kotani Pay", icon: SmartphoneNfc },
];

type Action = "deposit" | "withdraw";

export default function AddFundsPage() {
  const [action, setAction] = useState<Action>("deposit");
  const [amount, setAmount] = useState("");
  const [pin, setPin] = useState<string[]>(["", "", "", ""]);
  const pinInputs = useRef<(HTMLInputElement | null)[]>([]);
  const [method, setMethod] = useState("crypto");
  const methods = action === "deposit" ? depositMethods : withdrawalMethods;

  function changeAction(next: Action) {
    setAction(next);
    setMethod("crypto");
    setAmount("");
    setPin(["", "", "", ""]);
  }

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
              Finances
            </p>
            <h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.02em]">
              Manage your funds.
            </h1>
            <p className="mt-3 text-sm text-[var(--hype-muted)]">
              Deposit or withdraw funds from your wallet.
            </p>
          </div>
          <Link
            href="/brand/finances"
            className="w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-3 text-center text-sm font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)] sm:w-auto"
          >
            Back to finances
          </Link>
        </header>

        <div className="mt-10 grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
          <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
            <div
              className="grid grid-cols-2 gap-2 rounded-lg bg-[var(--hype-surface2)] p-1"
              aria-label="Choose transaction type"
            >
              {(["deposit", "withdraw"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={action === item}
                  onClick={() => changeAction(item)}
                  className={`rounded-md px-4 py-3 text-sm font-semibold ${action === item ? "bg-[var(--hype-pink)] text-white" : "text-[var(--hype-muted)] hover:text-[var(--hype-text)]"}`}
                >
                  {item === "deposit" ? "Add Funds" : "Withdraw"}
                </button>
              ))}
            </div>

            <label
              htmlFor="funds-method"
              className="mt-8 block text-xs font-bold uppercase tracking-wide text-[var(--hype-muted)]"
            >
              {action === "deposit" ? "Deposit method" : "Withdrawal method"}
            </label>
            <select
              id="funds-method"
              value={method}
              onChange={(event) => setMethod(event.target.value)}
              className="mt-2 w-full rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface2)] px-4 py-4 text-sm font-semibold outline-none focus:border-[var(--hype-pink)]"
            >
              {methods.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
            <label
              htmlFor="funds-amount"
              className="mt-8 block text-xs font-bold uppercase tracking-wide text-[var(--hype-muted)]"
            >
              Amount (ETH)
            </label>
            <div className="relative mt-2">
              <input
                id="funds-amount"
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                placeholder="0.00"
                className="w-full rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface2)] px-4 py-4 pr-16 text-lg font-semibold outline-none focus:border-[var(--hype-pink)]"
              />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-[var(--hype-muted)]">
                ETH
              </span>
            </div>
            {method === "crypto" && (
              <>
                <label
                  htmlFor="funds-wallet"
                  className="mt-8 block text-xs font-bold uppercase tracking-wide text-[var(--hype-muted)]"
                >
                  {action === "deposit"
                    ? "Connected wallet"
                    : "Wallet to send from"}
                </label>
                <input
                  id="funds-wallet"
                  type="text"
                  disabled
                  placeholder="0x..."
                  className="mt-2 w-full rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface2)] px-4 py-4 text-sm text-[var(--hype-muted)]"
                />
              </>
            )}
            {action === "withdraw" && (
              <>
                <fieldset className="mt-8">
                  <legend className="text-xs font-bold uppercase tracking-wide text-[var(--hype-muted)]">Withdrawal PIN</legend>
                  <div className="mt-2 flex gap-3">
                    {pin.map((digit, index) => (
                      <input
                        key={index}
                        ref={(element) => { pinInputs.current[index] = element; }}
                        type="password" inputMode="numeric" autoComplete="off" maxLength={1}
                        aria-label={`Withdrawal PIN digit ${index + 1} of 4`}
                        value={digit}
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
                        className="h-14 w-14 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface2)] text-center text-lg font-semibold outline-none focus:border-[var(--hype-pink)]"
                      />
                    ))}
                  </div>
                </fieldset>
                <p className="mt-3 text-xs leading-5 text-[var(--hype-muted)]">
                  Withdrawal PIN setup is not connected.{" "}
                  <Link
                    href="/brand/finances/setup"
                    className="text-[var(--hype-pink2)] hover:underline"
                  >
                    View finance setup
                  </Link>
                </p>
              </>
            )}
            <Confirmation
              title={
                action === "deposit" ? "Deposit funds?" : "Withdraw funds?"
              }
              description={`Confirm this ${action === "deposit" ? "deposit" : "withdrawal"} to transfer funds ${action === "deposit" ? "into" : "from"} your account.`}
              triggerLabel={
                action === "deposit" ? "Deposit Funds" : "Withdraw Funds"
              }
              confirmLabel={
                action === "deposit" ? "Deposit funds" : "Withdraw funds"
              }
              confirmDisabled
              onConfirm={() => {}}
              triggerClassName="mt-8 w-full rounded-xl bg-[var(--hype-pink)] px-8 py-4 text-sm font-semibold text-white hover:bg-[var(--hype-pink2)]"
            />
            <p className="mt-4 text-center text-xs leading-5 text-[var(--hype-muted)]">
              Payment providers and wallets are not connected in this preview.
              No funds will be transferred.
            </p>
          </section>
          <aside className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
            <h2 className="text-xl font-semibold">Wallet overview</h2>
            <p className="mt-7 text-xs text-[var(--hype-muted)]">
              Available balance · Sample
            </p>
            <p className="mt-2 text-[30px] font-semibold">0.00 ETH</p>
            <p className="mt-7 text-sm leading-6 text-[var(--hype-muted)]">
              Your wallet balance supports campaign budgets and creator
              payments.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
