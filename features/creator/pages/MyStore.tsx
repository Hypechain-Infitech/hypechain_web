"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, Copy, Search, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import {
  products,
  productNames,
  storeCreator,
} from "@/features/creator/data/store";
import CancelConfirmation from "@/states/confirmation/CancelConfirmation";
import Confirmation from "@/states/confirmation/Confirmation";

// const badges = [
//   ["Verified Safaricom Reseller", "bg-amber-50 text-amber-600"],
//   ["Verified Samsung Reseller", "bg-emerald-50 text-emerald-700"],
//   ["Verified Vivo Reseller", "bg-pink-50 text-pink-600"],
//   ["Verified Vivo Reseller", "bg-indigo-50 text-indigo-700"],
//   ["Verified Samsung Reseller", "bg-red-50 text-red-600"],
//   ["Verified Vivo Reseller", "bg-sky-50 text-sky-700"],
// ];

export default function MyStore() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [selectedOnly, setSelectedOnly] = useState(false);
  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) &&
      (!selectedOnly || selected.includes(product.name)),
  );

  async function copyStoreLink() {
    try {
      const shareUrl = `${window.location.origin}/shop/${encodeURIComponent(storeCreator.username)}`;
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="min-h-screen border-t-[7px] border-[var(--hype-pink)] bg-[var(--hype-bg)] px-4 pb-12 pt-7 text-[var(--hype-text)] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <Image
            src="/creators/amara.png"
            alt="Demi Wilkinson"
            width={112}
            height={112}
            className="h-24 w-24 shrink-0 rounded-full object-cover sm:h-28 sm:w-28"
          />
          <div className="min-w-0 flex-1 pt-1">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h1 className="text-lg font-bold tracking-tight">
                  Demi Wilkinson
                </h1>
                <p className="mt-1 text-xs text-[var(--hype-muted)]">
                  Lifestyle Content Creator QlouTuber | Face of Hidesign Maasai
                  Col YTanguany
                </p>
              </div>
              {/* <button
                type="button"
                className="rounded-md bg-[var(--hype-soft)] px-4 py-3 text-xs font-semibold text-[var(--hype-pink2)]"
              >
                Request More Reseller Badges
              </button> */}
            </div>
            {/* <div className="mt-3 flex flex-wrap items-center gap-2">
              {badges
                .slice(0, showAllBadges ? badges.length : 4)
                .map(([label, color], index) => (
                  <span
                    key={`${label}-${index}`}
                    className={`rounded-full px-2 py-1 text-[10px] font-medium ${color}`}
                  >
                    ? {label}
                  </span>
                ))}
              <button
                type="button"
                onClick={() => setShowAllBadges(!showAllBadges)}
                className="text-[11px] font-bold text-[var(--hype-pink2)]"
              >
                {showAllBadges ? "View Less" : "View More"}
              </button>
            </div> */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <Link
                href="/shop/preview"
                className="rounded-md bg-[var(--hype-surface2)] px-4 py-3 text-xs font-bold text-[var(--hype-text)]"
              >
                Preview My Store
              </Link>
              <button
                type="button"
                onClick={copyStoreLink}
                className="flex items-center gap-2 rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-3 text-xs font-semibold text-[var(--hype-text)] sm:ml-auto"
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? "Copied!" : "Copy Store Link"}
              </button>
            </div>
          </div>
        </header>

        <section className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-md bg-[var(--hype-pink)] px-5 py-5 text-white">
          <p className="text-xs font-semibold">
            Share your e-shop products automatically to your social media shops.
          </p>
          <Link
            href="/creator/profile/linked-accounts"
            className="rounded-md bg-white px-5 py-3 text-xs font-bold text-[#890d4b]"
          >
            Connect and automate
          </Link>
        </section>

        <div className="mt-6 flex gap-2">
          <label className="flex min-w-0 flex-1 items-center gap-3 rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 text-[#9ca0a8]">
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">Search products</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products..."
              className="h-11 w-full bg-transparent text-sm text-[var(--hype-text)] outline-none placeholder:text-[#b6b7bc]"
            />
          </label>
          <button
            type="button"
            aria-pressed={selectedOnly}
            onClick={() => setSelectedOnly(!selectedOnly)}
            className={`flex items-center gap-2 rounded-md border px-4 text-xs ${selectedOnly ? "border-[var(--hype-pink)] text-[var(--hype-pink2)]" : "border-[var(--hype-line)] bg-[var(--hype-surface)] text-[var(--hype-muted)]"}`}
          >
            Filter <SlidersHorizontal size={16} />
          </button>
        </div>
        {selectedOnly && (
          <p className="mt-2 text-xs text-[var(--hype-pink2)]">
            Showing selected products
          </p>
        )}

        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product, visibleIndex) => {
            const isSelected = selected.includes(product.name);
            return (
              <article
                key={product.name}
                className="overflow-hidden rounded-sm bg-[var(--hype-surface)] p-1.5"
              >
                <div className="relative aspect-[2/1] overflow-hidden bg-[var(--hype-surface2)]">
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
                <div className="px-1 pb-1 pt-3">
                  <h2 className="text-xs font-bold text-[var(--hype-text)]">
                    {productNames[products.indexOf(product)]}
                  </h2>
                  <p className="mt-1 min-h-8 text-[11px] text-[var(--hype-muted)]">
                    {product.name}
                  </p>
                  <div className="mt-2 flex items-start justify-between gap-2">
                    <p className="shrink-0 text-xs font-bold">
                      KSH {product.price}
                    </p>
                    <p className="text-right text-[10px] text-[var(--hype-muted)]">
                      <span>Qty: 1</span>
                    </p>
                  </div>
                    {isSelected ? (
                      <CancelConfirmation
                        title="Remove product from shop?"
                        description={`Remove ${product.name} from your shop?`}
                        triggerLabel="Selected"
                        confirmLabel="Remove product"
                        onConfirm={() =>
                          setSelected((current) =>
                            current.filter((name) => name !== product.name),
                          )
                        }
                        triggerClassName="mt-3 w-full rounded-sm border border-[var(--hype-pink)] bg-[var(--hype-pink)] py-1.5 text-[10px] font-medium text-white"
                      />
                    ) : (
                      <Confirmation
                        title="Add product to shop?"
                        description={`Add ${product.name} to your shop? Customers will be able to view and purchase it once added.`}
                        triggerLabel="Select"
                        confirmLabel="Add product"
                        triggerClassName="mt-3 w-full rounded-sm border border-[var(--hype-pink)] py-1.5 text-[10px] font-medium text-[var(--hype-pink2)] hover:bg-[var(--hype-soft)]"
                        onConfirm={() =>
                          setSelected((current) =>
                            current.includes(product.name)
                              ? current
                              : [...current, product.name],
                          )
                        }
                      />
                    )}
                </div>
              </article>
            );
          })}
        </div>
        {filteredProducts.length === 0 && (
          <p className="py-12 text-center text-sm text-[var(--hype-muted)]">
            No products found.
          </p>
        )}
      </div>
    </div>
  );
}
