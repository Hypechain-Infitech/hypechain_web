import Image from "next/image";
import Link from "next/link";

const stats = [
  { label: "Active collaborations", value: "0" },
  { label: "Awaiting approval", value: "0" },
  { label: "Overdue deliverables", value: "0" },
  { label: "Completion rate", value: "0.0%" },
];

export default function AdminCollaborationEmptyPage() {
  return (
    <main className="mx-auto min-h-[calc(100dvh-72px)] w-full max-w-[1500px] px-4 py-6 text-[var(--hype-text)] sm:px-6 md:px-8">
      <header>
        <p className="mb-3 text-xs font-bold uppercase text-[var(--hype-pink2)]">
          Admin workspace / 04
        </p>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Collaborations
        </h1>
        <p className="mt-3 text-sm text-[var(--hype-muted)]">
          Monitor deliverables, deadlines and collaboration outcomes.
        </p>
      </header>
      <section
        aria-label="Collaboration summary"
        className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 md:gap-6"
      >
        {stats.map((item) => (
          <article
            key={item.label}
            className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5"
          >
            <h2 className="text-sm text-[var(--hype-muted)]">{item.label}</h2>
            <p className="mt-2 text-3xl font-semibold">{item.value}</p>
          </article>
        ))}
      </section>
      <section
        aria-labelledby="empty-collaborations-title"
        className="mt-6 flex flex-col gap-6 overflow-hidden rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 sm:p-8 lg:min-h-[280px] lg:flex-row lg:items-center lg:justify-between"
      >
        <div className="max-w-xl">
          <span className="inline-flex rounded-full bg-[var(--hype-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--hype-pink2)]">
            Collaboration oversight
          </span>
          <h2
            id="empty-collaborations-title"
            className="mt-5 text-xl font-semibold tracking-tight sm:text-2xl"
          >
            No collaborations to monitor yet.
          </h2>
          <p className="mt-3 text-sm leading-6 text-[var(--hype-muted)]">
            Collaborations will appear here as brands and creators start working
            together, along with their deliverables and progress.
          </p>
          <Link
            href="/admin"
            className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[var(--hype-pink)] px-5 text-sm font-semibold text-white hover:opacity-90 sm:w-auto"
          >
            Back to overview
          </Link>
        </div>
        <Image
          src="/shop/collaboration-illustration.png"
          alt=""
          width={320}
          height={213}
          sizes="(max-width: 1023px) 240px, 288px"
          className="mx-auto h-auto w-full max-w-60 object-contain lg:mx-0 lg:w-72 lg:max-w-[40%] lg:shrink-0"
        />
      </section>
    </main>
  );
}
