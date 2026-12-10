"use client";

import Link from "next/link";
import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { storeCreator } from "@/features/creator/data/store";

export default function MyStoreEmptyPage() {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  async function copyStoreLink() {
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}/shop/${encodeURIComponent(storeCreator.username)}`,
      );
      setCopied(true);
      setCopyError(false);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopyError(true);
    }
  }

  return (
    <main className="min-h-screen border-t-[7px] border-[var(--hype-pink)] bg-[var(--hype-bg)] px-4 pb-12 pt-7 text-[var(--hype-text)] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1400px]">
        <header className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <div
            aria-hidden="true"
            className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[var(--hype-pink)]/30 bg-[var(--hype-soft)] text-2xl font-bold tracking-tight text-[var(--hype-pink2)] sm:h-28 sm:w-28"
          >
            <span className="absolute -right-4 -top-4 h-14 w-14 rounded-full border border-[var(--hype-pink)]/30" />
            <span className="absolute -bottom-5 -left-3 h-16 w-16 rounded-full bg-[var(--hype-pink)]/10" />
            <span className="relative">DW</span>
          </div>
          <div className="min-w-0 flex-1 pt-1">
            <h1 className="text-lg font-bold tracking-tight">Demi Wilkinson</h1>
            <p className="mt-1 text-xs text-[var(--hype-muted)]">
              Lifestyle Content Creator QlouTuber | Face of Hidesign Maasai Col
              YTanguany
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <Link
                href="/shop/empty-preview"
                className="rounded-md bg-[var(--hype-surface2)] px-4 py-3 text-xs font-bold text-[var(--hype-text)]"
              >
                Preview My Store
              </Link>
              <button
                type="button"
                onClick={copyStoreLink}
                className="flex items-center gap-2 rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-3 text-xs font-semibold text-[var(--hype-text)] sm:ml-auto"
              >
                {copied ? (
                  <Check size={15} aria-hidden="true" />
                ) : (
                  <Copy size={15} aria-hidden="true" />
                )}
                {copied ? "Copied!" : "Copy Store Link"}
              </button>
            </div>
            {copyError && (
              <p
                role="status"
                className="mt-2 text-xs text-[var(--hype-muted)]"
              >
                Couldn’t copy the link. Please try again.
              </p>
            )}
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

        <section
          aria-labelledby="empty-store-title"
          className="mt-8 flex min-h-[300px] flex-col items-start justify-between gap-6 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div>
            <h2 id="empty-store-title" className="text-xl font-semibold">
              Your store is ready for its first products.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-[var(--hype-muted)]">
              When products are available to feature, they’ll appear here for
              your audience to discover.
            </p>
            <Link
              href="/creator/discover"
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--hype-pink)] px-6 text-sm font-semibold text-white hover:opacity-90"
            >
              Discover campaigns
            </Link>
          </div>
          <span
            aria-hidden="true"
            className="h-48 w-full shrink-0 bg-[url('/shop/shopping-cart-boxes.png')] bg-contain bg-center bg-no-repeat sm:h-64 sm:w-72"
          />
        </section>
      </div>
    </main>
  );
}
