import Link from "next/link";

const stats = [
  "Gross transaction volume",
  "Platform revenue",
  "Available for payout",
  "Held payouts",
];

export default function AdminFinancesEmptyPage() {
  return (
    <main className="mx-auto min-h-[calc(100dvh-72px)] w-full max-w-[1500px] px-4 py-6 text-[var(--hype-text)] sm:px-6 md:px-8">
      <header>
        <p className="mb-3 text-xs font-bold uppercase text-[var(--hype-pink2)]">Admin workspace / 06</p>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Finances</h1>
        <p className="mt-3 text-sm text-[var(--hype-muted)]">Supervise payments, held funds, payouts and platform revenue.</p>
      </header>
      <section aria-label="Finance summary" className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 md:gap-6">
        {stats.map((label) => <article key={label} className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5"><h2 className="text-sm text-[var(--hype-muted)]">{label}</h2><p className="mt-2 text-3xl font-semibold">$0</p><p className="mt-2 text-xs text-[var(--hype-muted)]">No activity yet</p></article>)}
      </section>
      <section aria-labelledby="empty-finances-title" className="mt-6 flex min-h-[260px] flex-col items-start justify-center rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 sm:p-8">
        <span className="inline-flex rounded-full bg-[var(--hype-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--hype-pink2)]">Transaction oversight</span>
        <h2 id="empty-finances-title" className="mt-5 text-xl font-semibold tracking-tight sm:text-2xl">No financial activity to review yet.</h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--hype-muted)]">Payments, payouts, funding and refunds will appear here as transactions are recorded.</p>
        <Link href="/admin" className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[var(--hype-pink)] px-5 text-sm font-semibold text-white hover:opacity-90 sm:w-auto">Back to overview</Link>
      </section>
    </main>
  );
}
