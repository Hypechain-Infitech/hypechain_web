"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Search, ShoppingBag } from "lucide-react";
import { useState } from "react";
import ShopCheckout from "./ShopCheckout";
import { products, productNames } from "@/features/creator/data/store";

export default function PreviewShopPage({ username }: { username: string }) {
  const [checkout, setCheckout] = useState(false);
  const [search, setSearch] = useState("");
  const [bag, setBag] = useState<string[]>([]);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const visibleProducts = products.filter((product, index) =>
    `${product.name} ${productNames[index]} ${product.campaign}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  if (checkout)
    return (
      <ShopCheckout
        bag={bag}
        onBack={() => setCheckout(false)}
        onRemove={(name) =>
          setBag((current) => current.filter((item) => item !== name))
        }
      />
    );

  return (
    <div className="min-h-screen bg-[var(--hype-bg)] px-4 pb-28 text-[var(--hype-text)] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1400px] pt-12">
        <section className="overflow-hidden rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)]">
          <div className="flex h-32 items-center bg-[var(--hype-soft)] pl-4 sm:pl-8">
            <span className="flex-1 text-center text-lg font-light tracking-wide text-[var(--hype-text)]/70 sm:text-6xl"></span>
            <div
              aria-hidden="true"
              className="h-full w-1/3 shrink-0 bg-[url('/shop/shop-cutout.png')] bg-contain bg-right bg-no-repeat sm:w-1/3"
            />
          </div>
          <div className="px-5 pb-7 sm:px-8">
            <Image
              src="/creators/amara.png"
              alt="Demi Wilkinson"
              width={112}
              height={112}
              className="-mt-12 h-24 w-24 rounded-full border-4 border-[var(--hype-surface)] object-cover sm:h-28 sm:w-28"
            />
            <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--hype-pink2)]">
                  Welcome to my shop
                </p>
                <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
                  Demi Wilkinson&apos;s Store
                </h1>
                <p className="mt-2 text-sm text-[var(--hype-muted)]">
                  Lifestyle finds, wellness essentials, and everyday favourites.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {username === "preview" && (
                  <Link
                    href="/creator/my-store"
                    className="flex items-center gap-2 rounded-lg border border-[var(--hype-line)] px-4 py-3 text-sm hover:border-[var(--hype-pink)]"
                  >
                    <ArrowLeft size={17} /> Back to My Store
                  </Link>
                )}
                <button
                  type="button"
                  disabled={!bag.length}
                  onClick={() => setCheckout(true)}
                  className="flex items-center gap-2 rounded-lg border border-[var(--hype-line)] px-4 py-3 text-sm hover:border-[var(--hype-pink)] disabled:opacity-50"
                >
                  <ShoppingBag size={17} /> Bag{" "}
                  <span className="font-bold text-[var(--hype-pink2)]">
                    {bag.length}
                  </span>{" "}
                  · Checkout
                </button>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--hype-pink2)]">
              Curated for you
            </p>
            <h2 className="mt-2 text-2xl font-bold">Shop all products</h2>
            <p className="mt-2 text-sm text-[var(--hype-muted)]">
              Discover my favourite picks for your everyday.
            </p>
          </div>
          <label className="flex w-full items-center gap-3 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 sm:w-72">
            <Search size={17} className="text-[var(--hype-muted)]" />
            <span className="sr-only">Search products</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products..."
              className="h-11 w-full bg-transparent text-sm outline-none placeholder:text-[var(--hype-muted)]"
            />
          </label>
        </div>

        <section className="mt-6" aria-label="Products">
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {visibleProducts.map((product, visibleIndex) => {
              const index = products.indexOf(product);
              const added = bag.includes(product.name);
              const quantity = quantities[product.name] ?? 1;
              const changeQuantity = (next: number) => {
                const value = Math.max(1, next);
                setQuantities((current) => ({
                  ...current,
                  [product.name]: value,
                }));
                if (added)
                  setBag((current) => [
                    ...current.filter((item) => item !== product.name),
                    ...Array(value).fill(product.name),
                  ]);
              };
              return (
                <article
                  key={product.name}
                  className="flex flex-col overflow-hidden rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)]"
                >
                  <div className="relative aspect-square bg-[var(--hype-surface2)]">
                    <Image
                      src={product.image}
                      loading={visibleIndex === 0 ? "eager" : "lazy"}
                      alt={product.name}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-start gap-3">
                      <span
                        role="img"
                        aria-label={`${product.brand} brand mark`}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--hype-soft)] text-sm font-bold text-[var(--hype-pink2)]"
                      >
                        {product.brandMark}
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold">
                          {productNames[index]}
                        </h3>
                        <p className="mt-1 min-h-8 text-xs text-[var(--hype-muted)]">
                          {product.brand} · {product.campaign}
                        </p>
                      </div>
                    </div>
                    <p className="mt-1 min-h-8 text-md text-[var(--hype-muted)]">
                      {" "}
                      {product.name}{" "}
                    </p>
                    <div className="mt-auto pt-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="mr-auto text-sm font-bold">
                          KSH {product.price}
                        </p>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="text-[var(--hype-muted)]">Qty</span>
                          <div className="flex items-center rounded-md border border-[var(--hype-line)]">
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${productNames[index]}`}
                              disabled={quantity <= 1}
                              onClick={() => changeQuantity(quantity - 1)}
                              className="px-3 py-1.5 disabled:opacity-40"
                            >
                              −
                            </button>
                            <span
                              aria-live="polite"
                              className="min-w-5 text-center"
                            >
                              {quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase quantity of ${productNames[index]}`}
                              onClick={() => changeQuantity(quantity + 1)}
                              className="px-3 py-1.5"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className="pt-4">
                        <button
                          type="button"
                          aria-pressed={added}
                          onClick={() =>
                            setBag(
                              added
                                ? bag.filter((item) => item !== product.name)
                                : [
                                    ...bag,
                                    ...Array(quantity).fill(product.name),
                                  ],
                            )
                          }
                          className={`w-full rounded-md border border-[var(--hype-pink)] px-3 py-2.5 text-xs font-semibold ${added ? "bg-[var(--hype-pink)] text-white" : "text-[var(--hype-pink2)] hover:bg-[var(--hype-soft)]"}`}
                        >
                          {added ? "Remove from bag" : "Add to bag"}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
        {visibleProducts.length === 0 && (
          <p className="py-12 text-center text-sm text-[var(--hype-muted)]">
            No products found.
          </p>
        )}
      </div>
      {bag.length > 0 && (
        <button
          type="button"
          onClick={() => setCheckout(true)}
          className="fixed bottom-5 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-[var(--hype-pink)] px-5 py-3 text-sm font-bold text-white shadow-lg hover:opacity-90 sm:right-8"
        >
          <ShoppingBag size={18} aria-hidden="true" /> Proceed to checkout{" "}
          <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">
            {bag.length}
          </span>
        </button>
      )}
    </div>
  );
}
