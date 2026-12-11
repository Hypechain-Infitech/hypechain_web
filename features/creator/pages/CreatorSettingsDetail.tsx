"use client";

import { useState } from "react";
import { creatorProfile } from "../data/profile";
import SettingsHeader from "./SettingsHeader";
import DeleteConfirmation from "@/states/confirmation/DeleteConfirmation";

type Section = "notifications" | "security";

export default function CreatorSettingsDetail({
  section,
  workspace = "creator",
}: {
  section: Section;
  workspace?: "creator" | "brand";
}) {
  const [securityNotice, setSecurityNotice] = useState("");
  const [deleteNotice, setDeleteNotice] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordNotice, setPasswordNotice] = useState("");

  return (
    <div className="mx-auto w-full max-w-[1200px] p-5 text-[var(--hype-text)] md:p-8">
      <SettingsHeader current={section} workspace={workspace} />
      {section === "notifications" && (
        <div className="mt-6 max-w-2xl">
          <p className="text-sm text-[var(--hype-muted)]">
            Choose how you receive updates about your campaigns and account.
          </p>
          <div className="mt-6 divide-y divide-[var(--hype-line)] border-y border-[var(--hype-line)]">
            {[
              "Campaign updates",
              workspace === "brand"
                ? "Applications and creator activity"
                : "Invitations and offers",
              "Payment updates",
            ].map((item) => (
              <label
                key={item}
                className="flex items-center justify-between gap-4 py-4 text-sm"
              >
                <span>{item}</span>
                <input
                  type="checkbox"
                  disabled
                  aria-label={`${item} notifications unavailable`}
                  className="h-4 w-4 accent-[var(--hype-pink)]"
                />
              </label>
            ))}
          </div>
          <p className="mt-4 text-xs text-[var(--hype-muted)]">
            Notification preferences are not connected yet.
          </p>
        </div>
      )}
      {section === "security" && (
        <div className="mt-6 max-w-2xl">
          <h2 className="mb-3 text-xl font-semibold">Password and security</h2>
          <p className="text-sm text-[var(--hype-muted)]">
            Manage your password and protect your account.
          </p>
          <div className="mt-6 flex items-center justify-between gap-4 border-y border-[var(--hype-line)] py-4 text-sm">
            <span>Two-factor authentication</span>
            {workspace === "brand" ? (
              <span className="text-[var(--hype-muted)]">
                Status unavailable
              </span>
            ) : creatorProfile.two_factor_confirmed_at ? (
              <span className="text-[var(--hype-muted)]">Enabled</span>
            ) : (
              <button
                type="button"
                onClick={() =>
                  setSecurityNotice(
                    "Two-factor authentication setup is not connected yet.",
                  )
                }
                className="rounded-lg border border-[var(--hype-pink)] px-4 py-2 text-sm font-medium text-[var(--hype-pink2)] hover:bg-[var(--hype-soft)]"
              >
                Enable
              </button>
            )}
          </div>
          {securityNotice && (
            <p role="status" className="mt-3 text-xs text-[var(--hype-muted)]">
              {securityNotice}
            </p>
          )}
          <form
            className="mt-8 space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              if (newPassword !== confirmPassword) {
                setPasswordError("Passwords do not match.");
                setPasswordNotice("");
                return;
              }

              setPasswordError("");
              setNewPassword("");
              setConfirmPassword("");
              setPasswordNotice(
                "Password changes are not connected in this preview. Your password was not changed.",
              );
            }}
          >
            <h2 className="mb-3 text-xl font-semibold">Change password</h2>
            <p className="text-sm text-[var(--hype-muted)]">
              Manage your password and protect your account.
            </p>
            <label htmlFor="new-password" className="block text-sm font-medium">
              New password
              <input
                id="new-password"
                name="new-password"
                type="password"
                autoComplete="new-password"
                minLength={8}
                required
                value={newPassword}
                onChange={(event) => {
                  setNewPassword(event.target.value);
                  setPasswordError("");
                  setPasswordNotice("");
                }}
                className="mt-2 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-3 py-3 text-sm text-[var(--hype-text)]"
              />
            </label>
            <label
              htmlFor="confirm-new-password"
              className="block text-sm font-medium"
            >
              Confirm password
              <input
                id="confirm-new-password"
                name="confirm-new-password"
                type="password"
                autoComplete="new-password"
                minLength={8}
                required
                value={confirmPassword}
                onChange={(event) => {
                  setConfirmPassword(event.target.value);
                  setPasswordError("");
                  setPasswordNotice("");
                }}
                className="mt-2 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-3 py-3 text-sm text-[var(--hype-text)]"
              />
            </label>
            {passwordError && (
              <p role="alert" className="text-sm text-red-400">
                {passwordError}
              </p>
            )}
            {passwordNotice && (
              <p role="status" className="text-sm text-[var(--hype-muted)]">
                {passwordNotice}
              </p>
            )}
            <button
              type="submit"
              className="rounded-lg bg-[var(--hype-pink)] px-5 py-3 text-sm font-semibold text-[var(--hype-bg)] hover:bg-[var(--hype-pink2)]"
            >
              Change password
            </button>
          </form>

          <div className="mt-10 border-t border-[var(--hype-line)] pt-10"></div>

          <section>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-5 rounded-lg border border-red-500/30 p-5">
              <div>
                <h3 className="font-semibold">Delete My Account</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--hype-muted)]">
                  Permanently delete your account and all associated data.
                </p>
              </div>
              <DeleteConfirmation
                title="Account Deletion"
                description="This action cannot be undone. Your account and all associated data will be permanently deleted."
                triggerLabel="Delete My Account"
                confirmLabel="Delete Permanently"
                onConfirm={() =>
                  setDeleteNotice(
                    "This action cannot be undone. Your account and all associated data will be permanently deleted.",
                  )
                }
                triggerClassName="shrink-0 rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600"
              />
            </div>
            {deleteNotice && (
              <p
                role="status"
                className="mt-4 text-sm text-[var(--hype-muted)]"
              >
                {deleteNotice}
              </p>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
