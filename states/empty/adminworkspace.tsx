import Link from "next/link";

const emptyCards = [
  {
    title: "No verifications pending",
    description: "Verification requests will appear here when submitted.",
    action: "View verifications",
    href: "/admin/verfications",
  },
  {
    title: "No disputes yet",
    description: "Disputes that need review will appear here.",
    action: "View disputes",
    href: "/admin/disputes",
  },
  {
    title: "No platform activity yet",
    description: "Platform events will appear in the audit log.",
    action: "View audit log",
    href: "/admin/audit",
  },
];

const secondaryButton =
  "flex min-h-[42px] items-center justify-center rounded-lg border border-[var(--hype-pink)] bg-[var(--hype-surface)] px-5 text-center text-[13px] font-semibold text-[var(--hype-text)] transition-colors hover:bg-[var(--hype-surface2)]";

export default function AdminWorkspaceEmptyState() {
  return (
    <div className="min-h-screen bg-[var(--hype-bg)] text-[var(--hype-text)] md:flex">
      <div className="min-w-0 flex-1">
        <main className="px-6 pb-8 pt-4 sm:px-9">
          <p className="text-[10px] font-bold text-[var(--hype-pink2)]">
            OVERVIEW
          </p>
          <h1 className="mt-3 text-[30px] leading-tight font-semibold tracking-[-0.4px]">
            Your admin workspace is ready.
          </h1>
          <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
            Admin workspace · All times in UTC
          </p>

          <section className="mt-6 rounded-xl bg-[var(--hype-soft)] px-6 py-7 sm:px-8">
            <h2 className="text-[24px] leading-tight font-semibold tracking-[-0.3px] sm:text-[28px]">
              Manage your platform in one place.
            </h2>
            <p className="mt-4 max-w-[700px] text-[14px] leading-5 text-[var(--hype-muted)]">
              Monitor platform activity, review operational priorities, and keep
              track of accounts as your marketplace grows.
            </p>
            <div className="mt-6 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/admin/users"
                className="flex min-h-[42px] items-center justify-center rounded-lg bg-[var(--hype-pink)] px-8 text-center text-[13px] font-semibold text-white transition-opacity hover:opacity-90 sm:w-[286px]"
              >
                View users
              </Link>
              <Link
                href="/admin/analytics"
                className={`${secondaryButton} sm:w-[258px]`}
              >
                View analytics
              </Link>
            </div>
            <p className="mt-7 text-[12px] leading-5 text-[var(--hype-muted)]">
              No platform activity yet. Your workspace will update as accounts
              and marketplace activity grow.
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
