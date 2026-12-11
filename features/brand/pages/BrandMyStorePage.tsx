"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Search, SlidersHorizontal } from "lucide-react";
import { useRef, useState } from "react";
import StoreInventory from "@/features/brand/components/StoreInventory";
import StoreOrders from "@/features/brand/components/StoreOrders";
import AddProductModal from "@/features/brand/components/AddProductModal";
import EditProductModal from "@/features/brand/components/EditProductModal";
import { brandProfile } from "@/features/brand/data/profile";
import { initialStoreProducts } from "@/features/brand/data/store";
import Confirmation from "@/states/confirmation/Confirmation";
import CancelConfirmation from "@/states/confirmation/CancelConfirmation";

// const badges = [
//   ["Verified Safaricom Reseller", "bg-amber-50 text-amber-600"],
//   ["Verified Samsung Reseller", "bg-emerald-50 text-emerald-700"],
//   ["Verified Vivo Reseller", "bg-pink-50 text-pink-600"],
//   ["Verified Vivo Reseller", "bg-indigo-50 text-indigo-700"],
//   ["Verified Samsung Reseller", "bg-red-50 text-red-600"],
//   ["Verified Vivo Reseller", "bg-sky-50 text-sky-700"],
// ];

export default function BrandMyStorePage() {
  const searchParams = useSearchParams();
  const addDialogRef = useRef<HTMLDialogElement>(null);
  const editDialogRef = useRef<HTMLDialogElement>(null);
  const [storeProducts, setStoreProducts] = useState(() =>
    initialStoreProducts.map((product) => ({ ...product })),
  );
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [image, setImage] = useState("");
  const [activeTab, setActiveTab] = useState<
    "products" | "orders" | "inventory"
  >(() => (searchParams.get("tab") === "orders" ? "orders" : "products"));
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [selectedOnly, setSelectedOnly] = useState(false);
  const filteredProducts = storeProducts.filter(
    (product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) &&
      (!selectedOnly || selected.includes(product.name)),
  );

  return (
    <div className="min-h-screen border-t-[7px] border-[var(--hype-pink)] bg-[var(--hype-bg)] px-4 pb-12 pt-7 text-[var(--hype-text)] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <div
            aria-hidden="true"
            className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-[var(--hype-soft)] text-3xl font-bold text-[var(--hype-pink2)] sm:h-28 sm:w-28"
          >
            {brandProfile.name.charAt(0)}
          </div>
          <div className="min-w-0 flex-1 pt-1">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-baseline gap-2 sm:block">
                <h1 className="shrink-0 text-lg font-bold tracking-tight">
                  {brandProfile.name}
                </h1>
                <p className="min-w-0 whitespace-nowrap text-[10px] text-[var(--hype-muted)] sm:mt-1 sm:whitespace-normal sm:text-xs">
                  {brandProfile.industry} | {brandProfile.tagline}
                </p>
              </div>
              <Link
                href="/brand/store"
                className="hidden shrink-0 items-center gap-2 rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--hype-text)] hover:border-[var(--hype-pink)] sm:inline-flex"
              >
                <ArrowLeft size={15} aria-hidden="true" /> Back to Store
              </Link>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setEditingIndex(null);
                  setImage("");
                  addDialogRef.current?.showModal();
                }}
                className="rounded-md bg-[var(--hype-soft)] px-4 py-3 text-xs font-bold text-[var(--hype-pink2)]"
              >
                Add Products
              </button>
              <Link
                href={`/shop/preview/${encodeURIComponent(brandProfile.slug)}`}
                className="rounded-md bg-[var(--hype-surface2)] px-4 py-3 text-xs font-bold text-[var(--hype-text)]"
              >
                Preview My Store
              </Link>
            </div>
            <Link
              href="/brand/store"
              className="mt-3 inline-flex items-center gap-2 rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface)] px-3 py-2.5 text-xs font-semibold text-[var(--hype-text)] hover:border-[var(--hype-pink)] sm:hidden"
            >
              <ArrowLeft size={15} aria-hidden="true" /> Back to Store
            </Link>
          </div>
        </header>

        <div
          role="tablist"
          aria-label="Store sections"
          className="mt-7 flex gap-6 border-b border-[var(--hype-line)]"
        >
          {(["products", "orders", "inventory"] as const).map((tab) => (
            <button
              key={tab}
              id={`${tab}-tab`}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              aria-controls={`${tab}-panel`}
              tabIndex={activeTab === tab ? 0 : -1}
              onClick={() => setActiveTab(tab)}
              onKeyDown={(event) => {
                if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                  event.preventDefault();
                  const tabs = ["products", "orders", "inventory"] as const;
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
              className={`border-b-2 px-1 pb-3 text-sm font-semibold ${activeTab === tab ? "border-[var(--hype-pink)] text-[var(--hype-pink2)]" : "border-transparent text-[var(--hype-muted)] hover:text-[var(--hype-text)]"}`}
            >
              {tab === "products"
                ? "Products"
                : tab === "orders"
                  ? "Orders"
                  : "Inventory"}
            </button>
          ))}
        </div>
        <div
          id="products-panel"
          role="tabpanel"
          aria-labelledby="products-tab"
          hidden={activeTab !== "products"}
        >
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
                    {product.discount > 0 && (
                      <span className="absolute left-2 top-2 rounded-full bg-red-600 px-2.5 py-1 text-xs font-bold text-white">
                        {product.discount}% off
                      </span>
                    )}
                  </div>
                  <div className="px-1 pb-1 pt-3">
                    <h2 className="text-xs font-bold text-[var(--hype-text)]">
                      {product.title}
                    </h2>
                    <p className="mt-1 min-h-8 text-[11px] text-[var(--hype-muted)]">
                      {product.description}
                    </p>
                    <div className="mt-2 flex items-start justify-between gap-2">
                      <p className="shrink-0 text-xs font-bold">
                        KSH {product.price}
                      </p>
                      <p className="text-right text-[10px] text-[var(--hype-muted)]">
                        <span>Qty: {product.quantity}</span>
                      </p>
                    </div>
                    {(product.size || product.color) && (
                      <p className="mt-1 text-[10px] text-[var(--hype-muted)]">
                        {[
                          product.size && `Size: ${product.size}`,
                          product.color && `Color: ${product.color}`,
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setEditingIndex(storeProducts.indexOf(product));
                        setImage(product.image);
                        editDialogRef.current?.showModal();
                      }}
                      className="mt-3 w-full rounded-sm border border-[var(--hype-line)] py-1.5 text-[10px] font-medium hover:bg-[var(--hype-soft)]"
                    >
                      Edit product
                      <span className="sr-only"> {product.title}</span>
                    </button>
                    {isSelected ? (
                      <CancelConfirmation
                        title="Remove product from shop?"
                        description={`Remove ${product.title} from your selection? This change only applies on this page and is not saved to your shop.`}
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
                        description={`Add ${product.title} to your shop? Customers will be able to view and purchase it once added.`}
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
        <div
          id="orders-panel"
          role="tabpanel"
          aria-labelledby="orders-tab"
          hidden={activeTab !== "orders"}
        >
          <StoreOrders />
        </div>
        <div
          id="inventory-panel"
          role="tabpanel"
          aria-labelledby="inventory-tab"
          hidden={activeTab !== "inventory"}
        >
          <StoreInventory
            products={storeProducts}
            onUpdateQuantity={(index, quantity) =>
              setStoreProducts((current) =>
                current.map((product, productIndex) =>
                  productIndex === index ? { ...product, quantity } : product,
                ),
              )
            }
          />
        </div>
      </div>
      <AddProductModal
        dialogRef={addDialogRef}
        image={image}
        setImage={setImage}
        storeProducts={storeProducts}
        setStoreProducts={setStoreProducts}
        selected={selected}
        setSelected={setSelected}
      />
      <EditProductModal
        dialogRef={editDialogRef}
        editingIndex={editingIndex}
        image={image}
        setImage={setImage}
        storeProducts={storeProducts}
        setStoreProducts={setStoreProducts}
        selected={selected}
        setSelected={setSelected}
      />
    </div>
  );
}
