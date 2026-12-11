import Image from "next/image";
import Link from "next/link";

export default function UnauthorizedActionPage() {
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
        aria-labelledby="unauthorized-title"
        className="relative w-full max-w-xl text-center"
      >
        <Image
          src="/states/unauthorized-action-transparent.png"
          alt=""
          width={1672}
          height={941}
          priority
          className="mx-auto mb-7 w-full max-w-[340px] rounded-2xl"
        />
        <p className="text-[10px] font-extrabold tracking-[0.17em] text-[var(--hype-pink2)]">
          403 · ACCESS DENIED
        </p>
        <h1
          id="unauthorized-title"
          className="mt-4 text-4xl font-bold tracking-[-0.05em] sm:text-5xl"
        >
          Unauthorized action.
        </h1>
        <p className="mx-auto mt-4 max-w-md leading-relaxed text-[var(--hype-muted)]">
          Your account doesn’t have permission to perform this action. If you
          think this is a mistake, contact support or sign in with a different
          account.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center rounded-[9px] bg-[var(--hype-pink)] px-6 font-bold text-white transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
          >
            Return Home
          </Link>
          <Link
            href="/signin"
            className="inline-flex min-h-12 items-center justify-center rounded-[9px] border border-[var(--hype-line)] bg-[var(--hype-surface)] px-6 font-bold transition hover:bg-[var(--hype-surface2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
          >
            Sign In
          </Link>
        </div>
        <a
          href="mailto:support@hypechain.com"
          className="mt-8 inline-flex text-sm font-semibold text-[var(--hype-pink2)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
        >
          Contact Support
        </a>
      </section>
    </main>
  );
}
