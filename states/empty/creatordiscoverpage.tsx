const control =
  "h-12 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 text-sm text-[var(--hype-text)] outline-none focus:border-[var(--hype-line)]";

export default function CreatorDiscoverPageEmptyState() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-[1500px] p-5 text-[var(--hype-text)] md:p-8">
      <header>
        <p className="mb-3 text-xs font-bold uppercase text-[var(--hype-pink2)]">
          Discover
        </p>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Find your next great partnership.
        </h1>
        <p className="mt-3 text-sm text-[var(--hype-muted)]">
          Creator workspace · All dates in UTC
        </p>
      </header>
      <div className="mt-8 flex flex-wrap items-end gap-4">
        <label className="min-w-0 flex-1 basis-72 text-sm font-medium">
          Search campaigns
          <input
            placeholder="Search campaign or category"
            className={`${control} mt-2 w-full`}
          />
        </label>
        <select
          aria-label="Filter by category"
          className={`${control} min-w-40 flex-1 lg:flex-none`}
          defaultValue=""
        >
          <option value="">All categories</option>
        </select>
        <select
          aria-label="Filter by platform"
          className={`${control} min-w-40 flex-1 lg:flex-none`}
          defaultValue=""
        >
          <option value="">All platforms</option>
          <option value="INSTAGRAM">Instagram</option>
          <option value="TIKTOK">TikTok</option>
          <option value="YOUTUBE">YouTube</option>
        </select>
      </div>
      <section
        aria-labelledby="empty-discover-title"
        className="mt-7 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-8 text-center"
      >
        <h2 id="empty-discover-title" className="font-semibold">
          Your next great partnership is waiting.
        </h2>
        <p className="mt-2 text-sm text-[var(--hype-muted)]">
          There are no campaigns to show right now. Check back later for opportunities to work with brands that fit your content.
        </p>
      </section>
    </main>
  );
}
