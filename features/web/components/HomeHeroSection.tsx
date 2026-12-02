import Link from "next/link";
import {
  Activity,
  Check,
  Clapperboard,
  Compass,
  LayoutDashboard,
  UserRound,
  Wallet,
} from "lucide-react";
import { adminOverview } from "@/features/admin/data/overview";
import { overviewData } from "@/features/creator/data/overview";

function DashboardPreview() {
  const creator = overviewData.periods["30d"];
  const navigation = [
    { label: "Overview", icon: LayoutDashboard },
    { label: "Discover", icon: Compass },
    { label: "Performance", icon: Activity },
    { label: "Earnings", icon: Wallet },
  ];

  return (
    <div className="relative mx-auto mt-16 w-full max-w-[970px] pb-8 text-left sm:mt-20 sm:px-[12%] sm:pb-10">
      <div className="flex min-h-[290px] overflow-hidden rounded-lg border border-[var(--hype-line)] bg-[var(--hype-bg)] shadow-[0_24px_80px_rgba(0,0,0,0.4)] sm:min-h-[320px]">
        <div className="hidden w-[155px] shrink-0 border-r border-[var(--hype-line)] bg-[var(--hype-surface)] p-4 sm:block">
          <div className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-[var(--hype-soft)] text-[var(--hype-pink2)]">
            <UserRound size={20} />
          </div>
          <p className="mt-2 text-center text-xs font-semibold text-[var(--hype-text)]">
            Maya Chen
          </p>
          <p className="mt-1 text-center text-[9px] text-[var(--hype-muted)]">
            Creator workspace
          </p>
          <div className="mt-5 space-y-1">
            {navigation.map(({ label, icon: Icon }, index) => (
              <div
                key={label}
                className={`flex items-center gap-2 rounded-md px-2 py-2 text-[10px] ${index === 0 ? "bg-[var(--hype-soft)] text-[var(--hype-pink2)]" : "text-[var(--hype-muted)]"}`}
              >
                <Icon size={13} />
                {label}
              </div>
            ))}
          </div>
        </div>
        <div className="min-w-0 flex-1 p-3 sm:p-4">
          <div className="grid grid-cols-3 gap-2">
            {adminOverview.metrics.slice(0, 3).map((metric) => (
              <div
                key={metric.label}
                className="rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface)] p-2 sm:p-3"
              >
                <p className="truncate text-[9px] text-[var(--hype-muted)]">
                  {metric.label}
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--hype-text)] sm:text-base">
                  {metric.value}
                </p>
                <p className="mt-1 truncate text-[8px] text-[var(--hype-green)]">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:gap-3">
            <div className="min-w-0 rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface)] p-3">
              <p className="text-[10px] font-semibold text-[var(--hype-text)]">
                Marketplace activity
              </p>
              <p className="mt-1 text-[8px] text-[var(--hype-muted)]">
                Completed collaborations
              </p>
              <div className="mt-4 flex h-24 items-end justify-around gap-1 border-b border-[var(--hype-line)]">
                {adminOverview.activity.map((point, index) => (
                  <span
                    key={point.month}
                    className={`w-[11%] rounded-t-sm ${index === adminOverview.activity.length - 1 ? "bg-[var(--hype-pink)]" : "bg-[#55223c]"}`}
                    style={{ height: `${(point.value / 620) * 100}%` }}
                  />
                ))}
              </div>
              <div className="mt-2 flex justify-around text-[8px] text-[var(--hype-muted)]">
                {adminOverview.activity.map((point) => (
                  <span key={point.month}>{point.month}</span>
                ))}
              </div>
            </div>
            <div className="min-w-0 rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface)] p-3">
              <p className="text-[10px] font-semibold text-[var(--hype-text)]">
                Audience sources
              </p>
              <p className="mt-1 text-[8px] text-[var(--hype-muted)]">
                Creator performance - 30d
              </p>
              <div
                className="mx-auto mt-4 grid h-20 w-20 place-items-center rounded-full"
                style={{
                  background:
                    "conic-gradient(#ff69ad 0% 45%, #8b5cf6 45% 75%, #4285f4 75% 90%, #51e08a 90% 100%)",
                }}
              >
                <div className="h-11 w-11 rounded-full bg-[var(--hype-surface)]" />
              </div>
              <div className="mt-3 flex flex-wrap justify-center gap-x-2 gap-y-1">
                {overviewData.sources.slice(0, 2).map((source) => (
                  <span
                    key={source.name}
                    className="flex items-center gap-1 text-[8px] text-[var(--hype-muted)]"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: source.color }}
                    />
                    {source.name} {source.value}%
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative z-10 -mt-2 flex gap-2 sm:static sm:mt-0 sm:block">
        <div className="w-1/2 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-3 shadow-xl sm:absolute sm:left-0 sm:top-12 sm:w-[155px] sm:p-4">
          <Clapperboard size={19} className="text-[var(--hype-pink2)]" />
          <p className="mt-3 text-[10px] font-semibold text-[var(--hype-text)]">
            Operations queue
          </p>
          {adminOverview.queue.slice(0, 2).map((item) => (
            <div key={item.title} className="mt-3">
              <p className="text-[9px] text-[var(--hype-text)]">{item.title}</p>
              <p className="mt-1 text-[8px] text-[var(--hype-muted)]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
        <div className="w-1/2 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-3 shadow-xl sm:absolute sm:right-0 sm:top-[-36px] sm:w-[145px] sm:p-4">
          <div className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-[var(--hype-soft)] text-[var(--hype-pink2)]">
            <UserRound size={19} />
          </div>
          <p className="mt-2 text-center text-[10px] font-semibold text-[var(--hype-text)]">
            Maya Chen
          </p>
          <p className="mt-1 text-center text-[9px] text-[var(--hype-muted)]">
            Creator profile
          </p>
          <div className="mt-3 border-t border-[var(--hype-line)] pt-3 text-center">
            <p className="text-sm font-semibold text-[var(--hype-text)]">
              ${creator.earnings.toLocaleString()}
            </p>
            <p className="mt-1 text-[8px] text-[var(--hype-muted)]">
              Total earnings - 30d
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HomeHeroSection() {
  return (
    <main className="w-full overflow-hidden bg-[radial-gradient(ellipse_at_top,var(--hype-soft)_0%,var(--hype-bg)_55%)] px-[var(--space-lg)] pt-[var(--space-section)] text-center text-[var(--hype-text)]">
      <p className="mb-[var(--space-lg)] text-[length:var(--font-size-label)] font-semibold uppercase tracking-[var(--letter-spacing-label)] text-[var(--hype-pink2)]">
        The creator marketing platform
      </p>
      <h1 className="mx-auto max-w-[760px]">
        Connect your brand
        <br className="hidden sm:block" /> with best{" "}
        <span className="text-[var(--hype-pink2)]">Content creators</span>
      </h1>
      <p className="mx-auto mt-[var(--space-lg)] max-w-[var(--text-width-small)] text-[length:var(--font-size-intro)] text-[var(--hype-muted)]">
        Get consumers talking about your brand and buying your products with
        creator marketing. Let your brand choose best influencers.
      </p>
      <ul className="mt-[var(--space-xl)] flex flex-wrap justify-center gap-x-5 gap-y-2 text-[length:var(--font-size-label)] text-[var(--hype-muted)]">
        {[
          "Quickly launch campaigns",
          "Match with creators",
          "Whitelist creator content",
        ].map((benefit) => (
          <li key={benefit} className="flex items-center gap-1">
            <Check
              aria-hidden="true"
              className="h-3 w-3 shrink-0 text-[var(--hype-pink2)]"
            />
            {benefit}
          </li>
        ))}
      </ul>
      <Link
        href="/signup"
        className="mt-[var(--space-xl)] inline-block rounded-lg bg-[var(--hype-pink)] px-7 py-3.5 text-[length:var(--font-size-label)] font-semibold text-white transition-colors hover:bg-[var(--hype-pink2)]"
      >
        Join Now
      </Link>
      
      <DashboardPreview />
    </main>
  );
}
