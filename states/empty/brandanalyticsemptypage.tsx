import Image from "next/image";
import Link from "next/link";

const metrics = [
  { label: "Attributed revenue", value: "$0" },
  { label: "Impressions", value: "0" },
  { label: "Conversions", value: "0" },
  { label: "Return on ad spend", value: "0.0x" },
];

export default function BrandAnalyticsEmptyPage() {
  return (
    <main className="min-h-[calc(100dvh-72px)] bg-[var(--hype-bg)] px-4 py-6 text-[var(--hype-text)] sm:px-6 md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header>
          <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
            Know your impact
          </p>
          <h1 className="mt-3 text-2xl font-semibold leading-tight tracking-tight sm:text-[30px]">
            Analytics
          </h1>
          <p className="mt-3 text-sm text-[var(--hype-muted)]">
            Creator stories. Measurable results.
          </p>
        </header>

        <section
          aria-label="Analytics summary"
          className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {metrics.map((metric) => (
            <article
              key={metric.label}
              className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5"
            >
              <h2 className="text-[13px] text-[var(--hype-muted)]">
                {metric.label}
              </h2>
              <p className="mt-3 text-3xl font-semibold">{metric.value}</p>
              <p className="mt-3 text-xs text-[var(--hype-muted)]">
                {metric.value === "—"
                  ? "Available when spend is recorded"
                  : "No activity yet"}
              </p>
            </article>
          ))}
        </section>

        <section
          aria-labelledby="empty-analytics-title"
          className="mt-6 flex flex-col gap-6 overflow-hidden rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 sm:p-8 lg:min-h-[280px] lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="max-w-xl">
            <p className="inline-flex rounded-full bg-[var(--hype-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--hype-pink2)]">
              Campaign analytics
            </p>
            <h2
              id="empty-analytics-title"
              className="mt-5 text-xl font-semibold tracking-tight sm:text-2xl"
            >
              Your results will take shape here.
            </h2>
            <p className="mt-3 text-sm leading-6 text-[var(--hype-muted)]">
              There’s no campaign activity to report yet. As your campaigns
              generate results, you’ll be able to follow their performance here.
            </p>
            <div className="mt-6 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
              <Link
                href="/brand/campaigns/create"
                className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--hype-pink)] px-5 text-sm font-semibold text-white hover:opacity-90"
              >
                Create campaign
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
            src="/shop/hypetag-creator-illustration.png"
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
