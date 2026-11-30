"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const links = [
  { label: "How it works", href: "/how-it-works" },
  { label: "For teams", href: "/for-teams" },
  { label: "For Brands", href: "/for-brand" },
  { label: "Pricing", href: "/pricing" },
  { label: "Become a Creator", href: "/signup" },
];

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full border-b border-white/10 bg-[#090909] text-white">
      <nav aria-label="Main navigation" className="mx-auto max-w-[1060px] px-5 sm:px-6">
        <div className="flex min-h-[72px] items-center justify-between gap-6 lg:min-h-[90px]">
          <Link href="/" onClick={() => setMenuOpen(false)} className="shrink-0 text-[21px] font-bold tracking-[-0.04em]">
            HYPECHAIN
          </Link>
          <div className="hidden items-center gap-6 text-[13px] lg:flex xl:gap-9">
            {links.map((link) => (
              <Link key={link.label} href={link.href} className="whitespace-nowrap transition-colors hover:text-[var(--hype-pink2)]">
                {link.label}
              </Link>
            ))}
          </div>
          <div className="hidden shrink-0 items-center gap-6 text-[13px] lg:flex">
            <Link href="/signin" className="transition-colors hover:text-[var(--hype-pink2)]">Sign in</Link>
            <Link href="/signup" className="rounded-lg bg-[var(--hype-pink)] px-5 py-3.5 font-semibold text-white transition-colors hover:bg-[var(--hype-pink2)]">Get Started</Link>
          </div>
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
            className="grid h-11 w-11 place-items-center rounded-lg border border-white/15 transition-colors hover:border-[var(--hype-pink2)] hover:text-[var(--hype-pink2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hype-pink2)] lg:hidden"
          >
            {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
        <div id="mobile-navigation" hidden={!menuOpen} className="border-t border-white/10 pb-5 pt-2 lg:!hidden">
          <div className="flex flex-col">
            {links.map((link) => (
              <Link key={link.label} href={link.href} onClick={() => setMenuOpen(false)} className="rounded-md px-2 py-3 text-sm text-neutral-200 transition-colors hover:bg-white/5 hover:text-[var(--hype-pink2)]">
                {link.label}
              </Link>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-3 border-t border-white/10 pt-4 text-sm">
            <Link href="/signin" onClick={() => setMenuOpen(false)} className="flex-1 rounded-lg border border-white/15 px-4 py-3 text-center transition-colors hover:border-[var(--hype-pink2)]">Sign in</Link>
            <Link href="/signup" onClick={() => setMenuOpen(false)} className="flex-1 rounded-lg bg-[var(--hype-pink)] px-4 py-3 text-center font-semibold text-white transition-colors hover:bg-[var(--hype-pink2)]">Get Started</Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
