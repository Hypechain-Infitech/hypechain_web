import Image from "next/image";
import Link from "next/link";

const metrics = [
  "Available balance",
  "Committed to campaigns",
  "Creator spend",
];

export default function BrandFinanceEmptyPage() {
  return (
    <main className="min-h-[calc(100dvh-72px)] bg-[var(--hype-bg)] px-4 py-6 text-[var(--hype-text)] sm:px-6 md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
              Every transaction, accounted for
            </p>
            <h1 className="mt-3 text-2xl font-semibold leading-tight tracking-tight sm:text-[30px]">
              Finances
            </h1>
            <p className="mt-3 text-sm text-[var(--hype-muted)]">
              Stay on top of budgets, creator payments and transactions.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/brand/finances/setup"
              className="rounded-lg border border-[var(--hype-pink)] bg-[var(--hype-surface)] px-6 py-3 text-center text-[13px] font-semibold text-[var(--hype-pink2)] hover:bg-[var(--hype-soft)]"
            >
              Manage finance
            </Link>
            <Link
              href="/brand/finances/add-funds"
              className="rounded-lg bg-[var(--hype-pink)] px-6 py-3 text-center text-[13px] font-semibold text-white hover:opacity-90"
            >
              Deposit/Withdraw funds
            </Link>
          </div>
        </header>

        <section
          aria-label="Finance summary"
          className="mt-8 grid gap-4 sm:grid-cols-3"
        >
          {metrics.map((label) => (
            <article
              key={label}
              className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5"
            >
              <h2 className="text-[13px] text-[var(--hype-muted)]">{label}</h2>
              <p className="mt-3 text-3xl font-semibold">0.00 ETH</p>
            </article>
          ))}
        </section>

        <section
          aria-labelledby="empty-finances-title"
          className="mt-6 flex flex-col gap-6 overflow-hidden rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 sm:p-8 lg:min-h-[280px] lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="max-w-xl">
            <span className="inline-flex rounded-full bg-[var(--hype-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--hype-pink2)]">
              Finance overview
            </span>
            <h2
              id="empty-finances-title"
              className="mt-5 text-xl font-semibold tracking-tight sm:text-2xl"
            >
              Your finances, all in one place.
            </h2>
            <p className="mt-3 text-sm leading-6 text-[var(--hype-muted)]">
              There’s no finance activity yet. Campaign budgets, creator
              payments, and transactions will appear here when they’re recorded.
            </p>
            <div className="mt-6 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
              <Link
                href="/brand/finances/setup"
                className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--hype-pink)] px-5 text-sm font-semibold text-white hover:opacity-90"
              >
                Manage finance
              </Link>
              <Link
                href="/brand/campaigns"
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[var(--hype-line)] px-5 text-sm font-semibold hover:border-[var(--hype-pink)]"
              >
                View campaigns
              </Link>
            </div>
          </div>
          <Image
            src="/shop/brand-finance-illustration.png"
            alt=""
            width={320}
            height={213}
            sizes="(max-width: 1023px) 240px, 288px"
            className="mx-auto h-auto w-full max-w-60 object-contain lg:mx-0 lg:w-72 lg:max-w-[40%] lg:shrink-0"
          />
        </section>
      </div>
    </main>
  );
}
