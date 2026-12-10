"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useRef, useState } from "react";
import AddProductModal from "@/features/brand/components/AddProductModal";
import type { StoreProduct } from "@/features/brand/components/ProductModalForm";
import { brandProfile } from "@/features/brand/data/profile";

const tabs = ["products", "orders", "inventory"] as const;
type Tab = (typeof tabs)[number];

export default function BrandMyStoreEmptyPage() {
  const [activeTab, setActiveTab] = useState<Tab>("products");
  const [products, setProducts] = useState<StoreProduct[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [image, setImage] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <main className="min-h-screen border-t-[7px] border-[var(--hype-pink)] bg-[var(--hype-bg)] px-4 pb-12 pt-7 text-[var(--hype-text)] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <div
            aria-hidden="true"
            className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-[var(--hype-soft)] text-3xl font-bold text-[var(--hype-pink2)] sm:h-28 sm:w-28"
          >
            {brandProfile.name.charAt(0)}
          </div>
          <div className="min-w-0 flex-1 pt-1">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h1 className="text-lg font-bold tracking-tight">
                  {brandProfile.name}
                </h1>
                <p className="mt-1 text-xs text-[var(--hype-muted)]">
                  {brandProfile.industry} | {brandProfile.tagline}
                </p>
              </div>
              <Link
                href="/brand/store"
                className="inline-flex items-center gap-2 rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-2.5 text-xs font-semibold hover:border-[var(--hype-pink)]"
              >
                <ArrowLeft size={15} aria-hidden="true" /> Back to Store
              </Link>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setImage("");
                  dialogRef.current?.showModal();
                }}
                className="rounded-md bg-[var(--hype-soft)] px-4 py-3 text-xs font-bold text-[var(--hype-pink2)]"
              >
                Add Products
              </button>
              <Link
                href="/shop/brand-empty-preview"
                className="rounded-md bg-[var(--hype-surface2)] px-4 py-3 text-xs font-bold"
              >
                Preview My Store
              </Link>
            </div>
          </div>
        </header>

        <div
          role="tablist"
          aria-label="Store sections"
          className="mt-7 flex gap-6 border-b border-[var(--hype-line)]"
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              id={`${tab}-tab`}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              aria-controls="store-panel"
              tabIndex={activeTab === tab ? 0 : -1}
              onClick={() => setActiveTab(tab)}
              onKeyDown={(event) => {
                if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                  event.preventDefault();
                  const next =
                    tabs[
                      (tabs.indexOf(tab) +
                        (event.key === "ArrowRight" ? 1 : -1) +
                        tabs.length) %
                        tabs.length
                    ];
                  setActiveTab(next);
                  document.getElementById(`${next}-tab`)?.focus();
                }
              }}
              className={`border-b-2 px-1 pb-3 text-sm font-semibold capitalize ${activeTab === tab ? "border-[var(--hype-pink)] text-[var(--hype-pink2)]" : "border-transparent text-[var(--hype-muted)] hover:text-[var(--hype-text)]"}`}
            >
              {tab}
            </button>
          ))}
        </div>

        <section
          id="store-panel"
          role="tabpanel"
          aria-labelledby={`${activeTab}-tab`}
          className="mt-6"
        >
          {activeTab !== "orders" && products.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product, index) => (
                <article
                  key={`${product.name}-${index}`}
                  className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4"
                >
                  <h2 className="font-semibold">{product.title}</h2>
                  <p className="mt-2 text-sm text-[var(--hype-muted)]">
                    KSh {product.price} · Quantity: {product.quantity}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-5 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 sm:p-8 lg:min-h-[300px] lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <h2 className="text-xl font-semibold">
                  {activeTab === "products"
                    ? "Your store is ready for its first products."
                    : activeTab === "orders"
                      ? "No orders yet."
                      : "No inventory yet."}
                </h2>
                <p className="mt-3 text-sm leading-6 text-[var(--hype-muted)]">
                  {activeTab === "products"
                    ? "Add your first product to start building your store."
                    : activeTab === "orders"
                      ? "New customer orders will appear here."
                      : "Add products to see their available quantities here."}
                </p>
                {activeTab !== "orders" && (
                  <button
                    type="button"
                    onClick={() => {
                      setImage("");
                      dialogRef.current?.showModal();
                    }}
                    className="mt-6 rounded-lg bg-[var(--hype-pink)] px-5 py-3 text-sm font-semibold text-white hover:opacity-90"
                  >
                    Add product
                  </button>
                )}
              </div>
              <Image
                src="/shop/shopping-cart-boxes.png"
                alt=""
                width={320}
                height={213}
                sizes="(max-width: 1023px) 240px, 320px"
                className="mx-auto h-auto w-full max-w-60 object-contain lg:mx-0 lg:max-w-[40%] lg:shrink-0"
              />
            </div>
          )}
          {products.length > 0 && (
            <p className="mt-4 text-xs text-[var(--hype-muted)]">
              Products added here are temporary preview data.
            </p>
          )}
        </section>
      </div>
      <AddProductModal
        dialogRef={dialogRef}
        image={image}
        setImage={setImage}
        storeProducts={products}
        setStoreProducts={setProducts}
        selected={selected}
        setSelected={setSelected}
      />
    </main>
  );
}
