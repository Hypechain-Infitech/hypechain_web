import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function BrandCreatorEmptyPage() {
  return (
    <main className="mx-auto min-h-[calc(100dvh-72px)] w-full max-w-[1500px] px-4 py-6 text-[var(--hype-text)] sm:px-6 md:px-8">
      <header>
        <p className="mb-3 text-xs font-bold uppercase text-[var(--hype-pink2)]">
          Find your people
        </p>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Discover creators
        </h1>
        <p className="mt-2 text-sm text-[var(--hype-muted)]">
          The right voices. The right audience. Real brand affinity.
        </p>
      </header>

      <section
        aria-labelledby="empty-creators-title"
        className="mt-8 flex flex-col gap-6 overflow-hidden rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 sm:p-8 lg:min-h-[320px] lg:flex-row lg:items-center lg:justify-between"
      >
        <div className="max-w-xl">
          <p className="inline-flex rounded-full bg-[var(--hype-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--hype-pink2)]">
            Creator discovery
          </p>
          <h2
            id="empty-creators-title"
            className="mt-5 text-xl font-semibold tracking-tight sm:text-2xl"
          >
            Your next great partnership is waiting.
          </h2>
          <p className="mt-3 text-sm leading-6 text-[var(--hype-muted)]">
            There are no creators to show right now. Check back later to
            discover voices that could be a fit for your brand.
          </p>
          <Link
            href="/brand/campaigns/create"
            className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[var(--hype-pink)] px-5 text-sm font-semibold text-white hover:opacity-90 sm:w-auto"
          >
            Create a campaign <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <Image
          src="/shop/creators-group-illustration.png"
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
