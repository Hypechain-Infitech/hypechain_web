"use client";

import Link from "next/link";
import {
  useRef,
  useState,
  useSyncExternalStore,
  type ClipboardEvent,
  type FormEvent,
  type KeyboardEvent,
} from "react";

type Details = { email: string; role: "brand" | "creator" };

const subscribe = () => () => {};
function readDetails(): Details | null {
  try {
    const stored = JSON.parse(
      sessionStorage.getItem("hypechain-verification") || "null",
    );
    return stored &&
      typeof stored.email === "string" &&
      stored.email &&
      (stored.role === "brand" || stored.role === "creator")
      ? stored
      : null;
  } catch {
    return null;
  }
}

export default function VerifyEmailPage() {
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const details = ready ? readDetails() : null;
  const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [verified, setVerified] = useState(false);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  function updateDigit(value: string, index: number) {
    if (value && !/^\d$/.test(value)) return;
    setOtp((digits) => digits.map((digit, i) => (i === index ? value : digit)));
    setError("");
    if (value && index < 5) inputs.current[index + 1]?.focus();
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

  function handleKeyDown(
    event: KeyboardEvent<HTMLInputElement>,
    index: number,
  ) {
    if (event.key === "Backspace" && !otp[index] && index > 0)
      inputs.current[index - 1]?.focus();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (otp.join("").length !== 6) {
      setError("Please enter a valid 6-digit code.");
      return;
    }
    if (otp.join("") !== "123456") {
      setError("Incorrect demo code. Try 123456.");
      return;
    }
    setVerified(true);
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

          {!ready ? (
            <p className="text-[var(--hype-muted)]">Loading...</p>
          ) : !details ? (
            <>
              <h1 className="my-2.5 text-[31px] font-bold tracking-[-0.04em]">
                Start your signup
              </h1>
              <p className="mb-6 text-sm text-[var(--hype-muted)]">
                Enter your details to try email verification.
              </p>
              <Link
                href="/signup"
                className="text-[var(--hype-pink2)] hover:underline"
              >
                Go to signup
              </Link>
            </>
          ) : verified ? (
            <>
              <h1 className="my-2.5 text-[31px] font-bold tracking-[-0.04em]">
                Email verification complete
              </h1>
              <p className="mb-6 text-sm text-[var(--hype-muted)]">
                Account was successfully verified. Explore the {details.role}{" "}
                dashboard.
              </p>
              <Link
                href={`/${details.role}/overview`}
                className="block rounded-[9px] bg-[var(--hype-pink)] px-3.5 py-2.5 text-center font-bold"
              >
                Continue to dashboard(Demo)
              </Link>
            </>
          ) : (
            <>
              <h1 className="my-2.5 text-[31px] font-bold tracking-[-0.04em]">
                Check your email
              </h1>
              <p className="text-sm leading-relaxed text-[var(--hype-muted)]">
                We&apos;ve sent a 6-digit verification code to {" "}
                <strong className="text-[var(--hype-text)]">
                  {details.email}
                </strong>
              </p>
              <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400"
                  >
                    {error}
                  </p>
                )}
                <div className="flex justify-between gap-2">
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
                <button
                  type="submit"
                  className="w-full rounded-[9px] bg-[var(--hype-pink)] px-3.5 py-2.5 font-bold transition duration-200 hover:-translate-y-px hover:shadow-[0_8px_26px_color-mix(in_srgb,var(--hype-pink)_18%,transparent)]"
                >
                  Verify code
                </button>
              </form>
              <p className="mt-8 text-sm text-[var(--hype-muted)]">
                Need the code again?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setOtp(Array(6).fill(""));
                    setError("");
                    setMessage("Demo code: 123456.");
                    inputs.current[0]?.focus();
                  }}
                  className="font-bold text-[var(--hype-pink2)] hover:underline"
                >
                  Resend
                </button>
              </p>
              {message && (
                <p
                  role="status"
                  className="mt-3 text-sm text-[var(--hype-muted)]"
                >
                  {message}
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
