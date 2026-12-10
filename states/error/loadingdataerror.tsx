"use client";

import Link from "next/link";

export default function LoadingDataErrorPage({
  onRetry,
  reference = "HC-ERR-502",
}: {
  onRetry?: () => void;
  reference?: string;
}) {
  return (
    <main className="mx-auto min-h-screen w-full max-w-[1500px] p-5 text-[var(--hype-text)] md:p-8">
      <header className="mb-8">
        <p className="mb-3 text-xs font-bold uppercase tracking-wide text-[var(--hype-pink2)]">
          Records
        </p>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Your Creator records
        </h1>
        <p className="mt-2 text-sm text-[var(--hype-muted)]">
          Creator workspace
        </p>
      </header>
      <section
        role="alert"
        aria-labelledby="loading-error-title"
        className="min-h-[320px] rounded-xl bg-[#fbedef] p-6 sm:p-8"
      >
        <h2
          id="loading-error-title"
          className="text-xl font-bold text-[#cf293a]"
        >
          We couldn’t load your records.
        </h2>
        <p className="mt-8 max-w-xl text-sm leading-5 text-[#cf4653]">
          Your data is safe. Try again in a moment. If this continues, contact
          support with reference {reference}.
        </p>
        <div className="mt-14 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => (onRetry ? onRetry() : window.location.reload())}
            className="min-h-10 rounded-md bg-[var(--hype-pink)] px-6 text-xs font-semibold text-white hover:opacity-90 sm:w-48"
          >
            Try again
          </button>
          <Link
            href="/creator/support"
            className="flex min-h-10 items-center justify-center rounded-md border border-[#e6e5eb] bg-white px-6 text-xs font-semibold text-[#676778] hover:bg-[#f8f8fa] sm:w-60"
          >
            Contact support
          </Link>
        </div>
      </section>
    </main>
  );
}
