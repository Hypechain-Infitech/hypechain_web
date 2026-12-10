import Image from "next/image";
import Link from "next/link";

const stats = [
  "Admin actions today",
  "Sensitive actions",
  "Failed access attempts",
];

export default function AdminAuditEmptyPage() {
  return (
    <main className="mx-auto min-h-[calc(100dvh-72px)] w-full max-w-[1500px] px-4 py-6 text-[var(--hype-text)] sm:px-6 md:px-8">
      <header>
        <p className="mb-3 text-xs font-bold uppercase text-[var(--hype-pink2)]">
          Admin workspace / 09
        </p>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Audit log
        </h1>
        <p className="mt-3 text-sm text-[var(--hype-muted)]">
          A traceable record of administrative changes and sensitive actions.
        </p>
      </header>
      <section
        aria-label="Audit summary"
        className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 md:gap-6"
      >
        {stats.map((label) => (
          <article
            key={label}
            className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5"
          >
            <h2 className="text-sm text-[var(--hype-muted)]">{label}</h2>
            <p className="mt-2 text-3xl font-semibold">0</p>
          </article>
        ))}
        <article className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5">
          <h2 className="text-sm text-[var(--hype-muted)]">Audit retention</h2>
          <p className="mt-2 text-3xl font-semibold">—</p>
          <p className="mt-2 text-xs text-[var(--hype-muted)]">
            Retention details unavailable
          </p>
        </article>
      </section>
      <section
        aria-labelledby="empty-audit-title"
        className="mt-6 flex flex-col gap-6 overflow-hidden rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 sm:p-8 lg:min-h-[280px] lg:flex-row lg:items-center lg:justify-between"
      >
        <div className="max-w-xl">
          <span className="inline-flex rounded-full bg-[var(--hype-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--hype-pink2)]">
            Audit history
          </span>
          <h2
            id="empty-audit-title"
            className="mt-5 text-xl font-semibold tracking-tight sm:text-2xl"
          >
            No audit events to show yet.
          </h2>
          <p className="mt-3 text-sm leading-6 text-[var(--hype-muted)]">
            Administrative changes and sensitive actions will appear here when
            events are recorded.
          </p>
          <Link
            href="/admin"
            className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[var(--hype-pink)] px-5 text-sm font-semibold text-white hover:opacity-90 sm:w-auto"
          >
            Back to overview
          </Link>
        </div>
        <Image
          src="/shop/admin-audit-illustration.png"
          alt=""
          width={320}
          height={213}
          sizes="(max-width: 1023px) 240px, 288px"
          className="mx-auto h-auto w-full max-w-60 object-contain lg:mx-0 lg:w-72 lg:max-w-[40%] lg:shrink-0"
        />
      </section>
    </main>
  );
}
