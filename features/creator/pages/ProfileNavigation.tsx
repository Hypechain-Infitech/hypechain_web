import Link from "next/link";

export default function ProfileNavigation({
  current,
}: {
  current: "profile" | "connected" | "payout" | "identity";
}) {
  return (
    <nav
      aria-label="Profile sections"
      className="mb-8 flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium"
    >
      <Link
        href="/creator/profile"
        aria-current={current === "profile" ? "page" : undefined}
        className="text-[var(--hype-pink2)] hover:underline"
      >
        Profile
      </Link>
      <Link
        href="/creator/profile/linked-accounts"
        aria-current={current === "connected" ? "page" : undefined}
        className="text-[var(--hype-pink2)] hover:underline"
      >
        Connected accounts
      </Link>
      <Link
        href="/creator/profile/identity"
        aria-current={current === "identity" ? "page" : undefined}
        className="text-[var(--hype-pink2)] hover:underline"
      >
        Identity verification
      </Link>
      <Link
        href="/creator/profile/payouts"
        aria-current={current === "payout" ? "page" : undefined}
        className="text-[var(--hype-pink2)] hover:underline"
      >
        Payout Preferences
      </Link>
    </nav>
  );
}
