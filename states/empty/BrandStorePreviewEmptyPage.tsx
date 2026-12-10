import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { brandProfile } from "@/features/brand/data/profile";

export default function BrandStorePreviewEmptyPage() {
  return (
    <main className="min-h-screen bg-[var(--hype-bg)] px-4 pb-12 text-[var(--hype-text)] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1400px] pt-12">
        <section className="overflow-hidden rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)]">
          <div className="flex h-32 items-center bg-[var(--hype-soft)] pl-4 sm:pl-8">
            <span className="flex-1" />
            <div aria-hidden="true" className="h-full w-1/3 shrink-0 bg-[url('/shop/shop-cutout.png')] bg-contain bg-right bg-no-repeat" />
          </div>
          <div className="px-5 pb-7 sm:px-8">
            <div aria-hidden="true" className="relative -mt-12 flex h-24 w-24 items-center justify-center rounded-full border-4 border-[var(--hype-surface)] bg-[var(--hype-soft)] text-3xl font-bold text-[var(--hype-pink2)] sm:h-28 sm:w-28">{brandProfile.name.charAt(0)}</div>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--hype-pink2)]">Welcome to my shop</p>
                <h1 className="mt-2 text-2xl font-bold sm:text-3xl">{brandProfile.name}&apos;s Store</h1>
                <p className="mt-2 text-sm text-[var(--hype-muted)]">{brandProfile.tagline}</p>
              </div>
              <Link href="/brand/store/my-store" className="flex items-center gap-2 rounded-lg border border-[var(--hype-line)] px-4 py-3 text-sm hover:border-[var(--hype-pink)]"><ArrowLeft size={17} aria-hidden="true" /> Back to My Store</Link>
            </div>
          </div>
        </section>

        <div className="mt-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--hype-pink2)]">Curated for you</p>
          <h2 className="mt-2 text-2xl font-bold">Shop all products</h2>
          <p className="mt-2 text-sm text-[var(--hype-muted)]">Discover our favourite picks for your everyday.</p>
        </div>
        <section aria-labelledby="empty-brand-shop-title" className="mt-6 flex min-h-[220px] items-center overflow-hidden rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-7 sm:p-10">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--hype-pink2)]">Coming soon</p>
            <h3 id="empty-brand-shop-title" className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">Something good is on its way.</h3>
            <p className="mt-3 max-w-md text-sm leading-6 text-[var(--hype-muted)]">This shop is waiting for its first products. Come back soon to see what’s new.</p>
          </div>
          <span aria-hidden="true" className="ml-6 hidden h-80 w-96 max-w-[40%] shrink-0 bg-[url('/shop/shopping-cart-boxes.png')] bg-contain bg-center bg-no-repeat sm:block" />
        </section>
      </div>
    </main>
  );
}
