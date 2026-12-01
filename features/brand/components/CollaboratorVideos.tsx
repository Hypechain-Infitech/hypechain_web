import { Eye, Heart, Bookmark, Share2 } from "lucide-react";
import type { collaborations } from "@/features/creator/data/collaborations";
import { publishedVideos } from "@/features/creator/data/publishedVideos";

export default function CollaboratorVideos({
  collaboration,
}: {
  collaboration: (typeof collaborations)[number];
}) {
  const videos = publishedVideos.filter(
    (video) => video.collaborationId === collaboration.id,
  );
  const metricIcons: Record<string, typeof Eye> = { Views: Eye, Likes: Heart, Saves: Bookmark, Shares: Share2 };
  const count = `${videos.length} ${videos.length === 1 ? "post" : "posts"}`;

  return (
    <div className="mt-6">
      <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold">Published videos</h2>
            <p className="mt-3 text-sm text-[var(--hype-muted)]">
              Live posts and performance for this collaboration.
            </p>
          </div>
          <span className="shrink-0 text-xs text-[var(--hype-muted)]">
            {count}
          </span>
        </div>
        {videos.length === 0 ? (
          <p className="py-16 text-center text-sm text-[var(--hype-muted)]">
            No published videos for this collaboration yet.
          </p>
        ) : (
          <div className="mt-7 space-y-8">
            {videos.map((video) => (
              <article
                key={video.id}
                className="grid min-w-0 gap-6 border-b border-[var(--hype-line)] pb-8 last:border-0 last:pb-0 md:grid-cols-[minmax(0,200px)_minmax(0,1fr)] lg:grid-cols-[240px_minmax(0,1fr)]"
              >
                <div className="mx-auto w-full max-w-[240px] overflow-hidden rounded-xl bg-black md:mx-0 md:max-w-none">
                  {video.videoUrl ? (
                    <video
                      controls
                      preload="metadata"
                      src={video.videoUrl}
                      aria-label={`Preview ${video.title}`}
                      className="aspect-[9/16] h-full max-h-[427px] w-full object-cover"
                    >
                      Your browser does not support video playback.
                    </video>
                  ) : (
                    <div className="flex aspect-[9/16] items-center justify-center text-sm text-white">
                      Preview unavailable
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h3 className="text-2xl font-semibold">{video.title}</h3>
                    {video.verified && (
                      <span className="rounded-xl bg-[#e5f4ed] px-4 py-2 text-xs font-medium text-[#087b59]">
                        ✓ Verified
                      </span>
                    )}
                  </div>
                  <p className="mt-4 text-sm font-medium">
                    {video.creatorName} <span className="font-normal text-[var(--hype-muted)]">{video.creatorUsername}</span>
                  </p>
                  <p className="mt-5 text-sm text-[var(--hype-muted)]">
                    {video.platform} · Published {video.published}
                  </p>
                  <p className="mt-5 text-sm text-[var(--hype-pink2)]">
                    Hashtags: {video.hashtags.join(" ")}
                  </p>
                  <div className="mt-10 grid grid-cols-2 gap-3 xl:grid-cols-4">
                    {video.metrics.map((metric) => {
                      const Icon = metricIcons[metric.label];
                      return (
                      <div
                        key={metric.label}
                        className="rounded-xl bg-[var(--hype-bg)] p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-2xl font-semibold sm:text-3xl">{metric.value}</p>
                          {Icon && <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-[var(--hype-muted)]" />}
                        </div>
                        <p className="mt-3 text-xs text-[var(--hype-muted)]">
                          {metric.label}
                        </p>
                      </div>
                      );
                    })}
                  </div>
                  {video.postUrl ? (
                    <a
                      href={video.postUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-8 inline-block rounded-lg border border-[var(--hype-line)] px-8 py-3 text-sm font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)]"
                    >
                      View post on {video.platform}
                    </a>
                  ) : (
                    <div className="mt-8">
                      <button
                        type="button"
                        disabled
                        className="rounded-lg border border-[var(--hype-line)] px-8 py-3 text-sm font-semibold text-[var(--hype-muted)] opacity-60"
                      >
                        View post on {video.platform}
                      </button>
                      <p className="mt-2 text-xs text-[var(--hype-muted)]">
                        Post link unavailable.
                      </p>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
      <p className="mt-7 text-xs text-[var(--hype-muted)]">
        Showing {videos.length} published{" "}
        {videos.length === 1 ? "post" : "posts"}
      </p>
    </div>
  );
}
