"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowLeft, RefreshCw } from "lucide-react";

export default function NetworkErrorPage({
  onRetry,
}: {
  onRetry?: () => void;
}) {
  const router = useRouter();
  const [connectionStatus, setConnectionStatus] = useState<string | null>(null);

  function retry() {
    if (onRetry) {
      onRetry();
    } else if (
      document.referrer &&
      new URL(document.referrer).origin === window.location.origin
    ) {
      window.history.back();
    } else {
      router.push("/");
    }
  }

  function checkConnection() {
    setConnectionStatus(
      navigator.onLine
        ? "Your device appears to be online, but the server may still be unreachable. Try again in a moment."
        : "Your device appears to be offline. Check your Wi-Fi or mobile data, then try again.",
    );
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
        aria-labelledby="network-error-title"
        className="relative w-full max-w-xl text-center"
      >
        <Image
          src="/states/network-error-transparent.png"
          alt=""
          width={1536}
          height={1024}
          priority
          className="mx-auto mb-3 w-full max-w-[340px] rounded-2xl"
        />
        <p className="text-[10px] font-extrabold tracking-[0.17em] text-[var(--hype-pink2)]">
          NETWORK ERROR
        </p>
        <h1
          id="network-error-title"
          className="mt-4 text-4xl font-bold tracking-[-0.05em] sm:text-5xl"
        >
          Connection lost...
        </h1>
        <p className="mx-auto mt-4 max-w-md leading-relaxed text-[var(--hype-muted)]">
          We couldn’t reach the server. Check your internet connection and try
          again.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={retry}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[9px] bg-[var(--hype-pink)] px-6 font-bold text-white transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
          >
            <RefreshCw size={16} aria-hidden="true" /> Try Again
          </button>
          <button
            type="button"
            onClick={checkConnection}
            className="inline-flex min-h-12 items-center justify-center rounded-[9px] border border-[var(--hype-line)] bg-[var(--hype-surface)] px-6 font-bold transition hover:bg-[var(--hype-surface2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
          >
            Check Connection
          </button>
        </div>
        <p
          role="status"
          className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-[var(--hype-muted)]"
        >
          {connectionStatus}
        </p>
        <Link
          href="/"
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--hype-muted)] hover:text-[var(--hype-text)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
        >
          <ArrowLeft size={15} aria-hidden="true" /> Back to home
        </Link>
      </section>
    </main>
  );
}
