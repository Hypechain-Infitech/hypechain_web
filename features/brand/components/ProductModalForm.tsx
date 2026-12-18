"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { campaigns } from "@/features/brand/data/campaings";
import {
  useId,
  type Dispatch,
  type RefObject,
  type SetStateAction,
} from "react";

export type StoreProduct = {
  sku?: string;
  campaign?: string;
  category?: string;
  name: string;
  title: string;
  description: string;
  image: string;
  price: string;
  quantity: number;
  discount: number;
  size: string;
  color: string;
};
export type ProductModalProps = {
  dialogRef: RefObject<HTMLDialogElement | null>;
  editingIndex: number | null;
  image: string;
  setImage: Dispatch<SetStateAction<string>>;
  storeProducts: StoreProduct[];
  setStoreProducts: Dispatch<SetStateAction<StoreProduct[]>>;
  selected: string[];
  setSelected: Dispatch<SetStateAction<string[]>>;
};

export default function ProductModalForm({
  dialogRef,
  editingIndex,
  image,
  setImage,
  storeProducts,
  setStoreProducts,
  selected,
  setSelected,
}: ProductModalProps) {
  const titleId = useId();
  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={(event) => {
        event.currentTarget.querySelector("form")?.reset();
        setImage("");
      }}
      className="m-auto max-h-[95dvh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4 text-[var(--hype-text)] sm:p-5 shadow-xl backdrop:bg-black/70"
    >
      <form
        key={editingIndex ?? "new"}
        onSubmit={(event) => {
          event.preventDefault();
          const form = event.currentTarget;
          const data = new FormData(form);
          const item = {
            campaign: String(data.get("campaign")).trim(),
            category: String(data.get("category")).trim(),
            name: String(data.get("name")).trim(),
            title: String(data.get("name")).trim(),
            description: String(data.get("description")).trim(),
            image,
            price: Number(data.get("price")).toLocaleString(),
            quantity: Number(data.get("quantity")),
            discount: Number(data.get("discount")),
            size: String(data.get("size")),
            color: String(data.get("color")),
          };
          setStoreProducts((current) =>
            editingIndex === null
              ? [...current, item]
              : current.map((product, index) =>
                  index === editingIndex ? item : product,
                ),
          );
          if (
            editingIndex !== null &&
            selected.includes(storeProducts[editingIndex].name)
          )
            setSelected((current) =>
              current.map((name) =>
                name === storeProducts[editingIndex].name ? item.name : name,
              ),
            );
          form.reset();
          dialogRef.current?.close();
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id={titleId} className="text-xl font-bold">
              {editingIndex === null ? "Add product" : "Edit product"}
            </h2>
            <p className="mt-1 text-sm text-[var(--hype-muted)]">
              {editingIndex === null
                ? "Add a new product to your store."
                : "Update your product details."}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={() => dialogRef.current?.close()}
            className="rounded-md p-1 text-[var(--hype-muted)] hover:text-[var(--hype-text)]"
          >
            <X size={20} />
          </button>
        </div>
        <div className="mt-3 grid gap-3 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="space-y-2">
            <label className="block text-sm font-medium">
              Campaign
              <select
                name="campaign"
                defaultValue={editingIndex === null ? "" : storeProducts[editingIndex].campaign ?? ""}
                className="mt-1.5 block w-full rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface)] px-3 py-1.5 outline-none focus:border-[var(--hype-pink)]"
              >
                <option value="">Select a campaign</option>
                {editingIndex !== null && storeProducts[editingIndex].campaign && !campaigns.some((campaign) => campaign.name === storeProducts[editingIndex].campaign) && (
                  <option value={storeProducts[editingIndex].campaign}>{storeProducts[editingIndex].campaign}</option>
                )}
                {campaigns.map((campaign) => (
                  <option key={campaign.id} value={campaign.name}>
                    {campaign.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-medium">
              Category
              <input
                name="category"
                defaultValue={editingIndex === null ? "" : storeProducts[editingIndex].category ?? ""}
                className="mt-1.5 block w-full rounded-md border border-[var(--hype-line)] bg-transparent px-3 py-1.5 outline-none focus:border-[var(--hype-pink)]"
              />
            </label>
            <label className="block text-sm font-medium">
              Product image
              <input
                required={!image}
                type="file"
                accept="image/*"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  setImage("");
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = () => setImage(String(reader.result));
                    reader.readAsDataURL(file);
                  }
                }}
                className="mt-1.5 block w-full rounded-md border border-[var(--hype-line)] p-2 text-sm file:mr-3 file:rounded file:border-0 file:bg-[var(--hype-soft)] file:px-3 file:py-2 file:text-[var(--hype-pink2)]"
              />
            </label>
            {image && (
              <div className="relative h-[min(18dvh,12rem)] overflow-hidden md:h-[min(35dvh,18rem)] rounded-md bg-[var(--hype-surface2)]">
                <Image
                  src={image}
                  alt="Selected product preview"
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 360px"
                  className="object-contain"
                />
              </div>
            )}
          </div>
          <div className="grid grid-cols-2 content-start gap-x-3 gap-y-2">
            <label className="block text-sm font-medium col-span-2">
              Product name
              <input
                required
                name="name"
                defaultValue={
                  editingIndex === null ? "" : storeProducts[editingIndex].title
                }
                className="mt-1.5 block w-full rounded-md border border-[var(--hype-line)] bg-transparent px-3 py-1.5 outline-none focus:border-[var(--hype-pink)]"
              />
            </label>
            <label className="block text-sm font-medium col-span-2">
              Description
              <textarea
                required
                name="description"
                defaultValue={
                  editingIndex === null
                    ? ""
                    : storeProducts[editingIndex].description
                }
                rows={2}
                className="mt-1.5 block w-full rounded-md border border-[var(--hype-line)] bg-transparent px-3 py-1.5 outline-none focus:border-[var(--hype-pink)]"
              />
            </label>
            <label className="block text-sm font-medium">
              Price (KSH)
              <input
                required
                name="price"
                defaultValue={
                  editingIndex === null
                    ? ""
                    : storeProducts[editingIndex].price.replace(/,/g, "")
                }
                type="number"
                min="0"
                step="0.01"
                className="mt-1.5 block w-full rounded-md border border-[var(--hype-line)] bg-transparent px-3 py-1.5 outline-none focus:border-[var(--hype-pink)]"
              />
            </label>
            <label className="block text-sm font-medium">
              Quantity
              <input
                required
                name="quantity"
                type="number"
                min="0"
                step="1"
                defaultValue={
                  editingIndex === null
                    ? 1
                    : storeProducts[editingIndex].quantity
                }
                className="mt-1.5 block w-full rounded-md border border-[var(--hype-line)] bg-transparent px-3 py-1.5 outline-none focus:border-[var(--hype-pink)]"
              />
            </label>
            <label className="block text-sm font-medium">
              Size
              <input
                required
                name="size"
                defaultValue={
                  editingIndex === null ? "" : storeProducts[editingIndex].size
                }
                placeholder="e.g. S, M, L"
                className="mt-1.5 block w-full rounded-md border border-[var(--hype-line)] bg-transparent px-3 py-1.5 outline-none focus:border-[var(--hype-pink)]"
              />
            </label>
            <label className="block text-sm font-medium">
              Colors
              <input
                required
                name="color"
                defaultValue={
                  editingIndex === null ? "" : storeProducts[editingIndex].color
                }
                placeholder="e.g. White, Black, Blue"
                className="mt-1.5 block w-full rounded-md border border-[var(--hype-line)] bg-transparent px-3 py-1.5 outline-none focus:border-[var(--hype-pink)]"
              />
            </label>
            <label className="block text-sm font-medium">
              Discount (%)
              <input
                name="discount"
                type="number"
                min="0"
                max="100"
                step="0.01"
                defaultValue={
                  editingIndex === null
                    ? 0
                    : storeProducts[editingIndex].discount
                }
                className="mt-1.5 block w-full rounded-md border border-[var(--hype-line)] bg-transparent px-3 py-1.5 outline-none focus:border-[var(--hype-pink)]"
              />
            </label>
          </div>
        </div>
        <div className="mt-3 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="rounded-md border border-[var(--hype-line)] px-4 py-2.5 text-sm font-semibold"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!image}
            className="rounded-md bg-[var(--hype-pink)] px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
          >
            {editingIndex === null ? "Add product" : "Save changes"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
