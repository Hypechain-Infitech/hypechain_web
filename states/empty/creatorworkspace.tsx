import Link from "next/link";

const emptyCards = [
  {
    title: "No applications yet",
    description: "When you apply, track every decision here.",
    action: "Discover campaigns",
    href: "/creator/discover",
  },
  {
    title: "No HypeTag yet",
    description: "Your first identifier activates after acceptance.",
    action: "How HypeTag works",
    href: "/creator/hypetag",
  },
  {
    title: "No earnings yet",
    description: "Agreed compensation appears after acceptance.",
    action: "Explore campaigns",
    href: "/creator/discover",
  },
];

const secondaryButton =
  "flex min-h-[42px] items-center justify-center rounded-lg border border-[var(--hype-pink)] bg-[var(--hype-surface)] px-5 text-center text-[13px] font-semibold text-white transition-colors hover:bg-[var(--hype-surface2)] hover:text-white";

export default function CreatorWorkspaceEmptyState() {
  return (
    <div className="min-h-screen bg-[var(--hype-bg)] text-[var(--hype-text)] md:flex">
      <div className="min-w-0 flex-1">
        <main className="px-6 pb-8 pt-4 sm:px-9">
          <p className="text-[10px] font-bold text-[var(--hype-pink2)]">OVERVIEW</p>
          <h1 className="mt-3 text-[30px] leading-tight font-semibold tracking-[-0.4px]">
            Your next chapter starts here.
          </h1>
          <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
            Creator workspace · All times in UTC
          </p>

          <section className="mt-6 rounded-xl bg-[var(--hype-soft)] px-6 py-7 sm:px-8">
            <h2 className="text-[24px] leading-tight font-semibold tracking-[-0.3px] sm:text-[28px]">
              Good partnerships start here.
            </h2>
            <p className="mt-4 max-w-[700px] text-[14px] leading-5 text-[var(--hype-muted)]">
              Discover campaigns that fit your audience. Apply with a thoughtful
              pitch. Make your first collaboration a great one.
            </p>
            <div className="mt-6 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/creator/discover"
                className="flex min-h-[42px] items-center justify-center rounded-lg bg-[var(--hype-pink)] px-8 text-center text-[13px] font-semibold text-white transition-opacity hover:opacity-90 sm:w-[286px]"
              >
                Explore eligible campaigns
              </Link>
              <Link
                href="/creator/profile"
                className={`${secondaryButton} sm:w-[258px]`}
              >
                Complete your profile
              </Link>
            </div>
            <p className="mt-7 text-[12px] leading-5 text-[var(--hype-muted)]">
              No collaborations yet. Your workspace activates when you accept an
              offer.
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





