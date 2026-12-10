import Image from "next/image";
import Link from "next/link";

const stats = [
  "All accounts",
  "Verified accounts",
  "New this month",
  "Suspended",
];

export default function AdminUsersEmptyPage() {
  return (
    <main className="mx-auto min-h-[calc(100dvh-72px)] w-full max-w-[1500px] px-4 py-4 text-[var(--hype-text)] sm:px-6 md:px-8">
      <header>
        <p className="mb-3 text-xs font-bold uppercase text-[var(--hype-pink2)]">
          Admin workspace / 02
        </p>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Users
        </h1>
        <p className="mt-3 text-sm text-[var(--hype-muted)]">
          Manage creators, brands and administrator access across Hypechain.
        </p>
      </header>
      <section
        aria-label="Account summary"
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
      </section>
      <section
        aria-labelledby="empty-users-title"
        className="mt-6 flex flex-col gap-6 overflow-hidden rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 sm:p-8 lg:min-h-[280px] lg:flex-row lg:items-center lg:justify-between"
      >
        <div className="max-w-xl">
          <span className="inline-flex rounded-full bg-[var(--hype-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--hype-pink2)]">
            Account management
          </span>
          <h2
            id="empty-users-title"
            className="mt-5 text-xl font-semibold tracking-tight sm:text-2xl"
          >
            No user accounts to show yet.
          </h2>
          <p className="mt-3 text-sm leading-6 text-[var(--hype-muted)]">
            Creator, brand, and administrator accounts will appear here when
            they become available.
          </p>
          <Link
            href="/admin"
            className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[var(--hype-pink)] px-5 text-sm font-semibold text-white hover:opacity-90 sm:w-auto"
          >
            Back to overview
          </Link>
        </div>
        <Image
          src="/shop/admin-users-illustration.png"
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
