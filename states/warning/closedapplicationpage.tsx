import Link from "next/link";

export default function ClosedApplicationWarningPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-[1500px] p-5 text-[var(--hype-text)] md:p-8">
      <header className="mb-8">
        <p className="mb-3 text-xs font-bold uppercase tracking-wide text-[var(--hype-pink2)]">
          Campaign application
        </p>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Campaign application
        </h1>
        <p className="mt-2 text-sm text-[var(--hype-muted)]">
          Creator workspace
        </p>
      </header>
      <section
        aria-labelledby="closed-application-title"
        className="rounded-xl bg-[var(--hype-amber)]/10 p-6 sm:p-8"
      >
        <p className="text-xs font-semibold text-[var(--hype-muted)]">
          Closed · Application deadline passed
        </p>
        <h2
          id="closed-application-title"
          className="mt-6 max-w-xl text-xl font-bold leading-snug tracking-tight"
        >
          This campaign is no longer accepting applications.
        </h2>
        <p className="mt-6 max-w-xl text-sm leading-5 text-[var(--hype-muted)]">
          Existing applicants can still view their own application. New
          submissions are disabled.
        </p>

        <div className="mt-14 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/creator/offers"
            className="flex min-h-10 w-full items-center justify-center rounded-md bg-[var(--hype-pink)] px-5 text-xs font-semibold text-white hover:opacity-90 sm:w-60"
          >
            Back to offers
          </Link>
          <Link
            href="/creator/applications"
            className="flex min-h-10 w-full items-center justify-center rounded-md border border-[var(--hype-pink)] bg-[var(--hype-surface)] px-5 text-xs font-semibold text-[var(--hype-text)] hover:bg-[var(--hype-surface2)] sm:w-60"
          >
            View applications
          </Link>
        </div>
      </section>
    </main>
  );
}
