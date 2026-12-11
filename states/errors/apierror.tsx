"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowLeft, Mail, RefreshCw } from "lucide-react";

export default function ApiErrorPage({ onRetry }: { onRetry?: () => void }) {
  const router = useRouter();

  function goBack() {
    if (
      document.referrer &&
      new URL(document.referrer).origin === window.location.origin
    ) {
      router.back();
    } else {
      router.push("/");
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--hype-bg)] px-6 py-24 text-[var(--hype-text)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,var(--hype-soft)_0,transparent_45%)]"
      />
      <Link
        href="/"
        className="absolute top-8 left-6 z-10 inline-flex items-center gap-2.5 font-black tracking-[0.09em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)] sm:top-10 sm:left-10"
      >
        <span className="grid h-[31px] w-[31px] place-items-center rounded-[9px] bg-[var(--hype-pink)] tracking-normal text-white">
          H
        </span>
        HYPECHAIN
      </Link>
      <section
        aria-labelledby="api-error-title"
        className="relative w-full max-w-xl text-center"
      >
        <Image
          src="/states/api-error-transparent.png"
          alt=""
          width={1672}
          height={941}
          priority
          className="mx-auto mb-7 w-full max-w-[340px] rounded-2xl"
        />
        <h1
          id="api-error-title"
          className="mt-4 text-4xl font-bold tracking-[-0.05em] sm:text-5xl"
        >
          We couldn’t complete your request.
        </h1>
        <p className="mx-auto mt-4 max-w-md leading-relaxed text-[var(--hype-muted)]">
          A service is unavailable or something went wrong. Please try again in
          a moment.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onRetry ?? goBack}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[9px] bg-[var(--hype-pink)] px-6 font-bold text-white transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
          >
            <RefreshCw size={16} aria-hidden="true" /> Retry Request
          </button>
          <button
            type="button"
            onClick={goBack}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[9px] border border-[var(--hype-line)] bg-[var(--hype-surface)] px-6 font-bold transition hover:bg-[var(--hype-surface2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
          >
            <ArrowLeft size={16} aria-hidden="true" /> Go Back
          </button>
        </div>
        {!onRetry && (
          <p className="mx-auto mt-4 max-w-md text-sm text-[var(--hype-muted)]">
            Return to the previous page to try your request again.
          </p>
        )}
        <p className="mt-8 text-sm text-[var(--hype-muted)]">
          Still having trouble?
        </p>
        <a
          href="mailto:support@hypechain.com"
          className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[var(--hype-pink2)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
        >
          <Mail size={16} aria-hidden="true" /> Contact Support
        </a>
      </section>
    </main>
  );
}
