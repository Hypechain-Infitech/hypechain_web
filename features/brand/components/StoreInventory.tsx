"use client";

import Image from "next/image";
import { useState } from "react";
import { Search } from "lucide-react";
import type { StoreProduct } from "./ProductModalForm";

const fieldClass =
  "mt-1.5 block w-full rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface)] px-3 py-2.5 text-sm font-normal text-[var(--hype-text)] outline-none focus:border-[var(--hype-pink)]";

type Adjustment = { type: string; notes: string; quantity: number };

export default function StoreInventory({
  products,
  onUpdateQuantity,
}: {
  products: StoreProduct[];
  onUpdateQuantity: (index: number, quantity: number) => void;
}) {
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [adjustments, setAdjustments] = useState<Record<number, Adjustment>>(
    {},
  );
  const visible = products
    .map((product, index) => ({ product, index }))
    .filter(({ product }) =>
      `${product.title} ${product.description} ${product.sku ?? ""}`
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
    );
  const selected = selectedIndex === null ? undefined : products[selectedIndex];

  return (
    <section
      aria-label="Product inventory"
      className="mt-6 grid items-start gap-5 lg:grid-cols-2"
    >
      <div className="min-w-0 space-y-3">
        <label className="flex items-center gap-3 rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4">
          <Search
            size={18}
            aria-hidden="true"
            className="text-[var(--hype-muted)]"
          />
          <span className="sr-only">Search inventory</span>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search inventory..."
            className="h-11 w-full bg-transparent text-sm outline-none placeholder:text-[var(--hype-muted)]"
          />
        </label>
        <div className="space-y-3">
          {visible.map(({ product, index }) => (
            <button
              key={index}
              type="button"
              aria-pressed={selectedIndex === index}
              onClick={() => setSelectedIndex(index)}
              className={`flex w-full items-center gap-3 rounded-lg border bg-[var(--hype-surface)] p-3 text-left ${selectedIndex === index ? "border-[var(--hype-pink)]" : "border-[var(--hype-line)] hover:border-[var(--hype-pink)]"}`}
            >
              <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md bg-[var(--hype-surface2)]">
                <Image
                  src={product.image}
                  alt=""
                  fill
                  unoptimized
                  sizes="64px"
                  className="object-cover"
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold">
                  {product.title}
                </span>
                <span className="mt-1 block text-xs text-[var(--hype-muted)]">
                  SKU: {product.sku || "Not available"}
                </span>
                <span className="mt-1 block text-xs text-[var(--hype-muted)]">
                  Quantity: {product.quantity}
                </span>
              </span>
              <span
                className={`shrink-0 rounded-full px-2 py-1 text-xs font-semibold ${product.quantity > 0 ? "bg-[var(--hype-green-soft)] text-[var(--hype-green)]" : "bg-red-100 text-red-700"}`}
              >
                {product.quantity > 0 ? "In stock" : "Out of stock"}
              </span>
            </button>
          ))}
          {visible.length === 0 && (
            <p className="py-10 text-center text-sm text-[var(--hype-muted)]">
              No products found.
            </p>
          )}
        </div>
      </div>
      <div className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5 sm:p-6">
        <h2 className="text-base font-bold">Edit quantity</h2>
        {!selected || selectedIndex === null ? (
          <p className="mt-4 text-sm text-[var(--hype-muted)]">
            Select a product to update its inventory.
          </p>
        ) : (
          <form
            key={selectedIndex}
            className="mt-5 grid gap-4 sm:grid-cols-2"
            onSubmit={(event) => {
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              const quantity = Number(data.get("new_qty"));
              if (!Number.isInteger(quantity) || quantity < 0) return;
              onUpdateQuantity(selectedIndex, quantity);
              setAdjustments((current) => ({
                ...current,
                [selectedIndex]: {
                  type: String(data.get("adjustment_type")),
                  notes: String(data.get("notes")).trim(),
                  quantity,
                },
              }));
            }}
          >
            <div className="text-xs font-semibold sm:col-span-2">
              Item ID / SKU
              <p className="mt-1.5 rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface2)] px-3 py-2.5 text-sm font-normal text-[var(--hype-muted)]">
                {selected.sku || "Not available"}
              </p>
            </div>
            <div className="text-xs font-semibold sm:col-span-2">
              Item name
              <p className="mt-1.5 rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface2)] px-3 py-2.5 text-sm font-normal text-[var(--hype-muted)]">
                {selected.title}
              </p>
            </div>
            <div className="text-xs font-semibold">
              Current quantity
              <p className="mt-1.5 rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface2)] px-3 py-2.5 text-sm font-normal text-[var(--hype-muted)]">
                {selected.quantity}
              </p>
            </div>
            <label className="text-xs font-semibold">
              New quantity
              <input
                className={fieldClass}
                name="new_qty"
                type="number"
                min="0"
                step="1"
                required
                defaultValue={selected.quantity}
              />
            </label>
            <label className="text-xs font-semibold sm:col-span-2">
              Adjustment type
              <select
                className={fieldClass}
                name="adjustment_type"
                defaultValue="correction"
              >
                <option value="stock_in">Stock In</option>
                <option value="stock_out">Stock Out</option>
                <option value="correction">Count Correction</option>
              </select>
            </label>
            <label className="text-xs font-semibold sm:col-span-2">
              Notes
              <input className={fieldClass} name="notes" type="text" />
            </label>
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="w-full rounded-md bg-[var(--hype-pink)] px-4 py-2.5 text-sm font-semibold text-white"
              >
                Save Quantity
              </button>
            </div>
            {adjustments[selectedIndex] && (
              <p
                role="status"
                className="text-xs text-[var(--hype-green)] sm:col-span-2"
              >
                Quantity saved for this session.
              </p>
            )}
          </form>
        )}
        <p className="mt-4 text-xs text-[var(--hype-muted)]">
          Inventory changes are available during this session.
        </p>
      </div>
    </section>
  );
}
