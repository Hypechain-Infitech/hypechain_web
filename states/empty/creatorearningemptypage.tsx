import Link from "next/link";
import { ArrowRight, Wallet } from "lucide-react";
import Image from "next/image";

const balances = [
  "Lifetime paid",
  "Available balance",
  "Pending (escrow)",
  "On hold",
];

export default function CreatorEarningEmptyPage() {
  return (
    <main className="min-h-[calc(100dvh-72px)] bg-[var(--hype-bg)] px-4 py-6 text-[var(--hype-text)] sm:px-6 md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
              Earnings
            </p>
            <h1 className="mt-3 text-2xl font-semibold leading-tight tracking-tight sm:text-[30px]">
              Your work has value.
            </h1>
            <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
              Creator workspace · All times in UTC
            </p>
          </div>
          <Link
            href="/creator/earnings/setup"
            className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-[var(--hype-pink)] bg-[var(--hype-surface)] px-6 text-[13px] font-semibold text-[var(--hype-pink2)] hover:bg-[var(--hype-soft)] sm:w-auto"
          >
            Manage payment
          </Link>
        </header>

        <section
          aria-label="Earnings balances"
          className="mt-8 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 xl:grid-cols-4"
        >
          {balances.map((label) => (
            <article
              key={label}
              className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5"
            >
              <h2 className="text-xs font-medium text-[var(--hype-muted)]">
                {label}
              </h2>
              <p className="mt-3 text-2xl font-semibold">0.000 ETH</p>
            </article>
          ))}
        </section>

        <section
          aria-labelledby="empty-earnings-title"
          className="mt-6 flex min-h-[260px] flex-col gap-6 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 sm:p-9 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="min-w-0 max-w-xl">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--hype-soft)] text-[var(--hype-pink2)]">
            <Wallet size={22} aria-hidden="true" />
          </span>
          <h2
            id="empty-earnings-title"
            className="mt-5 text-xl font-semibold sm:text-2xl"
          >
            Your earnings story starts here.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--hype-muted)]">
            You have no earnings activity yet. As payments are recorded, you’ll
            be able to follow them here.
          </p>
          <Link
            href="/creator/collaborations"
            className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[var(--hype-pink)] px-5 text-sm font-semibold text-white hover:opacity-90 sm:w-auto"
          >
            View collaborations <ArrowRight size={16} aria-hidden="true" />
          </Link>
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
