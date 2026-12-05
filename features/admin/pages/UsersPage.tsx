"use client";

import { useState } from "react";
import Link from "next/link";
import { adminUsers, formatUserDate } from "../data/user";

const card =
  "rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)]";
export default function UsersPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const results = adminUsers.filter(
    (user) =>
      `${user.name} ${user.id}`
        .toLowerCase()
        .includes(search.trim().toLowerCase()) &&
      (status === "All" || user.accountStatus === status),
  );
  const verified = adminUsers.filter(
    (user) => user.verification === "Verified",
  ).length;
  const stats = [
    {
      label: "All accounts",
      value: adminUsers.length,
      detail: "Creators, brands & administrators",
    },
    {
      label: "Verified accounts",
      value: verified,
      detail: "Sample verified accounts",
    },
    {
      label: "New this month",
      value: adminUsers.filter((user) => user.created_at?.startsWith("2026-11"))
        .length,
      detail: "Sample accounts · Nov 2026",
    },
    {
      label: "Suspended",
      value: adminUsers.filter((user) => user.accountStatus === "Suspended")
        .length,
      detail: "Sample restricted accounts",
    },
  ];
  return (
    <div className="mx-auto min-h-screen max-w-[1500px] p-5 text-[var(--hype-text)] md:p-8">
      <header>
        <p className="mb-3 text-xs font-bold uppercase text-[var(--hype-pink2)]">
          Admin workspace / 02
        </p>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Users
        </h1>
        <p className="mt-3 text-sm text-[var(--hype-muted)]">
          Manage creators, brands and administrator access across Hypechain.
        </p>
      </header>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 md:gap-6">
        {stats.map((item) => (
          <section key={item.label} className={`${card} p-5`}>
            <h2 className="text-sm text-[var(--hype-muted)]">{item.label}</h2>
            <p className="mt-2 text-3xl font-semibold">{item.value}</p>
            <p className="mt-2 text-xs text-[var(--hype-muted)]">
              {item.detail}
            </p>
          </section>
        ))}
      </div>
      <section className="mt-6 sm:rounded-lg sm:border sm:border-[var(--hype-line)] sm:bg-[var(--hype-surface)] sm:p-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <label className="block w-full text-xs font-medium sm:max-w-xs">
            Search users
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name or ID..."
              className="mt-3 h-11 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface2)] px-3 text-sm outline-none focus:border-[var(--hype-pink)]"
            />
            <span className="mt-2 block text-xs font-normal text-[var(--hype-muted)]">
              Keyword search
            </span>
          </label>
          <div className="flex w-full flex-wrap gap-3 sm:w-auto">
            <select
              aria-label="Filter by status"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="h-10 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 text-sm text-[var(--hype-muted)] sm:w-auto"
            >
              <option value="All">Status: All</option>
              <option>Active</option>
              <option>Review</option>
              <option>Suspended</option>
            </select>
            <button
              disabled
              title="Additional filters are not available yet"
              className="rounded-lg border border-[var(--hype-line)] px-6 py-2 text-sm text-[var(--hype-muted)]"
            >
              Filters
            </button>
            <button
              disabled
              title="Export is not available yet"
              className="rounded-lg border border-[var(--hype-line)] px-6 py-2 text-sm text-[var(--hype-muted)]"
            >
              Export
            </button>
          </div>
        </div>
        <div className="mt-5 space-y-4 sm:hidden">
          {results.map((user) => (
            <article key={user.id} className={`${card} p-4`}>
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-medium">{user.name}</h2>
                <span
                  className={`shrink-0 rounded-md px-3 py-1 text-xs ${user.accountStatus === "Active" ? "bg-[var(--hype-green)]/10 text-[var(--hype-green)]" : user.accountStatus === "Review" ? "bg-[var(--hype-amber)]/10 text-[var(--hype-amber)]" : "bg-red-500/10 text-red-400"}`}
                >
                  {user.accountStatus}
                </span>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-[var(--hype-muted)]">Role</dt>
                  <dd className="mt-1 capitalize">{user.role}</dd>
                </div>
                <div>
                  <dt className="text-[var(--hype-muted)]">Joined</dt>
                  <dd className="mt-1">{formatUserDate(user.created_at)}</dd>
                </div>
                <div>
                  <dt className="text-[var(--hype-muted)]">Verification</dt>
                  <dd className="mt-1">{user.verification}</dd>
                </div>
              </dl>
              <Link
                href={`/admin/users/${user.id}`}
                aria-label={`View account for ${user.name}`}
                className="mt-4 block w-full rounded-lg border border-[var(--hype-line)] px-3 py-2 text-center text-sm font-medium text-[var(--hype-pink2)] hover:border-[var(--hype-pink)]"
              >
                View account
              </Link>
            </article>
          ))}
          {!results.length && (
            <p className="p-8 text-center text-sm text-[var(--hype-muted)]">
              No users match your filters.
            </p>
          )}
        </div>
        <div className="mt-5 hidden overflow-x-auto sm:block">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-[var(--hype-surface2)] text-xs uppercase text-[var(--hype-muted)]">
              <tr>
                {[
                  "Account",
                  "Role",
                  "Joined",
                  "Status",
                  "Verification",
                  "Action",
                ].map((item) => (
                  <th key={item} scope="col" className="px-3 py-3 font-medium">
                    {item}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {results.map((user) => (
                <tr
                  key={user.id}
                  className="border-b border-[var(--hype-line)]"
                >
                  <td className="px-3 py-4 font-medium">{user.name}</td>
                  <td className="px-3 py-4 capitalize">{user.role}</td>
                  <td className="px-3 py-4">
                    {formatUserDate(user.created_at)}
                  </td>
                  <td className="px-3 py-4">
                    <span
                      className={`inline-block min-w-24 rounded-md px-3 py-1 text-xs ${user.accountStatus === "Active" ? "bg-[var(--hype-green)]/10 text-[var(--hype-green)]" : user.accountStatus === "Review" ? "bg-[var(--hype-amber)]/10 text-[var(--hype-amber)]" : "bg-red-500/10 text-red-400"}`}
                    >
                      {user.accountStatus}
                    </span>
                  </td>
                  <td className="px-3 py-4">
                    <span
                      className={`inline-block min-w-24 rounded-md px-3 py-1 text-xs ${user.verification === "Verified" ? "bg-[var(--hype-green)]/10 text-[var(--hype-green)]" : "bg-[var(--hype-amber)]/10 text-[var(--hype-amber)]"}`}
                    >
                      {user.verification}
                    </span>
                  </td>
                  <td className="px-3 py-4">
                    <Link
                      href={`/admin/users/${user.id}`}
                      className="font-medium text-[var(--hype-pink2)] hover:underline"
                    >
                      View account →
                      <span className="sr-only"> {user.name}</span>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!results.length && (
            <p className="p-8 text-center text-sm text-[var(--hype-muted)]">
              No users match your filters.
            </p>
          )}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[var(--hype-muted)]">
            Showing {results.length} of {adminUsers.length} sample records
          </p>
          <div className="flex gap-3">
            <button
              disabled
              className="rounded-lg border border-[var(--hype-line)] px-5 py-2 text-sm text-[var(--hype-muted)] opacity-50"
            >
              Previous
            </button>
            <button
              disabled
              className="rounded-lg border border-[var(--hype-line)] px-5 py-2 text-sm text-[var(--hype-muted)] opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
