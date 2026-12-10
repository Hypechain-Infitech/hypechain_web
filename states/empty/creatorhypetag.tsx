import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Link2, MousePointerClick, ChartNoAxesCombined } from "lucide-react";

export default function CreatorHypeTagEmptyPage() {
  return (
    <main className="min-h-[calc(100dvh-72px)] bg-[var(--hype-bg)] px-4 py-6 text-[var(--hype-text)] sm:px-6 md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header>
          <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">HypeTag</p>
          <h1 className="mt-3 text-2xl font-semibold leading-tight tracking-tight sm:text-[30px]">Give your impact a clear signal.</h1>
          <p className="mt-3 text-[13px] text-[var(--hype-muted)]">Creator workspace · All times in UTC</p>
        </header>

        <section aria-labelledby="empty-hypetag-title" className="mt-8 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 sm:p-9">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-[var(--hype-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--hype-pink2)]"><Link2 size={15} aria-hidden="true" /> Your HypeTags</span>
              <h2 id="empty-hypetag-title" className="mt-5 text-xl font-semibold tracking-tight sm:text-2xl">No HypeTags yet.</h2>
              <p className="mt-3 text-sm leading-6 text-[var(--hype-muted)]">Assigned HypeTags will appear here after you accept an offer. Use your campaign link to connect eligible activity to your collaboration.</p>
              <div className="mt-6 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
                <Link href="/creator/offers" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[var(--hype-pink)] px-5 text-sm font-semibold text-white hover:opacity-90">View offers <ArrowRight size={16} aria-hidden="true" /></Link>
                <Link href="/creator/discover" className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[var(--hype-line)] px-5 text-sm font-semibold hover:border-[var(--hype-pink)]">Discover campaigns</Link>
              </div>
            </div>
            <Image src="/shop/hypetag-creator-illustration.png" alt="" width={320} height={213} sizes="(max-width: 1023px) 200px, 288px" className="mx-auto h-auto w-full max-w-[200px] object-contain sm:mx-0 sm:w-48 sm:shrink-0 lg:w-72 lg:max-w-[40%]" />
          </div>
        </section>

        <section aria-labelledby="hypetag-how-title" className="mt-6 rounded-xl bg-[var(--hype-soft)] p-6 sm:p-8">
          <h2 id="hypetag-how-title" className="text-lg font-semibold">A link between your work and its impact.</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <p className="flex items-center gap-2 text-sm"><Link2 size={17} aria-hidden="true" /> Share your assigned link</p>
            <p className="flex items-center gap-2 text-sm"><MousePointerClick size={17} aria-hidden="true" /> Track eligible activity</p>
            <p className="flex items-center gap-2 text-sm"><ChartNoAxesCombined size={17} aria-hidden="true" /> See attributed outcomes</p>
          </div>
          <p className="mt-6 text-xs leading-5 text-[var(--hype-muted)]">Use your assigned link exactly as provided. No personal visitor identities are exposed.</p>
        </section>
      </div>
    </main>
  );
}
