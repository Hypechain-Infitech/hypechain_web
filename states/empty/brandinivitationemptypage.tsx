import Image from "next/image";
import Link from "next/link";

const summary = [
  { label: "Pending invitations", value: "0" },
  { label: "Accepted invitations", value: "0" },
  { label: "Acceptance rate", value: "0%" },
];

export default function BrandInivitationEmptyPage() {
  return (
    <main className="min-h-[calc(100dvh-72px)] bg-[var(--hype-bg)] px-4 py-6 text-[var(--hype-text)] sm:px-6 md:px-8">
      <div className="mx-auto max-w-[1500px]">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
              Start a conversation
            </p>
            <h1 className="mt-3 text-3xl font-semibold">Invitations</h1>
            <p className="mt-2 text-sm text-[var(--hype-muted)]">
              Build private partnerships with creators you believe in.
            </p>
          </div>
          <Link
            href="/brand/creators"
            className="w-full rounded-lg bg-[var(--hype-pink)] px-8 py-3 text-center text-[13px] font-semibold text-white hover:opacity-90 sm:w-auto"
          >
            + Invite creator
          </Link>
        </header>

        <section
          aria-label="Invitation summary"
          className="mt-8 grid gap-4 sm:grid-cols-3"
        >
          {summary.map((item) => (
            <article
              key={item.label}
              className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5"
            >
              <h2 className="text-[13px] text-[var(--hype-muted)]">
                {item.label}
              </h2>
              <p className="mt-3 text-3xl font-semibold">{item.value}</p>
            </article>
          ))}
        </section>

        <section
          aria-labelledby="empty-invitations-title"
          className="mt-6 flex flex-col gap-6 overflow-hidden rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 sm:p-8 lg:min-h-[280px] lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="max-w-xl">
            <p className="inline-flex rounded-full bg-[var(--hype-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--hype-pink2)]">
              Your invitations
            </p>
            <h2
              id="empty-invitations-title"
              className="mt-5 text-xl font-semibold tracking-tight sm:text-2xl"
            >
              The right partnership starts with an invitation.
            </h2>
            <p className="mt-3 text-sm leading-6 text-[var(--hype-muted)]">
              You haven’t sent any invitations yet. Discover creators who fit
              your brand and invite them to a campaign. You can follow their
              responses here.
            </p>
            <Link
              href="/brand/creators"
              className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[var(--hype-pink)] px-5 text-sm font-semibold text-white hover:opacity-90 sm:w-auto"
            >
              Discover creators
            </Link>
          </div>
          <Image
            src="/shop/brand-invitation-illustration-v2.png"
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
