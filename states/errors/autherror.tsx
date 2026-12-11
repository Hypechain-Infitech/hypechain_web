"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";
import { useAuthStore } from "@/services/store/auth.store";

export default function AuthErrorPage() {
  const role = useAuthStore((state) => state.user?.role);
  const dashboard =
    role === "brand" || role === "creator" || role === "admin"
      ? `/${role}`
      : "/signin";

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
        aria-labelledby="auth-error-title"
        className="relative w-full max-w-xl text-center"
      >
        <Image
          src="/states/auth-error-transparent.png"
          alt=""
          width={1536}
          height={1024}
          priority
          className="mx-auto mb-7 w-full max-w-[340px] rounded-2xl"
        />
        <p className="text-[10px] font-extrabold tracking-[0.17em] text-[var(--hype-pink2)]">
          ACCESS DENIED
        </p>
        <h1
          id="auth-error-title"
          className="mt-4 text-4xl font-bold tracking-[-0.05em] sm:text-5xl"
        >
          You can’t access this page.
        </h1>
        <p className="mx-auto mt-4 max-w-md leading-relaxed text-[var(--hype-muted)]">
          Your session may have expired, or your account may not have permission
          to view this page. Sign in again or return to your dashboard.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/signin"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[9px] bg-[var(--hype-pink)] px-6 font-bold text-white transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
          >
            Sign In <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link
            href={dashboard}
            className="inline-flex min-h-12 items-center justify-center rounded-[9px] border border-[var(--hype-line)] bg-[var(--hype-surface)] px-6 font-bold transition hover:bg-[var(--hype-surface2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
          >
            Go to Dashboard
          </Link>
        </div>
        <p className="mt-8 text-sm text-[var(--hype-muted)]">
          Need help with access?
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
