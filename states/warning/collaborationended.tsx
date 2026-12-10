import Link from "next/link";

export default function CollaborationEndedWarningPage({
  collaborationSlug,
}: {
  collaborationSlug?: string;
}) {
  return (
    <main className="mx-auto min-h-screen w-full max-w-[1500px] p-5 text-[var(--hype-text)] md:p-8">
      <header className="mb-8">
        <p className="mb-3 text-xs font-bold uppercase tracking-wide text-[var(--hype-pink2)]">
          Collaboration
        </p>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Collaboration workspace
        </h1>
        <p className="mt-2 text-sm text-[var(--hype-muted)]">
          Creator workspace
        </p>
      </header>
      <section
        aria-labelledby="collaboration-ended-title"
        className="rounded-xl bg-[#8b5cf6]/10 p-6 sm:p-8"
      >
        <p className="text-xs font-semibold text-[var(--hype-muted)]">
          Archived · Collaboration ended
        </p>
        <h2
          id="collaboration-ended-title"
          className="mt-6 text-xl font-bold leading-snug tracking-tight"
        >
          This workspace is read-only.
        </h2>
        <p className="mt-10 max-w-xl text-sm leading-5 text-[var(--hype-muted)]">
          Historical submissions, approvals, financial records, and performance
          remain available to you.
        </p>
        <div className="mt-14 flex flex-col gap-3 sm:flex-row">
          <Link
            href={
              collaborationSlug
                ? `/creator/collaborations/${encodeURIComponent(collaborationSlug)}`
                : "/creator/collaborations"
            }
            className="flex min-h-10 w-full items-center justify-center rounded-md bg-[var(--hype-pink)] px-5 text-xs font-semibold text-white hover:opacity-90 sm:w-60"
          >
            View collaboration details
          </Link>
          <Link
            href="/creator/earnings"
            className="flex min-h-10 w-full items-center justify-center rounded-md border border-[var(--hype-pink)] bg-[var(--hype-surface)] px-5 text-xs font-semibold text-[var(--hype-text)] hover:bg-[var(--hype-surface2)] sm:w-60"
          >
            View earnings
          </Link>
        </div>
      </section>
    </main>
  );
}
