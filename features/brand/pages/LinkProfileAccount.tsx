import Link from "next/link";

const providers = ["Instagram", "TikTok", "YouTube", "Twitter", "Google"];

const iconPaths: Record<string, string> = {
  Instagram:
    "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.5-3a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z",
  TikTok:
    "M19.589 6.686a4.793 4.793 0 0 1-3.77-4.24V2h-3.4v13.6a2.86 2.86 0 1 1-2.46-2.83V9.32a6.3 6.3 0 1 0 5.86 6.28V8.71a8.15 8.15 0 0 0 4.77 1.52V6.8a4.79 4.79 0 0 1-1-.11Z",
  YouTube:
    "M22 7.2a2.8 2.8 0 0 0-1.97-1.98C18.3 4.75 12 4.75 12 4.75s-6.3 0-8.03.47A2.8 2.8 0 0 0 2 7.2 29 29 0 0 0 1.5 12c0 1.6.17 3.21.5 4.8a2.8 2.8 0 0 0 1.97 1.98c1.73.47 8.03.47 8.03.47s6.3 0 8.03-.47A2.8 2.8 0 0 0 22 16.8c.33-1.59.5-3.2.5-4.8s-.17-3.21-.5-4.8ZM10 15.25v-6.5L15.5 12 10 15.25Z",
  Twitter:
    "M22 5.92a8.2 8.2 0 0 1-2.36.65 4.12 4.12 0 0 0 1.81-2.28 8.2 8.2 0 0 1-2.61 1 4.11 4.11 0 0 0-7 3.75A11.66 11.66 0 0 1 3.37 4.7a4.11 4.11 0 0 0 1.27 5.48 4.08 4.08 0 0 1-1.86-.51v.05a4.11 4.11 0 0 0 3.3 4.03 4.13 4.13 0 0 1-1.85.07 4.12 4.12 0 0 0 3.84 2.86A8.24 8.24 0 0 1 2 18.38a11.62 11.62 0 0 0 6.29 1.84c7.55 0 11.68-6.25 11.68-11.68l-.01-.53A8.34 8.34 0 0 0 22 5.92Z",
  Google:
    "M21.35 12.22c0-.7-.06-1.38-.18-2.03H12v3.85h5.24a4.48 4.48 0 0 1-1.94 2.94v2.5h3.14c1.84-1.69 2.91-4.18 2.91-7.26ZM12 21.75c2.63 0 4.84-.87 6.45-2.36l-3.14-2.5c-.87.58-1.98.92-3.31.92-2.54 0-4.69-1.72-5.46-4.03H3.3v2.58A9.75 9.75 0 0 0 12 21.75ZM6.54 13.78a5.86 5.86 0 0 1 0-3.56V7.64H3.3a9.75 9.75 0 0 0 0 8.72l3.24-2.58ZM12 6.19c1.43 0 2.7.49 3.71 1.45l2.78-2.78A9.37 9.37 0 0 0 12 2.25 9.75 9.75 0 0 0 3.3 7.64l3.24 2.58C7.31 7.91 9.46 6.19 12 6.19Z",
};

const iconColors: Record<string, string> = {
  Instagram: "#E1306C",
  YouTube: "#FF0000",
  Twitter: "#1DA1F2",
  Google: "#4285F4",
};

export default function LinkedAccountsPage() {
  return (
    <div className="mx-auto w-full max-w-[1200px] p-5 text-[var(--hype-text)] md:p-8">
      <div className="mb-10 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-wide text-[var(--hype-pink2)]">
            Profile
          </p>
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Your channels, connected.
          </h1>
          <p className="mt-2 text-sm text-[var(--hype-muted)]">
            Brand workspace · Account connections are not available yet
          </p>
        </div>
        <Link
          href="/brand/profile"
          className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-3 text-sm font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hype-pink)]"
        >
          Back to brand profile
        </Link>
      </div>
      <div className="space-y-6">
        {providers.map((provider) => (
          <section
            key={provider}
            className="flex flex-wrap items-start justify-between gap-5 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6"
          >
            <div>
              <h2 className="flex items-center gap-3 text-xl font-semibold">
                {provider === "Google" ? (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    className="shrink-0"
                  >
                    <path fill="#4285F4" d={iconPaths.Google} />
                  </svg>
                ) : (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    style={{ color: iconColors[provider] }}
                    className="size-6 shrink-0"
                  >
                    <path d={iconPaths[provider]} />
                  </svg>
                )}
                {provider}
              </h2>
              <p className="mt-3 text-sm text-[var(--hype-muted)]">
                Connection status unavailable
              </p>
              <p className="mt-6 text-xs text-[var(--hype-muted)]">
                Account linking is not connected yet.
              </p>
            </div>
            <div className="flex min-h-24 flex-col items-end justify-between gap-5">
              <span className="rounded-md bg-[var(--hype-surface2)] px-3 py-1 text-xs text-[var(--hype-muted)]">
                Unavailable
              </span>
              <button
                type="button"
                disabled
                aria-label={`Connect ${provider} (unavailable)`}
                className="cursor-not-allowed rounded-lg border border-[var(--hype-line)] px-5 py-2.5 text-sm text-[var(--hype-muted)]"
              >
                Connect {provider}
              </button>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
