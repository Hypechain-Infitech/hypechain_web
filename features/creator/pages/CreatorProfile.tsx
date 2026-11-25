"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { creatorProfile } from "../data/profile";
import ProfileNavigation from "./ProfileNavigation";

const field = "mt-2 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface2)] px-3 py-3 text-sm text-[var(--hype-text)] outline-none focus:border-[var(--hype-pink)]";

export default function CreatorProfile() {
  const [name, setName] = useState(creatorProfile.name);
  const [email, setEmail] = useState(creatorProfile.email);
  const [phone, setPhone] = useState(creatorProfile.phone ?? "");
  const [bio, setBio] = useState(creatorProfile.bio ?? "");
  const [notice, setNotice] = useState("");
  const joined = creatorProfile.created_at ? new Intl.DateTimeFormat("en-US", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(creatorProfile.created_at)) : "Unavailable";
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setNotice("Preview only — changes have not been saved."); }

  return (
    <div className="mx-auto w-full max-w-[1200px] p-5 text-[var(--hype-text)] md:p-8">
      <form onSubmit={submit}>
        <div className="mb-10 flex flex-wrap items-center justify-between gap-5"><div><p className="mb-3 text-xs font-bold uppercase tracking-wide text-[var(--hype-pink2)]">Profile</p><h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Your creator identity.</h1><p className="mt-2 text-sm text-[var(--hype-muted)]">Creator workspace · Sample profile</p></div><button type="submit" className="rounded-lg bg-[var(--hype-pink)] px-6 py-2.5 text-sm font-semibold text-white hover:opacity-90">Save changes</button></div>
        <ProfileNavigation current="profile" />
        <div className="grid gap-6 lg:grid-cols-3">
          <section className="space-y-6 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 lg:col-span-2" aria-label="Profile details">
            <div><h2 className="text-lg font-semibold">Profile details</h2><p className="mt-1 text-sm text-[var(--hype-muted)]">The information shown on your creator profile.</p></div>
            <label className="block text-sm font-medium">Full name<input className={field} value={name} onChange={event => { setName(event.target.value); setNotice(""); }} autoComplete="name" required /></label>
            <label className="block text-sm font-medium">Email address<input className={field} type="email" value={email} onChange={event => { setEmail(event.target.value); setNotice(""); }} autoComplete="email" required /></label>
            <label className="block text-sm font-medium">Phone number<input className={field} type="tel" value={phone} onChange={event => { setPhone(event.target.value); setNotice(""); }} autoComplete="tel" placeholder="Add your phone number" /></label>
            <label className="block text-sm font-medium">Bio<textarea className={`${field} min-h-24 resize-y`} value={bio} onChange={event => { setBio(event.target.value); setNotice(""); }} /></label>
            <p className="text-xs text-[var(--hype-muted)]">Sample data · Profile changes are not saved.</p>{notice && <p role="status" className="text-sm text-[var(--hype-muted)]">{notice}</p>}
          </section>
          <aside className="space-y-6"><section id="account-identity" className="rounded-lg bg-[var(--hype-soft)] p-6"><h2 className="text-xl font-semibold">One account. Always yours.</h2><p className="mt-10 text-xs uppercase text-[var(--hype-muted)]">Internal account ID</p><p className="mt-3 break-all text-xl font-semibold text-[var(--hype-pink2)]">{creatorProfile.id}</p><p className="mt-6 text-sm text-[var(--hype-muted)]">Created {joined}<br />Creator account · {creatorProfile.suspended_at ? "Suspended" : "Active"}</p><p className="mt-8 text-sm leading-6 text-[var(--hype-muted)]">Your internal account ID is for your account and is not shown on your public profile.</p></section><Link href="/creator/profile/linked-accounts" className="block rounded-lg border border-[var(--hype-line)] px-4 py-2.5 text-center text-sm font-medium text-[var(--hype-muted)] hover:border-[var(--hype-pink)] hover:text-[var(--hype-text)]">Manage connected accounts</Link></aside>
        </div>
      </form>
    </div>
  );
}
