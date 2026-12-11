"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import Confirmation from "@/states/confirmation/Confirmation";

const fields = [
  { id: "country", label: "Country of bank account", value: "United States" },
  { id: "currency", label: "Payout currency", value: "USD — US Dollar" },
  {
    id: "holder",
    label: "Legal account holder",
    value: "Maya Chen",
    wide: true,
  },
  { id: "routing", label: "Routing number", value: "•••••0021" },
  { id: "account", label: "Account number", value: "••••••4821" },
  { id: "type", label: "Account type", value: "Checking", wide: true },
];

function PinInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string[];
  onChange: (value: string[]) => void;
}) {
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  return (
    <fieldset>
      <legend className="text-sm font-medium">{label}</legend>
      <div className="mt-2 flex gap-3">
        {value.map((digit, index) => (
          <input
            key={index}
            ref={(element) => {
              inputs.current[index] = element;
            }}
            type="password"
            inputMode="numeric"
            autoComplete="off"
            maxLength={1}
            required
            value={digit}
            aria-label={`${label}, digit ${index + 1} of 4`}
            onChange={(event) => {
              const next = event.target.value;
              if (next && !/^\d$/.test(next)) return;
              onChange(value.map((item, i) => (i === index ? next : item)));
              if (next && index < 3) inputs.current[index + 1]?.focus();
            }}
            onKeyDown={(event) => {
              if (event.key === "Backspace" && !digit && index > 0)
                inputs.current[index - 1]?.focus();
            }}
            onPaste={(event) => {
              const text = event.clipboardData.getData("text").trim();
              if (!/^\d+$/.test(text)) return;
              event.preventDefault();
              const digits = text.slice(0, 4 - index).split("");
              onChange(
                value.map((item, i) =>
                  i >= index && i < index + digits.length
                    ? digits[i - index]
                    : item,
                ),
              );
              inputs.current[Math.min(index + digits.length, 3)]?.focus();
            }}
            className="h-14 w-14 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface2)] text-center text-lg font-semibold outline-none focus:border-[var(--hype-pink)]"
          />
        ))}
      </div>
    </fieldset>
  );
}

export default function FinanceSettingUp() {
  const [pin, setPin] = useState<string[]>(["", "", "", ""]);
  const [confirmPin, setConfirmPin] = useState<string[]>(["", "", "", ""]);
  const [pinError, setPinError] = useState("");
  const [pinNotice, setPinNotice] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
              Earnings
            </p>
            <h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.02em]">
              Set up how you get paid.
            </h1>
            <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
              Creator workspace · All times in UTC
            </p>
          </div>
          <Link
            href="/brand/finances"
            className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-3 text-sm font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)]"
          >
            Back to finances
          </Link>
        </header>

        <ol
          aria-label="Payout setup steps"
          className="mt-11 flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium text-[var(--hype-pink2)]"
        >
          <li>1&nbsp; Identity</li>
          <li>2&nbsp; Tax details</li>
          <li aria-current="step">3&nbsp; Payout method</li>
          <li>4&nbsp; Review</li>
        </ol>

        <div className="mt-9 grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
          <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
            <h2 className="text-2xl font-semibold">Payout method</h2>
            <p className="mt-3 text-[13px] leading-5 text-[var(--hype-muted)]">
              Sample payout details are shown for preview. Payout setup is not
              connected yet.
            </p>
            <div className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2">
              {fields.map((field) => (
                <div
                  key={field.id}
                  className={field.wide ? "sm:col-span-2" : ""}
                >
                  <label
                    htmlFor={field.id}
                    className="block text-xs font-medium"
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    value={field.value}
                    readOnly
                    className="mt-2 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-3 py-3.5 text-[13px] text-[var(--hype-muted)]"
                  />
                </div>
              ))}
            </div>
            <p className="mt-9 text-[13px] text-[var(--hype-muted)]">
              Account ownership confirmation will be required when setup is
              available.
            </p>
            <button
              type="button"
              disabled
              className="mt-7 w-full cursor-not-allowed rounded-lg bg-[var(--hype-pink)] px-8 py-3 text-[13px] font-semibold text-white opacity-50 sm:w-auto"
            >
              Review payout details
            </button>
          </section>

          <aside className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 lg:min-h-[430px]">
            <h2 className="text-xl font-semibold">Your readiness checklist</h2>
            <p className="mt-3 text-xs text-[var(--hype-muted)]">
              Illustrative example
            </p>
            <ul className="mt-7 space-y-5 text-sm text-[var(--hype-green)]">
              <li>✓&nbsp; Email verified</li>
              <li>✓&nbsp; Identity verified</li>
              <li>✓&nbsp; Tax details complete</li>
              <li>4&nbsp;&nbsp; Verify payout method</li>
            </ul>
            <p className="mt-16 text-[13px] leading-5 text-[var(--hype-muted)]">
              Changing your payout method requires identity verification.
              Scheduled transfers may retain their original destination.
            </p>
          </aside>
        </div>

        <section className="mt-6 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
          <h2 className="text-xl font-semibold">Set withdrawal PIN</h2>
          <p className="mt-2 text-sm text-[var(--hype-muted)]">
            Create a 4-digit PIN to help protect withdrawals.
          </p>
          <form
            className="mt-6 max-w-2xl"
            onSubmit={(event) => {
              event.preventDefault();
              if (pin.join("") !== confirmPin.join("")) {
                setPinError("PINs do not match.");
                setPinNotice("");
                return;
              }

              setPinError("");
              setConfirmOpen(true);
            }}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <PinInput
                label="4-digit PIN"
                value={pin}
                onChange={(value) => {
                  setPin(value);
                  setPinError("");
                  setPinNotice("");
                }}
              />
              <PinInput
                label="Confirm PIN"
                value={confirmPin}
                onChange={(value) => {
                  setConfirmPin(value);
                  setPinError("");
                  setPinNotice("");
                }}
              />
            </div>
            {pinError && (
              <p role="alert" className="mt-4 text-sm text-red-400">
                {pinError}
              </p>
            )}
            {pinNotice && (
              <p
                role="status"
                className="mt-4 text-sm text-[var(--hype-muted)]"
              >
                {pinNotice}
              </p>
            )}
            <button
              type="submit"
              className="mt-6 rounded-lg bg-[var(--hype-pink)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--hype-pink2)]"
            >
              Set withdrawal PIN
            </button>
          </form>
          <Confirmation
            open={confirmOpen}
            onOpenChange={setConfirmOpen}
            hideTrigger
            title="Set withdrawal PIN?"
            description="Set up your PIN to secure your account and authorize transactions."
            triggerLabel="Set withdrawal PIN"
            confirmLabel="Confirm"
            onConfirm={() => {
              setPin(["", "", "", ""]);
              setConfirmPin(["", "", "", ""]);
              setPinNotice(
                "PIN setup is not connected in this preview. No PIN was saved.",
              );
            }}
          />
        </section>
      </div>
    </div>
  );
}
