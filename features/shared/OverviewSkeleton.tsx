type Workspace = "admin" | "brand" | "creator";

const block = "rounded bg-[var(--hype-surface2)]";
const card =
  "rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5";

export default function OverviewSkeleton({
  workspace,
}: {
  workspace: Workspace;
}) {
  return (
    <div
      role="status"
      aria-label={`Loading ${workspace} overview`}
      className="mx-auto w-full max-w-[1500px] p-5 motion-safe:animate-pulse md:p-8"
    >
      <div aria-hidden="true">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-3">
            <div className={`${block} h-3 w-32`} />
            <div className={`${block} h-9 w-56 max-w-full`} />
            <div className={`${block} h-4 w-72 max-w-full`} />
          </div>
          {workspace !== "admin" && <div className={`${block} h-10 w-44`} />}
        </div>
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 md:gap-6">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className={`${card} space-y-4`}>
              <div className={`${block} h-4 w-28`} />
              <div className={`${block} h-8 w-24`} />
              <div className={`${block} h-3 w-36 max-w-full`} />
            </div>
          ))}
        </div>
        {workspace === "creator" && (
          <div className="mb-6 grid gap-6 lg:grid-cols-3">
            <div className={`${card} space-y-4 lg:col-span-2`}>
              <div className={`${block} h-3 w-24`} />
              <div className={`${block} h-6 w-64 max-w-full`} />
              <div className={`${block} h-4 w-80 max-w-full`} />
              <div className={`${block} h-9 w-36`} />
            </div>
            <div className={`${card} space-y-5`}>
              <div className={`${block} h-5 w-32`} />
              {Array.from({ length: 3 }, (_, index) => (
                <div key={index} className={`${block} h-4 w-full`} />
              ))}
            </div>
          </div>
        )}
        <div className="mb-6 grid gap-6 lg:grid-cols-3">
          <div className={`${card} lg:col-span-2`}>
            <div className={`${block} mb-6 h-5 w-40`} />
            <div className={`${block} h-56 w-full`} />
          </div>
          <div className={`${card} space-y-5`}>
            <div className={`${block} h-5 w-36`} />
            {workspace !== "admin" && (
              <div className={`${block} mx-auto h-40 w-40 rounded-full`} />
            )}
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className={`${block} h-4 w-full`} />
            ))}
          </div>
        </div>
        {workspace === "brand" && (
          <div className={`${card} mb-6 space-y-5`}>
            <div className={`${block} h-5 w-44`} />
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className={`${block} h-5 w-full`} />
            ))}
          </div>
        )}
        <div className={`${card} space-y-4`}>
          <div className={`${block} h-5 w-44`} />
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className={`${block} h-10 w-full`} />
          ))}
        </div>
      </div>
    </div>
  );
}
