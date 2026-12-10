import Link from "next/link";

const emptyCards = [
  {
    title: "No campaigns yet",
    description: "Create a campaign to start connecting with creators.",
    action: "Create campaign",
    href: "/brand/campaigns/create",
  },
  {
    title: "No collaborations yet",
    description: "Your creator partnerships will appear here.",
    action: "Explore creators",
    href: "/brand/creators",
  },
  {
    title: "No performance data yet",
    description: "Track campaign results as activity grows.",
    action: "View analytics",
    href: "/brand/analytics",
  },
];

const secondaryButton =
  "flex min-h-[42px] items-center justify-center rounded-lg border border-[var(--hype-pink)] bg-[var(--hype-surface)] px-5 text-center text-[13px] font-semibold text-[var(--hype-text)] transition-colors hover:bg-[var(--hype-surface2)]";

export default function BrandWorkspaceEmptyState() {
  return (
    <div className="min-h-screen bg-[var(--hype-bg)] text-[var(--hype-text)] md:flex">
      <div className="min-w-0 flex-1">
        <main className="px-6 pb-8 pt-4 sm:px-9">
          <p className="text-[10px] font-bold text-[var(--hype-pink2)]">
            OVERVIEW
          </p>
          <h1 className="mt-3 text-[30px] leading-tight font-semibold tracking-[-0.4px]">
            Your brand journey starts here.
          </h1>
          <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
            Brand workspace · All times in UTC
          </p>

          <section className="mt-6 rounded-xl bg-[var(--hype-soft)] px-6 py-7 sm:px-8">
            <h2 className="text-[24px] leading-tight font-semibold tracking-[-0.3px] sm:text-[28px]">
              Good partnerships start here.
            </h2>
            <p className="mt-4 max-w-[700px] text-[14px] leading-5 text-[var(--hype-muted)]">
              Create a campaign that fits your goals. Connect with talented
              creators. Make your first collaboration a great one.
            </p>
            <div className="mt-6 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/brand/campaigns/create"
                className="flex min-h-[42px] items-center justify-center rounded-lg bg-[var(--hype-pink)] px-8 text-center text-[13px] font-semibold text-white transition-opacity hover:opacity-90 sm:w-[286px]"
              >
                Create your first campaign
              </Link>
              <Link
                href="/brand/settings"
                className={`${secondaryButton} sm:w-[258px]`}
              >
                Complete Brand Profile
              </Link>
            </div>
            <p className="mt-7 text-[12px] leading-5 text-[var(--hype-muted)]">
              No collaborations yet. Your workspace will show activity as your
              campaigns and partnerships grow.
            </p>
          </section>

          <section
            aria-label="Workspace activity"
            className="mt-6 grid gap-5 lg:grid-cols-3"
          >
            {emptyCards.map((card) => (
              <article
                key={card.title}
                className="flex min-h-[205px] flex-col rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5"
              >
                <h2 className="text-[16px] font-semibold">{card.title}</h2>
                <p className="mt-4 text-[13px] leading-5 text-[var(--hype-muted)]">
                  {card.description}
                </p>
                <Link href={card.href} className={`${secondaryButton} mt-auto`}>
                  {card.action}
                </Link>
              </article>
            ))}
          </section>
        </main>
      </div>
    </div>
  );
}
