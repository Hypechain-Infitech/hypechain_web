const block = "rounded bg-[var(--hype-surface2)]";

export default function CreatorInvitationLoadingPage() {
  return (
    <div
      role="status"
      aria-label="Loading invitations"
      className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 motion-safe:animate-pulse md:px-9"
    >
      <div aria-hidden="true" className="mx-auto max-w-[1400px]">
        <div className="space-y-3">
          <div className={`${block} h-3 w-24`} />
          <div className={`${block} h-9 w-72 max-w-full`} />
          <div className={`${block} h-4 w-56`} />
        </div>
        <div className="mt-12 flex flex-wrap gap-7">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className={`${block} h-4 w-24`} />
          ))}
        </div>
        <div className="mt-11 space-y-6">
          {Array.from({ length: 3 }, (_, index) => (
            <div
              key={index}
              className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5"
            >
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center md:gap-7">
                <div className="flex min-h-[150px] flex-col justify-between rounded-xl bg-[var(--hype-soft)] p-5 sm:h-[182px] sm:w-[202px] sm:shrink-0">
                  <div className="h-6 w-28 rounded bg-[var(--hype-surface)]" />
                  <div className="h-3 w-24 rounded bg-[var(--hype-surface)]" />
                </div>
                <div className="min-w-0 flex-1 space-y-4">
                  <div className={`${block} h-7 w-48 max-w-full`} />
                  <div className={`${block} h-4 w-64 max-w-full`} />
                  <div className={`${block} h-6 w-32`} />
                  <div className={`${block} h-3 w-28`} />
                </div>
                <div
                  className={`${block} h-11 w-full sm:w-[200px] sm:shrink-0`}
                />
              </div>
            </div>
          ))}
        </div>
        <div className={`${block} mt-20 h-4 w-full max-w-xl`} />
      </div>
      <span className="sr-only">Loading invitations...</span>
    </div>
  );
}
