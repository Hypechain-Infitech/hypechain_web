import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function CreatorInvitationEmptyPage() {
  return (
    <main className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 py-7 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header>
          <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
            Invitations
          </p>
          <h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-tight">
            A little more exclusive.
          </h1>
          <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
            Creator workspace · All times in UTC
          </p>
        </header>

        <section
          aria-labelledby="empty-invitations-title"
          className="mt-8 grid overflow-hidden rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] md:grid-cols-[minmax(0,1fr)_280px]"
        >
          <div className="flex flex-col items-start justify-center p-6 sm:p-9">
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--hype-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--hype-pink2)]">
              Your invitation inbox
            </span>
            <h2
              id="empty-invitations-title"
              className="mt-5 text-2xl font-semibold tracking-tight"
            >
              The right invitation could be next.
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-6 text-[var(--hype-muted)]">
              You don’t have any invitations yet. When a brand invites you to a
              private campaign, you’ll find the details here.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/creator/profile"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[var(--hype-pink)] px-5 text-sm font-semibold text-white hover:opacity-90"
              >
                View your profile <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                href="/creator/discover"
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[var(--hype-line)] px-5 text-sm font-semibold hover:border-[var(--hype-pink)]"
              >
                Discover campaigns
              </Link>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="hidden min-h-[240px] items-center justify-center bg-[var(--hype-soft)] md:flex"
          >
            <Image
              src="/shop/invitation-illustration.png"
              alt=""
              width={260}
              height={164}
              className="h-auto w-full max-w-[240px] object-contain"
            />
          </div>
        </section>
      </div>
    </main>
  );
}
