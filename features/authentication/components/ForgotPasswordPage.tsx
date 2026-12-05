"use client";

import Link from "next/link";
import {
  useRef,
  useState,
  type ClipboardEvent,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { Eye, EyeOff } from "lucide-react";

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<"email" | "otp" | "reset" | "done">("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [error, setError] = useState("");
  const inputClass =
    "mt-[7px] w-full rounded-[9px] border border-[var(--hype-line)] bg-[var(--hype-surface2)] p-3 text-sm text-[var(--hype-text)] focus:border-[var(--hype-pink)] focus:outline-none";
  const buttonClass =
    "w-full rounded-[9px] bg-[var(--hype-pink)] px-3.5 py-2.5 font-bold text-[var(--hype-text)]";

  function updateDigit(value: string, index: number) {
    if (value && !/^\d$/.test(value)) return;
    setOtp((digits) => digits.map((digit, i) => (i === index ? value : digit)));
    setError("");
    if (value && index < 5) inputs.current[index + 1]?.focus();
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLInputElement>,
    index: number,
  ) {
    if (event.key === "Backspace" && !otp[index] && index > 0)
      inputs.current[index - 1]?.focus();
  }

  function handlePaste(event: ClipboardEvent<HTMLInputElement>, index: number) {
    const value = event.clipboardData.getData("text").trim();
    if (!/^\d+$/.test(value)) return;
    event.preventDefault();
    const digits = value.slice(0, 6 - index).split("");
    setOtp((current) =>
      current.map((digit, i) =>
        i >= index && i < index + digits.length ? digits[i - index] : digit,
      ),
    );
    setError("");
    inputs.current[Math.min(index + digits.length, 5)]?.focus();
  }

  function handleReset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password !== confirmation) {
      setError("Passwords do not match.");
      return;
    }
    setError("");
    setPassword("");
    setConfirmation("");
    setStep("done");
  }
  return (
    <section
      id="auth"
      className="grid min-h-screen w-full bg-[var(--hype-bg)] text-sm text-[var(--hype-text)] min-[981px]:grid-cols-[1.2fr_0.8fr]"
    >
      <div className="relative hidden overflow-hidden bg-[radial-gradient(circle_at_20%_80%,var(--hype-soft)_0,transparent_34%)] px-[6vw] py-[45px] after:absolute after:top-[90px] after:right-[-180px] after:h-[500px] after:w-[500px] after:rounded-full after:border after:border-[var(--hype-pink)]/25 min-[981px]:block">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-black tracking-[0.09em]"
        >
          <span className="grid h-[31px] w-[31px] place-items-center rounded-[9px] bg-[var(--hype-pink)] tracking-normal">
            H
          </span>{" "}
          HYPECHAIN
        </Link>
        <div className="relative z-10 mt-[10vh] max-w-[760px]">
          <span className="text-[10px] font-extrabold tracking-[0.17em] text-[var(--hype-muted)]">
            CREATOR VALUE INFRASTRUCTURE
          </span>
          <h1 className="mt-[18px] mb-[25px] text-[clamp(52px,6vw,86px)] leading-[0.96] font-bold tracking-[-0.06em]">
            Influence should be
            <br />
            <em className="text-[var(--hype-pink)] not-italic">measurable.</em>
          </h1>
          <p className="max-w-[600px] text-[17px] leading-[1.65] text-[var(--hype-muted)]">
            Run creator campaigns, connect activity to business outcomes, and
            build a verified record of creator value.
          </p>
          <div className="mt-[52px] flex gap-[45px]">
            <div className="flex flex-col gap-1.5">
              <b className="text-xs">Campaigns</b>
              <small className="text-[10px] text-[var(--hype-muted)]">
                Manage the relationship
              </small>
            </div>
            <div className="flex flex-col gap-1.5">
              <b className="text-xs">HypeTag</b>
              <small className="text-[10px] text-[var(--hype-muted)]">
                Track supported outcomes
              </small>
            </div>
            <div className="flex flex-col gap-1.5">
              <b className="text-xs">Verified Value</b>
              <small className="text-[10px] text-[var(--hype-muted)]">
                Build performance history
              </small>
            </div>
          </div>
        </div>
      </div>
      <div className="grid place-items-center bg-[var(--hype-surface)] p-[35px] min-[981px]:border-l min-[981px]:border-[var(--hype-line)]">
        <div className="w-full max-w-[430px]">
          <Link
            href="/"
            className="mb-10 flex items-center gap-2.5 font-black tracking-[0.09em] min-[981px]:hidden"
          >
            <span className="grid h-[31px] w-[31px] place-items-center rounded-[9px] bg-[var(--hype-pink)] tracking-normal">
              H
            </span>{" "}
            HYPECHAIN
          </Link>
          {step === "email" && (
            <>
              <h1 className="my-2.5 text-[31px] font-bold tracking-[-0.04em]">
                Forgot your password?
              </h1>
              <p className="text-[var(--hype-muted)]">
                Enter the email address associated with your account to reset
                your password.
              </p>
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  setStep("otp");
                }}
              >
                <label className="my-[13px] block text-[10px] text-[var(--hype-muted)]">
                  Email
                  <input
                    className={inputClass}
                    type="email"
                    placeholder="your.email@example.com"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                  />
                </label>
                <button type="submit" className={buttonClass}>
                  Send reset code
                </button>
              </form>
            </>
          )}
          {step === "otp" && (
            <>
              <h1 className="my-2.5 text-[31px] font-bold tracking-[-0.04em]">
                Enter reset code
              </h1>
              <p className="text-[var(--hype-muted)]">
                {" "}
                We&apos;ve sent a 6-digit verification code to {email}.
              </p>
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  if (otp.join("") !== "123456") {
                    setError("Enter the demo code 123456.");
                    return;
                  }
                  setError("");
                  setStep("reset");
                }}
              >
                <div
                  role="group"
                  aria-label="6-digit reset code"
                  className="my-[13px] flex gap-2"
                >
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      ref={(element) => {
                        inputs.current[index] = element;
                      }}
                      aria-label={`Digit ${index + 1} of 6`}
                      className="h-14 min-w-0 flex-1 rounded-[9px] border border-[var(--hype-line)] bg-[var(--hype-surface2)] text-center text-2xl font-black outline-none focus:border-[var(--hype-pink)] focus:ring-4 focus:ring-[var(--hype-pink)]/20"
                      type="text"
                      inputMode="numeric"
                      autoComplete={index === 0 ? "one-time-code" : "off"}
                      maxLength={1}
                      value={digit}
                      onChange={(event) =>
                        updateDigit(event.target.value, index)
                      }
                      onFocus={(event) => event.target.select()}
                      onKeyDown={(event) => handleKeyDown(event, index)}
                      onPaste={(event) => handlePaste(event, index)}
                    />
                  ))}
                </div>
                {error && (
                  <p role="alert" className="mb-3 text-sm text-red-400">
                    {error}
                  </p>
                )}
                <button type="submit" className={buttonClass}>
                  Continue
                </button>
              </form>
              <button
                type="button"
                onClick={() => {
                  setError("");
                  setOtp(Array(6).fill(""));
                  setStep("email");
                }}
                className="mt-3 text-[var(--hype-pink2)] hover:underline"
              >
                Try another email
              </button>
            </>
          )}
          {step === "reset" && (
            <>
              <h1 className="my-2.5 text-[31px] font-bold tracking-[-0.04em]">
                Set new password
              </h1>
              <p className="text-[var(--hype-muted)]">
                Create a new password of at least 8 characters.
              </p>
              <form onSubmit={handleReset}>
                <div className="my-[13px]">
                  <label
                    htmlFor="forgot-new-password"
                    className="block text-[10px] text-[var(--hype-muted)]"
                  >
                    New password
                  </label>
                  <div className="relative mt-[7px]">
                    <input
                      id="forgot-new-password"
                      className={`${inputClass} pr-11`}
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      minLength={8}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 flex items-center px-3 text-[var(--hype-muted)] hover:text-[var(--hype-text)]"
                      onClick={() => setShowPassword((isVisible) => !isVisible)}
                      aria-label={
                        showPassword ? "Hide new password" : "Show new password"
                      }
                      aria-pressed={showPassword}
                    >
                      {showPassword ? (
                        <EyeOff size={16} aria-hidden="true" />
                      ) : (
                        <Eye size={16} aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
                <div className="my-[13px]">
                  <label
                    htmlFor="forgot-confirm-password"
                    className="block text-[10px] text-[var(--hype-muted)]"
                  >
                    Confirm password
                  </label>
                  <div className="relative mt-[7px]">
                    <input
                      id="forgot-confirm-password"
                      className={`${inputClass} pr-11`}
                      type={showConfirmation ? "text" : "password"}
                      autoComplete="new-password"
                      value={confirmation}
                      onChange={(event) => setConfirmation(event.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 flex items-center px-3 text-[var(--hype-muted)] hover:text-[var(--hype-text)]"
                      onClick={() =>
                        setShowConfirmation((isVisible) => !isVisible)
                      }
                      aria-label={
                        showConfirmation
                          ? "Hide confirm password"
                          : "Show confirm password"
                      }
                      aria-pressed={showConfirmation}
                    >
                      {showConfirmation ? (
                        <EyeOff size={16} aria-hidden="true" />
                      ) : (
                        <Eye size={16} aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
                {error && (
                  <p role="alert" className="mb-3 text-sm text-red-400">
                    {error}
                  </p>
                )}
                <button type="submit" className={buttonClass}>
                  Reset password
                </button>
              </form>
            </>
          )}
          {step === "done" && (
            <>
              <h1 className="my-2.5 text-[31px] font-bold tracking-[-0.04em]">
                Password reset complete
              </h1>
              <p className="text-[var(--hype-muted)]">
                Password reset is complete. You can now sign in with your new
                password.
              </p>
            </>
          )}
          <p className="mt-6 text-center text-[var(--hype-muted)]">
            <Link
              href="/signin"
              className="text-[var(--hype-pink2)] hover:underline"
            >
              ? Back to sign in
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
