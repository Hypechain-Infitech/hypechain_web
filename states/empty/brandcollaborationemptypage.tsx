import Image from "next/image";
import Link from "next/link";

export default function BrandCollaborationEmptyPage() {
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
            Brand workspace · All times in UTC
          </p>
        </header>
        <section
          aria-labelledby="empty-collaborations-title"
          className="mt-8 overflow-hidden rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)]"
        >
          <div className="flex flex-col gap-6 p-6 sm:p-8 lg:min-h-[280px] lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0 max-w-xl">
              <span className="inline-flex rounded-full bg-[var(--hype-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--hype-pink2)]">
                Your collaborations
              </span>
              <h2
                id="empty-collaborations-title"
                className="mt-5 text-xl font-semibold tracking-tight sm:text-2xl"
              >
                Great partnerships start here.
              </h2>
              <p className="mt-3 text-sm leading-6 text-[var(--hype-muted)]">
                You don’t have any collaborations yet. Once a creator accepts an
                offer, you can follow your work together here.
              </p>
              <div className="mt-6 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
                <Link
                  href="/brand/creators"
                  className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--hype-pink)] px-5 text-sm font-semibold text-white hover:opacity-90"
                >
                  Discover creators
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
              src="/shop/brand-collaboration-illustration.png"
              alt=""
              width={320}
              height={213}
              sizes="(max-width: 1023px) 240px, 288px"
              className="mx-auto h-auto w-full max-w-60 object-contain lg:mx-0 lg:w-72 lg:max-w-[40%] lg:shrink-0"
            />
          </div>
          <div className="grid gap-4 border-t border-[var(--hype-line)] bg-[var(--hype-surface2)] p-5 text-sm text-[var(--hype-muted)] sm:grid-cols-2 sm:px-8">
            <p>
              <span className="font-semibold text-[var(--hype-text)]">
                Track progress
              </span>
              <br />
              Follow deliverables and approvals in one place.
            </p>
            <p>
              <span className="font-semibold text-[var(--hype-text)]">
                Work together
              </span>
              <br />
              Keep up with each creator’s campaign work.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
