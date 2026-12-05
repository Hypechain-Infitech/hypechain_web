import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[url('/page-not-found.jpeg')] bg-cover bg-center bg-no-repeat px-6 py-12 text-[var(--hype-text)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[var(--hype-bg)]/75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,var(--hype-soft)_0,transparent_45%)]"
      />
      <Link
        href="/"
        className="absolute top-8 left-6 z-10 inline-flex items-center gap-2.5 font-black tracking-[0.09em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)] sm:top-10 sm:left-10"
      >
        <span className="grid h-[31px] w-[31px] place-items-center rounded-[9px] bg-[var(--hype-pink)] tracking-normal">
          H
        </span>
        HYPECHAIN
      </Link>
      <div className="relative w-full max-w-[640px] text-center sm:translate-x-[40px] md:translate-x-[60px] lg:translate-x-[100px] xl:translate-x-[200px]">
        <div
          aria-hidden="true"
          className="mx-auto mb-7 grid h-24 w-24 place-items-center rounded-full border border-[var(--hype-pink)]/25 bg-[var(--hype-soft)] text-3xl font-black tracking-[-0.06em] text-[var(--hype-pink)]"
        >
          404
        </div>
        <p className="text-[10px] font-extrabold tracking-[0.17em] text-[var(--hype-pink2)]">
          PAGE NOT FOUND
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-[-0.05em] sm:text-5xl">
          This page is off the grid.
        </h1>
        <p className="mx-auto mt-4 max-w-[440px] leading-relaxed text-[var(--hype-muted)]">
          The link may be outdated, or the address may have been entered
          incorrectly.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-[9px] bg-[var(--hype-pink)] px-5 py-3 font-bold text-[var(--hype-text)] transition hover:-translate-y-px hover:shadow-[0_8px_26px_color-mix(in_srgb,var(--hype-pink)_18%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
        >
          Return to homepage <span aria-hidden="true">→</span>
        </Link>
      </div>
    </main>
  );
}
