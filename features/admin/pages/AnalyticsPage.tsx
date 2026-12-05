import { adminAnalytics } from "@/features/admin/data/analytics";

const card =
  "rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)]";

export default function AnalyticsPage() {
  return (
    <div className="mx-auto w-full max-w-[1500px] p-5 text-[var(--hype-text)] md:p-8">
      <header className="mb-8">
        <p className="mb-3 text-xs font-bold uppercase tracking-wide text-[var(--hype-pink2)]">
          Admin workspace / 08
        </p>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Analytics
        </h1>
        <p className="mt-3 text-sm text-[var(--hype-muted)]">
          Understand acquisition, engagement and marketplace performance.
        </p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 md:gap-6">
        {adminAnalytics.metrics.map((item) => (
          <section key={item.label} className={`${card} p-5`}>
            <h2 className="text-sm text-[var(--hype-muted)]">{item.label}</h2>
            <p className="mt-2 text-3xl font-semibold">{item.value}</p>
            <p
              className={`mt-2 text-xs ${item.positive ? "text-[var(--hype-green)]" : "text-[var(--hype-muted)]"}`}
            >
              {item.detail}
            </p>
          </section>
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
        <section className={`${card} min-w-0 p-5`}>
          <div className="flex flex-wrap justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">User acquisition</h2>
              <p className="mt-1 text-xs text-[var(--hype-muted)]">
                New registered accounts by month · Illustrative trend
              </p>
            </div>
            <span className="text-xs text-[var(--hype-muted)]">
              Jun – Nov 2026
            </span>
          </div>
          <div
            role="img"
            aria-label="Illustrative acquisition trend from June to November 2026; exact monthly values are unavailable"
            className="mt-6"
          >
            <div className="flex h-40">
              <div className="flex flex-col justify-between pr-3 text-xs text-[var(--hype-muted)]">
                <span>1,200</span>
                <span>800</span>
                <span>400</span>
                <span>0</span>
              </div>
              <div className="relative flex min-w-0 flex-1 items-end justify-around gap-1 border-b border-[var(--hype-line)] sm:gap-3">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex flex-col justify-between"
                >
                  <span className="border-t border-[var(--hype-line)]" />
                  <span className="border-t border-[var(--hype-line)]" />
                  <span className="border-t border-[var(--hype-line)]" />
                </div>
                {adminAnalytics.acquisition.map((item, index) => (
                  <div
                    key={item.month}
                    className={`relative w-full max-w-12 rounded-t ${index === adminAnalytics.acquisition.length - 1 ? "bg-[var(--hype-pink)]" : "bg-[var(--hype-soft)]"}`}
                    style={{ height: `${item.height}%` }}
                  />
                ))}
              </div>
            </div>
            <div className="ml-10 mt-4 flex justify-around gap-1 text-[10px] text-[var(--hype-muted)] sm:gap-3 sm:text-xs">
              {adminAnalytics.acquisition.map((item) => (
                <span key={item.month}>{item.month}</span>
              ))}
            </div>
          </div>
        </section>
        <section className={`${card} p-5`}>
          <h2 className="text-lg font-semibold">Account distribution</h2>
          <p className="mt-1 text-xs text-[var(--hype-muted)]">
            12,840 registered accounts
          </p>
          <div className="mt-7 space-y-6">
            {adminAnalytics.accounts.map((item) => (
              <div key={item.label}>
                <div className="flex flex-wrap justify-between gap-2 text-[13px]">
                  <span className="font-medium">{item.label}</span>
                  <span className="text-[var(--hype-muted)]">
                    {item.count} · {item.share}
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label={`${item.label} share of accounts`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={item.percent}
                  className="mt-3 h-2 overflow-hidden rounded-full bg-[var(--hype-surface2)]"
                >
                  <div
                    className={`h-full rounded-full ${item.label === "Creators" ? "bg-[var(--hype-pink)]" : "bg-[var(--hype-muted)]"}`}
                    style={{ width: `${item.percent}%`, minWidth: "2px" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="sm:rounded-lg sm:border sm:border-[var(--hype-line)] sm:bg-[var(--hype-surface)] sm:p-5">
          <h2 className="text-lg font-semibold">Marketplace conversion</h2>
          <div className="mt-7 space-y-4 sm:hidden">
            {adminAnalytics.conversion.map((item) => <article key={item.label} className={`${card} p-4`}><h3 className="font-medium">{item.label}</h3><dl className="mt-4 grid grid-cols-2 gap-3 text-sm"><div><dt className="text-[var(--hype-muted)]">Count</dt><dd className="mt-1">{item.count}</dd></div><div><dt className="text-[var(--hype-muted)]">Share of applications</dt><dd className="mt-1">{item.share}</dd></div></dl></article>)}
          </div>
          <div className="mt-7 hidden overflow-x-auto sm:block">
            <table className="w-full min-w-[350px] text-left text-[13px]">
              <thead className="sr-only">
                <tr>
                  <th scope="col">Stage</th>
                  <th scope="col">Count</th>
                  <th scope="col">Share of applications</th>
                </tr>
              </thead>
              <tbody>
                {adminAnalytics.conversion.map((item) => (
                  <tr key={item.label}>
                    <th scope="row" className="py-4 pr-4 font-medium">
                      {item.label}
                    </th>
                    <td className="px-3 py-4">{item.count}</td>
                    <td className="py-4 text-right text-[var(--hype-muted)]">
                      {item.share}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-[var(--hype-muted)]">
            Percentages are shown as a share of applications submitted.
          </p>
        </section>
        <section className="sm:rounded-lg sm:border sm:border-[var(--hype-line)] sm:bg-[var(--hype-surface)] sm:p-5">
          <h2 className="text-lg font-semibold">Top campaign categories</h2>
          <div className="mt-6 space-y-4 sm:hidden">
            {adminAnalytics.categories.map((item) => <article key={item.name} className={`${card} p-4`}><h3 className="font-medium">{item.name}</h3><dl className="mt-4 grid grid-cols-2 gap-3 text-sm"><div><dt className="text-[var(--hype-muted)]">GMV</dt><dd className="mt-1">{item.gmv}</dd></div><div><dt className="text-[var(--hype-muted)]">Share</dt><dd className="mt-1">{item.share}</dd></div></dl></article>)}
          </div>
          <div className="mt-6 hidden overflow-x-auto sm:block">
            <table className="w-full min-w-[350px] text-left text-[13px]">
              <thead className="text-xs uppercase text-[var(--hype-muted)]">
                <tr>
                  <th scope="col" className="pb-3 pr-4 font-medium">
                    Category
                  </th>
                  <th scope="col" className="px-3 pb-3 font-medium">
                    GMV
                  </th>
                  <th scope="col" className="pb-3 text-right font-medium">
                    Share
                  </th>
                </tr>
              </thead>
              <tbody>
                {adminAnalytics.categories.map((item) => (
                  <tr key={item.name}>
                    <th scope="row" className="py-3 pr-4 font-medium">
                      {item.name}
                    </th>
                    <td className="px-3 py-3">{item.gmv}</td>
                    <td className="py-3 text-right text-[var(--hype-muted)]">
                      {item.share}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
