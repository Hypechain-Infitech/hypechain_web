import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Handshake, ListChecks, MessageCircle } from "lucide-react";

export default function CreatorCollaborationEmptyPage() {
  return (
    <main className="min-h-[calc(100dvh-72px)] bg-[var(--hype-bg)] px-4 py-6 text-[var(--hype-text)] sm:px-6 md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header>
          <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
            Collaborations
          </p>
          <h1 className="mt-3 text-2xl font-semibold leading-tight tracking-tight sm:text-[30px]">
            Your work, moving forward.
          </h1>
          <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
            Creator workspace · All times in UTC
          </p>
        </header>

        <section
          aria-labelledby="empty-collaborations-title"
          className="mt-6 overflow-hidden rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] sm:mt-8"
        >
          <div className="flex flex-col gap-6 p-5 sm:p-8 lg:min-h-[265px] lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0 max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-[var(--hype-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--hype-pink2)]">
                <Handshake size={15} aria-hidden="true" /> Your workspace
              </span>
              <h2
                id="empty-collaborations-title"
                className="mt-5 text-xl font-semibold tracking-tight sm:text-2xl"
              >
                Your next collaboration starts here.
              </h2>
              <p className="mt-3 text-sm leading-6 text-[var(--hype-muted)]">
                You don’t have any collaborations yet. Once you accept an offer,
                you can follow the work and connect with your campaign team
                here.
              </p>
              <div className="mt-6 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
                <Link
                  href="/creator/offers"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[var(--hype-pink)] px-5 text-sm font-semibold text-white hover:opacity-90"
                >
                  View offers <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  href="/creator/discover"
                  className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[var(--hype-line)] px-5 text-sm font-semibold hover:border-[var(--hype-pink)]"
                >
                  Discover campaigns
                </Link>
              </div>
            </div>
            <Image
              src="/shop/brand-collaboration-illustration.png"
              alt=""
              width={320}
              height={213}
              sizes="(max-width: 1023px) 240px, 288px"
              className="mx-auto h-auto w-full max-w-60 object-contain lg:mx-0 lg:w-72 lg:max-w-[40%] lg:shrink-0"
            />
          </div>
          <div className="grid gap-4 border-t border-[var(--hype-line)] bg-[var(--hype-surface2)] p-5 sm:grid-cols-2 sm:px-8">
            <div className="flex gap-3">
              <ListChecks
                size={19}
                className="shrink-0 text-[var(--hype-pink2)]"
                aria-hidden="true"
              />
              <p className="text-sm text-[var(--hype-muted)]">
                Track your deliverables and progress.
              </p>
            </div>
            <div className="flex gap-3">
              <MessageCircle
                size={19}
                className="shrink-0 text-[var(--hype-pink2)]"
                aria-hidden="true"
              />
              <p className="text-sm text-[var(--hype-muted)]">
                Keep in touch with your campaign team.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
