import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  ReceiptText,
  WalletCards,
  Zap,
} from "lucide-react";
import {
  campaignBudgets,
  financeTransactions,
} from "@/features/brand/data/finances";

type Campaign = (typeof campaignBudgets)[number];
const money = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);

export default function CampaignFinanceDetails({
  campaign,
}: {
  campaign: Campaign;
}) {
  const transactions = financeTransactions.filter(
    (item) => item.campaignId === campaign.id,
  );
  const budget = { total: "1.5 ETH", funded: `${campaign.fundedEth} ETH`, paid: "0.1850 ETH", available: "0.0000 ETH", fundedPercent: Math.round((campaign.fundedEth / 1.5) * 100), spentPercent: 12 };

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-8 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--hype-pink2)]">
              Campaign finances
            </p>
            <h1 className="mt-3 text-[32px] font-semibold leading-tight tracking-[-0.03em] sm:text-4xl">
              {campaign.name}
            </h1>
            <p className="mt-3 text-sm leading-6 text-[var(--hype-muted)]">
              Track your campaign budget and review its transactions.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/brand/finances"
              className="inline-flex items-center gap-2 rounded text-sm font-medium text-[var(--hype-muted)] transition-colors hover:text-[var(--hype-text)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
            >
              <ArrowLeft size={16} aria-hidden="true" /> Back to finances
            </Link>
          </div>
        </header>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: "Total budget",
              value: budget.total,
              note: "Allocated to this campaign",
            },
            {
              label: "Escrowed (Funded)",
              value: budget.funded,
              note: `${budget.fundedPercent}% of total budget`,
            },
            {
              label: "Paid Out",
              value: budget.paid,
              note: `${budget.spentPercent}% of total budget`,
            },
            {
              label: "Available to Pay Out",
              value: budget.available,
              note: "Available in escrow",
            },
          ].map((item) => (
            <section
              key={item.label}
              className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5"
            >
              <h2 className="text-sm font-medium text-[var(--hype-muted)]">
                {item.label}
              </h2>
              <p className="mt-4 text-[30px] font-semibold tracking-tight sm:text-[32px]">
                {item.value}
              </p>
              <p className="mt-2 text-xs text-[var(--hype-muted)]">
                {item.note}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-6 grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0 space-y-6">
            <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold">Budget overview</h2>
                  <p className="mt-1.5 text-sm text-[var(--hype-muted)]">
                    How much of your campaign budget has been used.
                  </p>
                </div>
                <span className="rounded-full bg-[var(--hype-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--hype-pink2)]">
                  {budget.spentPercent}% spent
                </span>
              </div>
              <div
                role="progressbar"
                aria-label={`${campaign.name} budget spent`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={budget.spentPercent}
                aria-valuetext={`${budget.spentPercent}% spent`}
                className="mt-8 h-2.5 overflow-hidden rounded-full bg-[var(--hype-surface2)]"
              >
                <div
                  className="h-full rounded-full bg-[var(--hype-pink)]"
                  style={{ width: `${budget.spentPercent}%` }}
                />
              </div>
              <div className="mt-4 flex flex-wrap justify-between gap-3 text-sm">
                <p>
                  <span className="text-[var(--hype-muted)]">Funded</span>{" "}
                  <span className="font-semibold">{budget.fundedPercent}%</span>
                </p>
                <p>
                  <span className="text-[var(--hype-muted)]">Spent</span>{" "}
                  <span className="font-semibold">{budget.spentPercent}%</span>
                </p>
              </div>
            </section>

            <section className="overflow-hidden rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)]">
              <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-6 sm:px-7">
                <div>
                  <h2 className="text-lg font-semibold">
                    Campaign transactions
                  </h2>
                  <p className="mt-1.5 text-sm text-[var(--hype-muted)]">
                    Payments recorded for this campaign.
                  </p>
                </div>
                <span className="rounded-full border border-[var(--hype-line)] px-3 py-1 text-xs text-[var(--hype-muted)]">
                  {transactions.length}{" "}
                  {transactions.length === 1 ? "transaction" : "transactions"}
                </span>
              </div>
              {transactions.length ? (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[620px] text-left text-sm">
                    <thead className="border-y border-[var(--hype-line)] bg-[var(--hype-surface2)] text-xs text-[var(--hype-muted)]">
                      <tr>
                        <th
                          scope="col"
                          className="px-6 py-4 font-medium sm:pl-7"
                        >
                          Transaction
                        </th>
                        <th scope="col" className="px-5 py-4 font-medium">
                          Date
                        </th>
                        <th scope="col" className="px-5 py-4 font-medium">
                          Status
                        </th>
                        <th
                          scope="col"
                          className="px-6 py-4 text-right font-medium"
                        >
                          Amount
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {transactions.map((item) => (
                        <tr
                          key={item.id}
                          className="border-b border-[var(--hype-line)] last:border-0"
                        >
                          <th
                            scope="row"
                            className="px-6 py-5 font-medium sm:pl-7"
                          >
                            {item.transaction}
                          </th>
                          <td className="px-5 py-5 text-[var(--hype-muted)]">
                            {item.date}
                          </td>
                          <td className="px-5 py-5">
                            <span className="rounded-full bg-[var(--hype-surface2)] px-2.5 py-1 text-xs text-[var(--hype-muted)]">
                              {item.status}
                            </span>
                          </td>
                          <td className="px-6 py-5 text-right font-medium tabular-nums">
                            {item.id === "maya" ? "0.1850 ETH" : `${item.amount < 0 ? "−" : "+"}${money(Math.abs(item.amount))}`}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="border-t border-[var(--hype-line)] px-6 py-10 text-center">
                  <ReceiptText
                    aria-hidden="true"
                    className="mx-auto text-[var(--hype-muted)]"
                    size={24}
                  />
                  <p className="mt-4 text-sm font-semibold">
                    No transactions to show
                  </p>
                  <p className="mt-2 text-sm text-[var(--hype-muted)]">
                    No sample transactions are available for this campaign.
                  </p>
                </div>
              )}
              <p className="border-t border-[var(--hype-line)] px-6 py-4 text-xs leading-5 text-[var(--hype-muted)] sm:px-7">
                The transactions shown are sample records and do not represent
                the full budget spend.
              </p>
            </section>
          </div>
          <div className="space-y-6">
          {campaign.fundedEth === 0 && <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
            <h2 className="text-xl font-semibold">Fund Campaign</h2>
            <p className="mt-5 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-soft)] p-4 text-sm leading-6 text-[var(--hype-muted)]">
              Funds are deposited into the HypeChain Escrow contract on Base L2 and released to creators on your approval.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-1 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface2)] p-1 text-center text-[11px] font-semibold">
              <span className="rounded-md bg-[var(--hype-pink)] px-2 py-3 text-white">BASE L2 (CRYPTO)</span>
              <span className="px-2 py-3 text-[var(--hype-muted)]">CARD / M-PESA / BANK</span>
            </div>
            <p className="mt-5 text-sm leading-6 text-[var(--hype-muted)]">1.5000 ETH remaining to fully fund this campaign&apos;s budget.</p>
            <label htmlFor="deposit-amount" className="mt-5 block text-xs font-semibold uppercase tracking-wide text-[var(--hype-muted)]">Amount to deposit (ETH)</label>
            <input id="deposit-amount" type="number" min="0" step="any" placeholder="0.00" className="mt-2 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface2)] px-4 py-3 text-sm outline-none focus:border-[var(--hype-pink)]" />
            <label htmlFor="deposit-hash" className="mt-5 block text-xs font-semibold uppercase tracking-wide text-[var(--hype-muted)]">TX hash (optional — auto via MetaMask)</label>
            <input id="deposit-hash" type="text" placeholder="0x... (leave blank to use MetaMask)" className="mt-2 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface2)] px-4 py-3 text-sm outline-none focus:border-[var(--hype-pink)]" />
            <button type="button" disabled className="mt-5 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-lg bg-[var(--hype-pink)] px-4 py-3 text-sm font-semibold text-white opacity-50"><Zap size={16} aria-hidden="true" /> Deposit to Escrow</button>
            <p className="mt-3 text-xs leading-5 text-[var(--hype-muted)]">Funding is not connected in this preview. No deposit will be made.</p>
          </section>}
          <aside className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
            <div className="flex size-10 items-center justify-center rounded-lg bg-[var(--hype-soft)] text-[var(--hype-pink2)]">
              <WalletCards size={20} aria-hidden="true" />
            </div>
            <h2 className="mt-5 text-base font-semibold">About this budget</h2>
            <p className="mt-3 text-sm leading-6 text-[var(--hype-muted)]">
              The available payout amount reflects funds currently held in escrow.
            </p>
            <Link
              href="/brand/finances"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--hype-pink2)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
            >
              View all finances <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </aside>
          </div>
        </div>
        <p className="mt-6 text-xs text-[var(--hype-muted)]">
          Sample finance data for preview only.
        </p>
      </div>
    </div>
  );
}
