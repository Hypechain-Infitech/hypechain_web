import Link from "next/link";
import Image from "next/image";
import type { StudioSubmission } from "@/features/brand/data/studio";

const checklist = [
  "Paid partnership label enabled",
  "#ad clearly visible",
  "Active HypeTag link in Stories",
];

export default function ApprovedPublication({
  submission,
}: {
  submission: StudioSubmission;
}) {
  return (
    <main className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-9">
      <div className="mx-auto max-w-[1400px]">
        <header>
          <p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">
            Studio
          </p>
          <h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-tight">
            {submission.version} · Approved to publish
          </h1>
          <p className="mt-3 text-[13px] text-[var(--hype-muted)]">
            Creator workspace · All times in UTC
          </p>
        </header>
        <p className="mt-8 inline-flex rounded-md bg-[var(--hype-green-soft)] px-3 py-2 text-xs font-medium text-[var(--hype-green)]">
          Approved · {submission.version} only
        </p>

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="min-w-0 space-y-6">
            <section className="rounded-xl bg-[var(--hype-green-soft)] p-6 text-[var(--hype-green)] sm:p-7">
              <h2 className="text-2xl font-semibold tracking-tight">
                You’re ready to publish this version.
              </h2>
              <p className="mt-6 text-sm">
                {submission.title} · {submission.campaign}
              </p>
              <p className="mt-8 text-sm leading-5">
                {submission.note ?? "This version is approved for publication."}
              </p>
              <Link
                href={`/creator/studio/${encodeURIComponent(submission.id)}?view=details`}
                className="mt-5 inline-flex min-h-[42px] w-full items-center justify-center rounded-lg border border-[var(--hype-pink)] bg-[var(--hype-surface)] px-6 text-[13px] font-semibold text-[var(--hype-text)] hover:bg-[var(--hype-surface2)] sm:w-72"
              >
                View approved submission
              </Link>
            </section>

            <section className="min-h-[375px] rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
              <h2 className="text-xl font-semibold">
                Publish. Then connect the live post.
              </h2>
              <fieldset className="mt-8">
                <legend className="text-xs font-medium">Select platform</legend>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {[
                    { name: "Instagram", image: "/socials/instagram.svg" },
                    { name: "TikTok", image: "/socials/tiktok.svg" },
                    { name: "YouTube", image: "/socials/youtube.svg" },
                    { name: "Facebook", image: "/socials/facebook.svg" },
                    { name: "Twitter", image: "/socials/twitter.svg" },
                  ].map((platform, index) => (
                    <label
                      key={platform.name}
                      className="flex cursor-pointer items-center gap-3 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-3 text-sm font-medium has-[:checked]:border-[var(--hype-pink)] has-[:checked]:bg-[var(--hype-soft)]"
                    >
                      <input
                        type="radio"
                        hidden
                        name="publication-platform"
                        value={platform.name}
                        defaultChecked={index === 0}
                        className="accent-[var(--hype-pink)]"
                      />
                      <Image
                        src={platform.image}
                        alt=""
                        width={24}
                        height={24}
                      />
                      {platform.name}
                    </label>
                  ))}
                </div>
              </fieldset>
              <label
                htmlFor="published-url"
                className="mt-9 block text-xs font-medium"
              >
                Published post URL <span aria-hidden="true">*</span>
              </label>
              <input
                id="published-url"
                type="url"
                placeholder="https://www.instagram.com/reel/"
                disabled
                className="mt-2 h-12 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 text-sm text-[var(--hype-muted)]"
              />
              <p className="mt-8 text-[13px] leading-5 text-[var(--hype-muted)]">
                Use the approved file, caption, and disclosure. Any edit
                requires a new version and a new approval.
              </p>
              <button
                type="button"
                disabled
                className="mt-16 min-h-[42px] w-full cursor-not-allowed rounded-lg bg-[var(--hype-pink)] px-7 text-[13px] font-semibold text-white opacity-60 sm:w-56"
              >
                Submit live URL
              </button>
              <p className="mt-3 text-xs text-[var(--hype-muted)]">
                Live URL submission is not available in this preview.
              </p>
            </section>
          </div>

          <aside className="flex min-h-[510px] flex-col rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
            <h2 className="text-lg font-semibold">
              Final publishing checklist
            </h2>
            <ul className="mt-9 space-y-5 text-sm">
              <li className="flex gap-2">
                <span aria-hidden="true">✓</span>Exact approved{" "}
                {submission.version.toLowerCase()}
              </li>
              {checklist.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </main>
  );
}
