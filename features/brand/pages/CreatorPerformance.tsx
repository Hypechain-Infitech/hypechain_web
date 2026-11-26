"use client";

const panel =
  "rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6";

export default function CreatorPerformance({
  contracts,
  selectedCampaign,
  onSelect,
}: {
  contracts: { campaign: string; status: "active" | "terminated" }[];
  selectedCampaign: string | null;
  onSelect: (campaign: string) => void;
}) {
  const selected =
    contracts.find((item) => item.campaign === selectedCampaign) ??
    contracts[0];
  // Keep preview figures stable when the contract list is filtered to a campaign.
  const index = Array.from(selected?.campaign ?? "").reduce((sum, character) => sum + character.charCodeAt(0), 0);
  const daily = Array.from(
    { length: 24 },
    (_, day) => 110 + day * 14 + ((day * 37 + index * 29) % 105),
  );
  const clicks = daily.reduce((sum, value) => sum + value, 0);
  const visitors = Math.round(clicks * 0.83);
  const redemptions = Math.round(clicks * 0.037);
  const orders = Math.round(clicks * 0.029);
  const conversion = ((orders / clicks) * 100).toFixed(2);
  const sales = orders * 75;
  const metrics = [
    {
      label: "Clicks",
      value: clicks.toLocaleString(),
      hint: "Sample campaign clicks",
    },
    {
      label: "Orders",
      value: orders.toLocaleString(),
      hint: "Sample completed orders",
    },
    {
      label: "Conversion rate",
      value: `${conversion}%`,
      hint: "Orders ÷ clicks",
    },
    {
      label: "Attributed sales",
      value: `$${sales.toLocaleString()}`,
      hint: "Sample gross sales",
    },
  ];
  const funnel = [
    { label: "Clicks", value: clicks },
    { label: "Unique visitors", value: visitors },
    { label: "Redemptions", value: redemptions },
    { label: "Orders / conversions", value: orders },
  ];
  return (
    <div className="mt-6 grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_240px]">
      <div className="min-w-0 space-y-6">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
              The impact behind the content.
            </h2>
            <p className="mt-2 text-sm text-[var(--hype-muted)]">
              {selected?.campaign ?? "No contract selected"} · Sample data
            </p>
          </div>
        </header>
        {selected ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
              {metrics.map((metric) => (
                <div key={metric.label} className={panel}>
                  <p className="text-xs text-[var(--hype-muted)]">
                    {metric.label}
                  </p>
                  <p className="mt-3 text-2xl font-semibold">{metric.value}</p>
                  <p className="mt-3 text-xs text-[var(--hype-muted)]">
                    {metric.hint}
                  </p>
                </div>
              ))}
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              <section className={`${panel} min-w-0 lg:col-span-2`}>
                <h3 className="text-lg font-semibold">
                  Your audience is taking action.
                </h3>
                <p className="mt-2 text-xs text-[var(--hype-muted)]">
                  Daily clicks · Example period
                </p>
                <div
                  role="img"
                  aria-label={`Sample daily clicks for ${selected.campaign}; ${clicks.toLocaleString()} total`}
                  className="mt-7 flex h-40 items-end gap-1 border-b border-[var(--hype-line)] sm:gap-2"
                >
                  {daily.map((value, day) => (
                    <div
                      key={day}
                      className={`min-w-0 flex-1 rounded-t ${day >= daily.length - 4 ? "bg-[var(--hype-pink)]" : "bg-[var(--hype-soft)]"}`}
                      style={{ height: `${(value / 600) * 100}%` }}
                    />
                  ))}
                </div>
                <div className="mt-3 flex justify-between text-xs text-[var(--hype-muted)]">
                  <span>Start</span>
                  <span>Midpoint</span>
                  <span>End</span>
                </div>
              </section>
              <section className={panel}>
                <h3 className="text-lg font-semibold">
                  From interest to action
                </h3>
                <div className="mt-7 space-y-5">
                  {funnel.map((item) => (
                    <div key={item.label}>
                      <div className="flex justify-between gap-3 text-xs">
                        <span className="text-[var(--hype-muted)]">
                          {item.label}
                        </span>
                        <span>{item.value.toLocaleString()}</span>
                      </div>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--hype-soft)]">
                        <div
                          className="h-full rounded-full bg-[var(--hype-pink)]"
                          style={{ width: `${(item.value / clicks) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </>
        ) : (
          <p className={`${panel} text-sm text-[var(--hype-muted)]`}>
            No contracts are available.
          </p>
        )}
      </div>
      <aside className={`${panel} min-h-64`}>
        <h3 className="text-lg font-semibold">Contracts</h3>
        <p className="mt-2 text-xs text-[var(--hype-muted)]">
          Select a contract to view its sample performance.
        </p>
        <div className="mt-5 space-y-2">
          {contracts.map((item) => (
            <button
              key={item.campaign}
              type="button"
              aria-pressed={selected?.campaign === item.campaign}
              onClick={() => onSelect(item.campaign)}
              className={`w-full rounded-lg border px-3 py-3 text-left ${selected?.campaign === item.campaign ? "border-[var(--hype-pink)] bg-[var(--hype-soft)]" : "border-[var(--hype-line)] hover:bg-[var(--hype-surface2)]"}`}
            >
              <span className="block text-sm font-medium">{item.campaign}</span>
              <span className="mt-1 block text-xs text-[var(--hype-muted)]">
                {item.status === "active" ? "Active" : "Terminated"}
              </span>
            </button>
          ))}
        </div>
      </aside>
    </div>
  );
}
