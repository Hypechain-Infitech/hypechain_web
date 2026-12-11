"use client";

import { useRef, useState } from "react";

type Shipment = {
  address: string;
  courier: string;
  tracking: string;
  delivery: string;
};
const fields: { key: keyof Shipment; label: string }[] = [
  { key: "address", label: "Delivery address" },
  { key: "courier", label: "Courier" },
  { key: "tracking", label: "Tracking number" },
  { key: "delivery", label: "Expected delivery" },
];

export default function ShipmentDetailsDialog({
  orderId,
  shipment,
  canEdit,
  onSave,
}: {
  orderId: string;
  shipment: Shipment;
  canEdit: boolean;
  onSave: (shipment: Shipment) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [editing, setEditing] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setEditing(false);
          dialogRef.current?.showModal();
        }}
        className="mt-3 w-full rounded-md border border-[var(--hype-pink)] px-4 py-2.5 text-xs font-semibold hover:bg-[var(--hype-soft)]"
      >
        View shipment details
        <span className="sr-only"> for order {orderId}</span>
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={`shipment-title-${orderId}`}
        onClose={() => setEditing(false)}
        className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 text-[var(--hype-text)] shadow-2xl backdrop:bg-black/60"
      >
        <h2 id={`shipment-title-${orderId}`} className="text-xl font-semibold">
          Shipment details
        </h2>
        <p className="mt-1 text-sm text-[var(--hype-muted)]">Order {orderId}</p>
        {editing && canEdit ? (
          <form
            className="mt-5 space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              onSave({
                address: String(data.get("address") ?? "").trim(),
                courier: String(data.get("courier") ?? "").trim(),
                tracking: String(data.get("tracking") ?? "").trim(),
                delivery: String(data.get("delivery") ?? "").trim(),
              });
              setEditing(false);
            }}
          >
            {fields.map(({ key, label }) => (
              <label key={key} className="block text-xs font-semibold">
                {label}
                <input
                  name={key}
                  defaultValue={shipment[key]}
                  required={key === "address"}
                  className="mt-1.5 block w-full rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface)] px-3 py-2.5 text-sm font-normal outline-none focus:border-[var(--hype-pink)]"
                />
              </label>
            ))}
            <p className="text-xs text-[var(--hype-muted)]">
              Changes are available during this session.
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="flex-1 rounded-md border border-[var(--hype-line)] px-4 py-2.5 text-sm font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 rounded-md bg-[var(--hype-pink)] px-4 py-2.5 text-sm font-semibold text-white"
              >
                Save details
              </button>
            </div>
          </form>
        ) : (
          <>
            <dl className="mt-5 space-y-4 text-sm">
              {fields.map(({ key, label }) => (
                <div key={key}>
                  <dt className="text-xs text-[var(--hype-muted)]">{label}</dt>
                  <dd className="mt-1 break-words">
                    {shipment[key] || "Not available"}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-xs text-[var(--hype-muted)]">
              Shipment changes are available during this session.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="flex-1 rounded-md border border-[var(--hype-line)] px-4 py-2.5 text-sm font-semibold"
              >
                Close
              </button>
              {canEdit && (
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  className="flex-1 rounded-md bg-[var(--hype-pink)] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  Edit details
                </button>
              )}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
