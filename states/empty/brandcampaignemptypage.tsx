import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Megaphone, UsersRound } from "lucide-react";

export default function BrandCampaignEmptyPage() {
  return (
    <main className="min-h-[calc(100dvh-72px)] bg-[var(--hype-bg)] px-4 py-7 text-[var(--hype-text)] sm:px-6 md:px-8">
      <div className="mx-auto max-w-[1500px]">
        <header className="flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="mb-3 text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
              Campaign management
            </p>
            <h1 className="text-3xl font-semibold tracking-tight">Campaigns</h1>
            <p className="mt-2 text-sm text-[var(--hype-muted)]">
              Turn your next big idea into a creator-led story.
            </p>
          </div>
          <Link
            href="/brand/campaigns/create"
            className="w-full rounded-lg bg-[var(--hype-pink)] px-8 py-3 text-center text-sm font-semibold text-white hover:opacity-90 sm:w-auto"
          >
            + Create campaign
          </Link>
        </header>

        <section
          aria-labelledby="empty-campaigns-title"
          className="mt-8 overflow-hidden rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)]"
        >
          <div className="flex min-h-[290px] flex-col justify-center gap-6 p-6 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-[var(--hype-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--hype-pink2)]">
                <Megaphone size={15} aria-hidden="true" /> Your campaigns
              </span>
              <h2
                id="empty-campaigns-title"
                className="mt-5 text-xl font-semibold tracking-tight sm:text-2xl"
              >
                Your first campaign starts with an idea.
              </h2>
              <p className="mt-3 text-sm leading-6 text-[var(--hype-muted)]">
                You haven’t created any campaigns yet. Share your brief, connect
                with creators, and follow your campaign’s progress here.
              </p>
              <div className="mt-6 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
                <Link
                  href="/brand/campaigns/create"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[var(--hype-pink)] px-5 text-sm font-semibold text-white hover:opacity-90"
                >
                  Create campaign <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  href="/brand/creators"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[var(--hype-line)] px-5 text-sm font-semibold hover:border-[var(--hype-pink)]"
                >
                  <UsersRound size={16} aria-hidden="true" /> Explore creators
                </Link>
              </div>
            </div>
            <Image src="/shop/brand-campaign-team.png" alt="" width={320} height={213} sizes="(max-width: 1023px) 240px, 288px" className="mx-auto h-auto w-full max-w-60 object-contain lg:mx-0 lg:w-72 lg:max-w-[40%] lg:shrink-0" />
          </div>
        </section>
      </div>
    </main>
  );
}
