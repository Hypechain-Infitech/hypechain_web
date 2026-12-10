import Image from "next/image";
import Link from "next/link";
import { Box, CircleDollarSign, PackageCheck, ShoppingBag, ShoppingCart } from "lucide-react";

const metrics = [
  { label: "Total products", value: "0", icon: Box },
  { label: "Total orders", value: "0", icon: ShoppingBag },
  { label: "Available quantity", value: "0", icon: PackageCheck },
  { label: "Total revenue", value: "KSh 0", icon: CircleDollarSign },
];

export default function BrandStoreAnalyticEmptyPage() {
  return (
    <main className="min-h-[calc(100dvh-72px)] bg-[var(--hype-bg)] px-4 py-7 text-[var(--hype-text)] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Store overview
            </h1>
            <p className="mt-2 text-sm text-[var(--hype-muted)]">
              Your products, orders, and sales at a glance.
            </p>
          </div>
          <Link
            href="/shop/brand-empty-preview"
            className="rounded-lg flex flex-row gap-4 w-[200px] text-center bg-[var(--hype-pink)] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90"
          >
           <ShoppingCart aria-hidden="true" /> Preview store
          </Link>
        </header>

        <section
          aria-label="Store metrics"
          className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {metrics.map(({ label, value, icon: Icon }) => (
            <article
              key={label}
              className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5 shadow-sm"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--hype-soft)] text-[var(--hype-pink2)]">
                <Icon size={19} aria-hidden="true" />
              </span>
              <p className="mt-5 text-2xl font-bold tracking-tight">{value}</p>
              <h2 className="mt-1 text-sm font-semibold">{label}</h2>
            </article>
          ))}
        </section>

        <section
          aria-labelledby="empty-store-title"
          className="mt-5 flex flex-col gap-6 overflow-hidden rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 shadow-sm sm:p-8 lg:min-h-[290px] lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="max-w-xl">
            <h2
              id="empty-store-title"
              className="text-xl font-semibold tracking-tight sm:text-2xl"
            >
              Your store is ready for its first products.
            </h2>
            <p className="mt-3 text-sm leading-6 text-[var(--hype-muted)]">
              Add products to your store to get started. Orders and sales
              activity will appear here as your store grows.
            </p>
            <Link
              href="/brand/store/my-store"
              className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[var(--hype-pink)] px-5 text-sm font-semibold text-white hover:opacity-90 sm:w-auto"
            >
              Go to My Store
            </Link>
          </div>
          <Image
            src="/shop/shopping-cart-boxes.png"
            alt=""
            width={384}
            height={256}
            sizes="(max-width: 1023px) 240px, 384px"
            className="mx-auto h-auto w-full max-w-60 object-contain lg:mx-0 lg:w-96 lg:max-w-[40%] lg:shrink-0"
          />
        </section>

        <section
          aria-labelledby="recent-orders-title"
          className="mt-5 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 shadow-sm"
        >
          <h2 id="recent-orders-title" className="text-base font-bold">
            Recent orders
          </h2>
          <p className="mt-4 text-sm text-[var(--hype-muted)]">
            No orders yet. New orders will appear here.
          </p>
        </section>
      </div>
    </main>
  );
}
