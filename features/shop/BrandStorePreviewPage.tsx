

"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { useState } from "react";
import { products, productNames, storeCreator } from "@/features/creator/data/store";
import { brandProfile } from "@/features/brand/data/profile";
import { initialStoreProducts } from "@/features/brand/data/store";

export default function BrandStorePreviewPage() {
  const [search, setSearch] = useState("");
  const visibleProducts = products.filter((product, index) =>
    `${product.name} ${productNames[index]} ${product.campaign}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-[var(--hype-bg)] px-4 pb-16 text-[var(--hype-text)] sm:px-8 lg:px-12">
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
            <div aria-hidden="true" className="relative -mt-12 flex h-24 w-24 items-center justify-center rounded-full border-4 border-[var(--hype-surface)] bg-[var(--hype-soft)] text-3xl font-bold text-[var(--hype-pink2)] sm:h-28 sm:w-28">
              {brandProfile.name.charAt(0)}
            </div>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--hype-pink2)]">
                  Welcome to my shop
                </p>
                <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
                  {brandProfile.name}&apos;s Store
                </h1>
                <p className="mt-2 text-sm text-[var(--hype-muted)]">
                  {brandProfile.tagline}
                </p>
              </div>
              <Link href="/brand/store" className="flex items-center gap-2 rounded-lg border border-[var(--hype-line)] px-4 py-3 text-sm hover:border-[var(--hype-pink)]">
                <ArrowLeft size={17} aria-hidden="true" /> Back to Store
              </Link>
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
            const storeProduct = initialStoreProducts[index];
            const discountedPrice = Number(storeProduct.price.replace(/,/g, "")) * (1 - storeProduct.discount / 100);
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
                  {storeProduct.discount > 0 && <span className="absolute right-3 top-3 rounded-full bg-red-600 px-2.5 py-1 text-xs font-bold text-white">{storeProduct.discount}% off</span>}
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
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-baseline gap-2">
                        {storeProduct.discount > 0 ? <><span className="text-xs text-[var(--hype-muted)] line-through"><span className="sr-only">Original price </span>KSH {product.price}</span><span className="text-sm font-bold"><span className="sr-only">Discounted price </span>KSH {discountedPrice.toLocaleString("en-KE", { maximumFractionDigits: 2 })}</span></> : <span className="text-sm font-bold">KSH {product.price}</span>}
                      </div>
                      <p className="text-xs text-[var(--hype-muted)]">Qty: {storeProduct.quantity}</p>
                    </div>
                    <p className="mt-4 text-md font-semibold text-[var(--hype-pink2)]">@{storeCreator.username}</p>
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
    </div>
  );
}
