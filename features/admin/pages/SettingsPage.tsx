"use client";

import { useState } from "react";
import DeleteConfirmation from "@/states/confirmation/DeleteConfirmation";
import {
  adminSafeguards,
  adminSettingSections,
  defaultAdminSettings,
} from "@/features/admin/data/settings";

const sections = [
  "General",
  "Fees & payments",
  "Verification policy",
  "Roles & permissions",
  "Notifications",
  "Security & sessions",
] as const;
type SettingsSection = (typeof sections)[number];
type Settings = typeof defaultAdminSettings;
const fields: {
  key: keyof Settings;
  label: string;
  detail: string;
  type?: string;
}[] = [
  {
    key: "platformName",
    label: "Platform name",
    detail: "Visible in platform communication",
  },
  {
    key: "supportEmail",
    label: "Support email",
    detail: "Receives escalated support requests",
    type: "email",
  },
  {
    key: "currency",
    label: "Default currency",
    detail: "Reporting and settlement currency",
  },
  {
    key: "timezone",
    label: "Default timezone",
    detail: "Used for deadlines and audit history",
  },
];

export default function SettingsPage() {
  const [section, setSection] = useState<SettingsSection>("General");
  const [deleteNotice, setDeleteNotice] = useState("");
  const [settings, setSettings] = useState<Settings>(defaultAdminSettings);
  const changed = fields.some(
    ({ key }) => settings[key] !== defaultAdminSettings[key],
  );

  return (
    <div className="mx-auto w-full max-w-[1500px] p-5 text-[var(--hype-text)] md:p-8">
      <header className="mb-8">
        <p className="mb-3 text-xs font-bold uppercase tracking-wide text-[var(--hype-pink2)]">
          Admin workspace / 10
        </p>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Settings
        </h1>
        <p className="mt-3 text-sm text-[var(--hype-muted)]">
          Configure platform policies, permissions and operational safeguards.
        </p>
      </header>
      <div className="grid items-stretch gap-6 lg:grid-cols-[256px_minmax(0,1fr)]">
        <nav
          aria-label="Platform settings"
          className="flex min-w-0 flex-col rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-3"
        >
          <p className="px-2 py-3 text-xs uppercase text-[var(--hype-muted)]">
            Platform settings
          </p>
          <div className="mt-3 grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-1">
            {sections.map((item) => (
              <button
                key={item}
                type="button"
                aria-current={section === item ? "page" : undefined}
                onClick={() => setSection(item)}
                className={`min-w-0 rounded-lg px-3 py-3 text-left text-[13px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hype-pink)] ${section === item ? "bg-[var(--hype-soft)] text-[var(--hype-pink2)]" : "text-[var(--hype-text)] hover:bg-[var(--hype-surface2)]"}`}
              >
                {item}
              </button>
            ))}
          </div>
          <p className="mt-8 px-2 pb-4 text-sm leading-5 text-[var(--hype-muted)] lg:mt-auto">
            Changes apply platform-wide. Sensitive updates require additional
            confirmation.
          </p>
        </nav>
        <div className="min-w-0 space-y-6">
          {section === "General" ? (
            <section className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4 sm:p-6">
              <h2 className="text-lg font-semibold">General settings</h2>
              <p className="mt-3 text-sm text-[var(--hype-muted)]">
                Manage core platform details and operational defaults.
              </p>
              <p className="mt-3 text-xs text-[var(--hype-muted)]">
                Preview only. Changes are temporary and cannot be saved.
              </p>
              <div className="mt-7 grid gap-x-8 gap-y-7 sm:grid-cols-2">
                {fields.map((field) => (
                  <div key={field.key}>
                    <label htmlFor={field.key} className="text-xs font-medium">
                      {field.label}
                    </label>
                    <input
                      id={field.key}
                      type={field.type ?? "text"}
                      value={settings[field.key]}
                      onChange={(event) =>
                        setSettings((current) => ({
                          ...current,
                          [field.key]: event.target.value,
                        }))
                      }
                      className="mt-2 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-3 py-3 text-[13px] text-[var(--hype-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hype-pink)]"
                    />
                    <p className="mt-2 text-[11px] text-[var(--hype-muted)]">
                      {field.detail}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  disabled={!changed}
                  onClick={() => setSettings(defaultAdminSettings)}
                  className="w-full rounded-lg border border-[var(--hype-line)] px-7 py-3 sm:w-auto text-[13px] font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Discard changes
                </button>
                <button
                  type="button"
                  disabled
                  className="w-full cursor-not-allowed rounded-lg bg-[var(--hype-pink)] px-9 py-3 sm:w-auto text-[13px] font-semibold text-white opacity-50"
                >
                  Save changes
                </button>
              </div>
            </section>
          ) : (
            <section className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4 sm:p-6">
              <h2 className="text-lg font-semibold">{section}</h2>
              <p className="mt-3 text-sm text-[var(--hype-muted)]">
                {adminSettingSections[section].description}
              </p>
              <p className="mt-3 text-xs text-[var(--hype-muted)]">
                Preview only. Current configuration is not connected and cannot
                be edited here.
              </p>
              <dl className="mt-7 divide-y divide-[var(--hype-line)]">
                {adminSettingSections[section].items.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-wrap items-start justify-between gap-4 py-5 first:pt-0"
                  >
                    <div>
                      <dt className="text-[13px] font-medium">{item.label}</dt>
                      <dd className="mt-1.5 text-xs leading-5 text-[var(--hype-muted)]">
                        {item.detail}
                      </dd>
                    </div>
                    <dd className="rounded-md bg-[var(--hype-surface2)] px-3 py-1.5 text-xs text-[var(--hype-muted)]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
          {section === "Security & sessions" && (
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
                      "Account deletion is not connected in this preview. No account data was deleted.",
                    )
                  }
                  triggerClassName="shrink-0 rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600"
                />
              </div>
              {deleteNotice && (
                <p role="status" className="mt-4 text-sm text-[var(--hype-muted)]">
                  {deleteNotice}
                </p>
              )}
            </section>
          )}
          <section className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4 sm:p-6">
            <h2 className="text-lg font-semibold">
              Security & access safeguards
            </h2>
            <p className="mt-2 text-xs text-[var(--hype-muted)]">
              Example settings, not current platform status.
            </p>
            <ul className="mt-7 space-y-6">
              {adminSafeguards.map((item) => (
                <li
                  key={item.label}
                  className="flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <h3 className="text-[13px] font-medium">{item.label}</h3>
                    <p className="mt-1.5 text-xs text-[var(--hype-muted)]">
                      {item.detail}
                    </p>
                  </div>
                  <span
                    className={`min-w-[140px] rounded-md bg-[var(--hype-soft)] px-3 py-1.5 text-xs ${item.tone === "positive" ? "text-[var(--hype-green)]" : "text-[var(--hype-amber)]"}`}
                  >
                    {item.value}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
