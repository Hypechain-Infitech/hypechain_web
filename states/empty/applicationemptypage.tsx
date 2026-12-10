import Link from "next/link";
import { ArrowRight, ClipboardList, Search, Send } from "lucide-react";

export default function ApplicationEmptyPage() {
  return (
    <main className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 py-5 text-[var(--hype-text)] md:px-9 md:py-6">
      <div className="mx-auto max-w-[1400px]">
        <header>
          <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
            Applications
          </p>
          <h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-tight">
            Your opportunities, in motion.
          </h1>
          <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
            Creator workspace · All times in UTC
          </p>
        </header>

        <section
          aria-labelledby="empty-applications-title"
          className="mt-6 overflow-hidden rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)]"
        >
          <div className="grid items-center gap-6 p-5 sm:p-7 lg:grid-cols-[1fr_auto]">
            <div className="max-w-xl">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--hype-soft)] text-[var(--hype-pink2)]">
                <ClipboardList size={22} aria-hidden="true" />
              </span>
              <h2
                id="empty-applications-title"
                className="mt-4 text-2xl font-semibold tracking-tight"
              >
                Your next opportunity starts with an application.
              </h2>
              <p className="mt-3 text-sm leading-6 text-[var(--hype-muted)]">
                You haven’t applied to any campaigns yet. Find a brand that fits
                your content and send your first application. You can follow its
                progress here.
              </p>
              <Link
                href="/creator/discover"
                className="mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[var(--hype-pink)] px-6 text-sm font-semibold text-white hover:opacity-90"
              >
                Discover campaigns <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div
              aria-hidden="true"
              className="hidden h-40 w-40 items-center justify-center rounded-full bg-[var(--hype-soft)] text-[var(--hype-pink2)] lg:flex"
            >
              <ClipboardList size={64} strokeWidth={1.25} />
            </div>
          </div>
          <div className="grid gap-4 border-t border-[var(--hype-line)] bg-[var(--hype-surface2)] p-5 sm:grid-cols-2 sm:px-7">
            <div className="flex gap-3">
              <Search
                size={18}
                className="mt-0.5 shrink-0 text-[var(--hype-pink2)]"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-sm font-semibold">Find your fit</h3>
                <p className="mt-1 text-xs leading-5 text-[var(--hype-muted)]">
                  Explore campaigns that suit your content and audience.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Send
                size={18}
                className="mt-0.5 shrink-0 text-[var(--hype-pink2)]"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-sm font-semibold">Apply and track</h3>
                <p className="mt-1 text-xs leading-5 text-[var(--hype-muted)]">
                  Send an application and check its status here.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
