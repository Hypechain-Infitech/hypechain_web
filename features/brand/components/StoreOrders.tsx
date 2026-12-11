"use client";

import { useState } from "react";
import {
  initialStoreOrders,
  orderStages as stages,
} from "@/features/brand/data/store";
import { Check, ReceiptText, Search, Smartphone } from "lucide-react";
import ShipmentDetailsDialog from "./ShipmentDetailsDialog";

export default function StoreOrders() {
  const [orders, setOrders] = useState(initialStoreOrders);
  const [editingOrder, setEditingOrder] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const query = search.trim().toLowerCase();
  const visibleOrders = orders.filter(
    (order) =>
      (status === "all" || order.stage === Number(status)) &&
      [order.id, order.customer, order.phone, order.paymentReference].some(
        (value) => value.toLowerCase().includes(query),
      ),
  );
  return (
    <section aria-label="Store orders" className="mt-6 space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="flex min-w-0 flex-1 items-center gap-3 rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4">
          <Search
            size={18}
            aria-hidden="true"
            className="text-[var(--hype-muted)]"
          />
          <span className="sr-only">Search orders</span>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by order, customer, phone or payment reference..."
            className="h-11 w-full bg-transparent text-sm outline-none placeholder:text-[var(--hype-muted)]"
          />
        </label>
        <label className="sr-only" htmlFor="order-status-filter">
          Filter by order status
        </label>
        <select
          id="order-status-filter"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="h-11 rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 text-sm text-[var(--hype-text)]"
        >
          <option value="all">All statuses</option>
          {stages.map((stage, index) => (
            <option key={stage.name} value={index}>
              {stage.name}
            </option>
          ))}
        </select>
      </div>
      {visibleOrders.map((order) => (
        <article
          key={order.id}
          className="grid gap-6 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5 shadow-sm sm:p-6 lg:grid-cols-[minmax(0,2fr)_minmax(220px,1fr)]"
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold">{order.customer}</h2>
                <p className="mt-1 text-sm text-[var(--hype-muted)]">
                  {order.phone}
                </p>
                <p className="mt-1 text-sm text-[var(--hype-muted)]">
                  Order: {order.id} · Payment ref: {order.paymentReference}
                </p>
              </div>
              <span className="rounded-full bg-[var(--hype-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--hype-pink2)]">
                {stages[order.stage].name}
              </span>
            </div>
            <div className="mt-6 flex items-center justify-between gap-4 text-sm font-semibold">
              <h3>Order progress</h3>
              <span>
                {Math.round(((order.stage + 1) / stages.length) * 100)}%
              </span>
            </div>
            <div
              className="mt-2 h-2 overflow-hidden rounded-full bg-[var(--hype-surface2)]"
              role="progressbar"
              aria-label={`Order ${order.id} progress`}
              aria-valuemin={0}
              aria-valuemax={4}
              aria-valuenow={order.stage + 1}
              aria-valuetext={stages[order.stage].name}
            >
              <div
                className="h-full rounded-full bg-[var(--hype-pink)]"
                style={{
                  width: `${((order.stage + 1) / stages.length) * 100}%`,
                }}
              />
            </div>
            <ol className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stages.map((stage, index) => (
                <li
                  key={stage.name}
                  aria-current={index === order.stage ? "step" : undefined}
                  className="min-w-0"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${index <= order.stage ? "bg-[var(--hype-pink)] text-white" : "bg-[var(--hype-surface2)] text-[var(--hype-muted)]"}`}
                    >
                      {index < order.stage ? (
                        <Check size={14} aria-hidden="true" />
                      ) : (
                        index + 1
                      )}
                    </span>
                    <span className="text-xs font-semibold">{stage.name}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <aside className="self-start">
            <div className="rounded-xl bg-[var(--hype-surface2)] p-5">
              <p className="flex items-center gap-2 text-sm text-[var(--hype-muted)]">
                <ReceiptText size={18} aria-hidden="true" /> Order amount
              </p>
              <p className="mt-3 text-2xl font-bold">{order.amount}</p>
              <p className="mt-1 text-xs text-[var(--hype-muted)]">
                Order total
              </p>
            </div>
            <p className="mt-4 flex items-center gap-2 text-sm text-[var(--hype-muted)]">
              <Smartphone size={18} aria-hidden="true" />
              <span className="sr-only">Payment method: </span>
              {order.paymentMethod}
            </p>
            {order.stage === 3 ? null : editingOrder === order.id ? (
              <form
                className="mt-4 space-y-3"
                onSubmit={(event) => {
                  event.preventDefault();
                  const stage = Number(
                    new FormData(event.currentTarget).get("status"),
                  );
                  setOrders((current) =>
                    current.map((item) =>
                      item.id === order.id ? { ...item, stage } : item,
                    ),
                  );
                  setEditingOrder(null);
                }}
              >
                <label className="block text-xs font-semibold">
                  Order status
                  <select
                    name="status"
                    defaultValue={order.stage}
                    className="mt-1.5 block w-full rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface)] px-3 py-2 text-sm"
                  >
                    {stages.map((stage, index) => (
                      <option key={stage.name} value={index}>
                        {stage.name}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 rounded-md bg-[var(--hype-pink)] px-3 py-2 text-xs font-semibold text-white"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingOrder(null)}
                    className="flex-1 rounded-md border border-[var(--hype-line)] px-3 py-2 text-xs font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setEditingOrder(order.id)}
                className="mt-4 w-full rounded-md bg-[var(--hype-pink)] px-4 py-2.5 text-xs font-semibold text-white hover:opacity-90"
              >
                Change status
                <span className="sr-only"> for order {order.id}</span>
              </button>
            )}
            <ShipmentDetailsDialog
              orderId={order.id}
              shipment={order}
              canEdit={order.stage < 2}
              onSave={(shipment) =>
                setOrders((current) =>
                  current.map((item) =>
                    item.id === order.id ? { ...item, ...shipment } : item,
                  ),
                )
              }
            />
          </aside>
        </article>
      ))}
      {visibleOrders.length === 0 && (
        <p className="py-10 text-center text-sm text-[var(--hype-muted)]">
          No orders found.
        </p>
      )}
      <p className="text-xs text-[var(--hype-muted)]">
        Sample orders for preview.
      </p>
    </section>
  );
}
