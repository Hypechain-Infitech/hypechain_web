import { recentOrders, storeMetrics, storeOverview } from "@/features/brand/data/store";
import { StoreSalesChart } from "@/features/brand/components/StoreCharts";
import Link from "next/link";
import {
  Box,
  CircleDollarSign,
  PackageCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";

const metricIcons = { products: Box, orders: ShoppingBag, quantity: PackageCheck, revenue: CircleDollarSign };

export default function BrandStorePage() {
  return (
    <main className="min-h-screen bg-[var(--hype-bg)] px-4 py-7 text-[var(--hype-text)] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-bold tracking-tight">
                Store overview
              </h1>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--hype-green-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--hype-green)]">
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                Store active
              </span>
            </div>
            <p className="mt-2 text-sm text-[var(--hype-muted)]">
              {storeOverview.period}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-2.5 text-sm font-medium">
              {storeOverview.range}
            </span>
            <Link
              href="/brand/store/my-store"
              className="rounded-lg bg-[var(--hype-pink)] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90"
            >
              My Store
            </Link>
          </div>
        </header>

        <section
          aria-label="Store metrics"
          className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {storeMetrics.map(({ label, value, detail, badge, icon }) => {
            const Icon = metricIcons[icon as keyof typeof metricIcons];
            return (
            <article
              key={label}
              className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--hype-soft)] text-[var(--hype-pink2)]">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${badge === "Low stock" ? "bg-[var(--hype-amber)]/10 text-[var(--hype-amber)]" : "bg-[var(--hype-green-soft)] text-[var(--hype-green)]"}`}
                >
                  {badge}
                </span>
              </div>
              <p className="mt-5 text-2xl font-bold tracking-tight">{value}</p>
              <h2 className="mt-1 text-sm font-semibold">{label}</h2>
              <p className="mt-2 text-xs text-[var(--hype-muted)]">{detail}</p>
            </article>
          ); })}
        </section>

        <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(220px,1fr)]">
          <section
            aria-labelledby="sales-title"
            className="min-w-0 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5 shadow-sm sm:p-6"
          >
            <StoreSalesChart />
          </section>
          <section
            aria-label="Order fulfillment"
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1"
          >
            <article className="flex flex-col justify-between rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5 shadow-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--hype-soft)] text-[var(--hype-pink2)]">
                <ShoppingBag size={19} aria-hidden="true" />
              </span>
              <div className="mt-5">
                <p className="text-3xl font-bold">{storeOverview.pendingOrders}</p>
                <h2 className="mt-2 text-sm font-semibold">Pending orders</h2>
                <p className="mt-1 text-xs text-[var(--hype-muted)]">
                  Require fulfillment
                </p>
              </div>
            </article>
            <article className="flex flex-col justify-between rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5 shadow-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--hype-soft)] text-[var(--hype-pink2)]">
                <Truck size={19} aria-hidden="true" />
              </span>
              <div className="mt-5">
                <p className="text-3xl font-bold">{storeOverview.inTransit}</p>
                <h2 className="mt-2 text-sm font-semibold">In transit</h2>
                <p className="mt-1 text-xs text-[var(--hype-muted)]">
                  Awaiting delivery
                </p>
              </div>
            </article>
          </section>
        </div>
        <section
          aria-labelledby="recent-orders-title"
          className="mt-5 overflow-hidden rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] shadow-sm"
        >
          <div className="flex items-center justify-between gap-4 px-5 py-5 sm:px-6">
            <h2 id="recent-orders-title" className="text-base font-bold">Recent orders</h2>
            <Link href="/brand/store/my-store?tab=orders" className="rounded-lg border border-[var(--hype-line)] px-3 py-2 text-xs font-semibold text-[var(--hype-pink2)] hover:border-[var(--hype-pink)]">
              View all <span className="sr-only">orders</span>
            </Link>
          </div>
          <div className="space-y-4 px-5 pb-5 sm:hidden">
            {recentOrders.map((order) => (
              <article
                key={order.id}
                className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold">{order.id}</h3>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${order.color}`}
                  >
                    {order.status}
                  </span>
                </div>
                <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <dt className="text-[var(--hype-muted)]">Customer</dt>
                    <dd className="mt-1">{order.customer}</dd>
                  </div>
                  <div>
                    <dt className="text-[var(--hype-muted)]">Amount</dt>
                    <dd className="mt-1 font-semibold">{order.amount}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
          <div className="hidden overflow-x-auto sm:block">
            <table className="w-full min-w-[500px] text-left text-sm">
              <thead className="border-y border-[var(--hype-line)] bg-[var(--hype-surface2)] text-xs text-[var(--hype-muted)]">
                <tr>
                  <th scope="col" className="px-5 py-3 font-medium sm:px-6">
                    Order
                  </th>
                  <th scope="col" className="px-5 py-3 font-medium">
                    Customer
                  </th>
                  <th scope="col" className="px-5 py-3 font-medium">
                    Amount
                  </th>
                  <th scope="col" className="px-5 py-3 font-medium">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--hype-line)]">
                {recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="px-5 py-4 font-semibold sm:px-6">
                      {order.id}
                    </td>
                    <td className="px-5 py-4 text-[var(--hype-muted)]">
                      {order.customer}
                    </td>
                    <td className="px-5 py-4 font-semibold">{order.amount}</td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${order.color}`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <p className="mt-4 text-xs text-[var(--hype-muted)]">
          Example store data for preview.
        </p>
      </div>
    </main>
  );
}
