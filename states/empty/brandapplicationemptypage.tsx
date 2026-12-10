import Image from "next/image";
import Link from "next/link";

export default function BrandApplicationEmptyPage() {
  return (
    <main className="min-h-[calc(100dvh-72px)] bg-[var(--hype-bg)] px-4 py-6 text-[var(--hype-text)] sm:px-6 md:px-8">
      <div className="mx-auto max-w-[1500px]">
        <header>
          <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
            Your next brand advocates
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">
            Applications
          </h1>
          <p className="mt-2 text-sm text-[var(--hype-muted)]">
            Find the creators who see your vision.
          </p>
        </header>

        <section
          aria-labelledby="empty-applications-title"
          className="mt-8 overflow-hidden rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)]"
        >
          <div className="flex flex-col gap-6 p-6 sm:p-8 lg:min-h-[280px] lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0 max-w-xl">
              <span className="inline-flex rounded-full bg-[var(--hype-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--hype-pink2)]">
                Creator applications
              </span>
              <h2
                id="empty-applications-title"
                className="mt-5 text-xl font-semibold tracking-tight sm:text-2xl"
              >
                Your next brand advocate could be just around the corner.
              </h2>
              <p className="mt-3 text-sm leading-6 text-[var(--hype-muted)]">
                No applications yet. When creators apply to your campaigns, you
                can review their profiles and manage their applications here.
              </p>
              <div className="mt-6 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
                <Link
                  href="/brand/campaigns/create"
                  className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--hype-pink)] px-5 text-sm font-semibold text-white hover:opacity-90"
                >
                  Create a campaign
                </Link>
                <Link
                  href="/brand/creators"
                  className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[var(--hype-line)] px-5 text-sm font-semibold hover:border-[var(--hype-pink)]"
                >
                  Discover creators
                </Link>
              </div>
            </div>
            <Image
              src="/shop/creators-group-illustration.png"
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
                Review profiles
              </span>
              <br />
              Get to know the creators interested in your campaigns.
            </p>
            <p>
              <span className="font-semibold text-[var(--hype-text)]">
                Manage applications
              </span>
              <br />
              Keep track of your decisions in one place.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
