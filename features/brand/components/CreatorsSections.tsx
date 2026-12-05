import Image from "next/image";
import Link from "next/link";
import { creatorContracts, creators } from "@/features/brand/data/creators";
import type { collaborations } from "@/features/creator/data/collaborations";

export default function CreatorsSections({
  collaboration,
}: {
  collaboration: (typeof collaborations)[number];
}) {
  const participants = creatorContracts
    .filter((contract) => contract.campaign === collaboration.campaign.name)
    .flatMap((contract) => {
      const creator = creators.find((item) => item.id === contract.creatorId);
      return creator ? [{ creator, status: contract.status }] : [];
    });
  return (
    <section className="mt-7">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold">Campaign creators</h2>
          <p className="mt-2 text-sm text-[var(--hype-muted)]">
            Creators with a collaboration in {collaboration.campaign.name}.
          </p>
        </div>
        <p className="text-xs text-[var(--hype-muted)]">
          {participants.length}{" "}
          {participants.length === 1 ? "creator" : "creators"}
        </p>
      </div>
      {participants.length ? (
        <>
        <div className="mt-5 space-y-4 sm:hidden">
          {participants.map(({ creator, status }) => (
            <article key={`${creator.id}-${status}`} className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  {creator.image ? <Image src={creator.image} alt="" width={40} height={40} className="h-10 w-10 shrink-0 rounded-lg object-cover" /> : <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[var(--hype-soft)]">{creator.name?.[0] ?? "?"}</span>}
                  <h3 className="font-medium">{creator.name}</h3>
                </div>
                <span className={`shrink-0 rounded-md px-2.5 py-1.5 text-xs ${status === "active" ? "bg-[var(--hype-green-soft)] text-[var(--hype-green)]" : "bg-[var(--hype-surface2)] text-[var(--hype-muted)]"}`}>{status === "active" ? "Active" : "Ended"}</span>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm"><div><dt className="text-[var(--hype-muted)]">Account</dt><dd className="mt-1 break-words">{creator.instagram ?? creator.tiktok ?? "Not available"}</dd></div><div><dt className="text-[var(--hype-muted)]">Followers</dt><dd className="mt-1">{new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(creator.followers)}</dd></div></dl>
              <Link href={`/brand/collaborations/${encodeURIComponent(collaboration.id)}/collab?creator=${encodeURIComponent(creator.id)}`} aria-label={`View ${creator.name}`} className="mt-4 block w-full rounded-lg border border-[var(--hype-line)] px-3 py-2 text-center text-sm font-medium text-[var(--hype-pink2)] hover:border-[var(--hype-pink)]">View</Link>
            </article>
          ))}
        </div>
        <div className="mt-5 hidden overflow-x-auto rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] sm:block">
          <table className="w-full min-w-[620px] text-left text-[13px]">
            <thead className="text-[10px] uppercase text-[var(--hype-muted)]">
              <tr>
                {[
                  "Creator",
                  "Account",
                  "Followers",
                  "Collaboration status",
                  "Action",
                ].map((heading) => (
                  <th
                    scope="col"
                    key={heading}
                    className="px-5 py-4 font-medium"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {participants.map(({ creator, status }) => (
                <tr
                  key={`${creator.id}-${status}`}
                  className="border-t border-[var(--hype-line)]"
                >
                  <th scope="row" className="px-5 py-5 font-medium">
                    <div className="flex items-center gap-3">
                      {creator.image ? (
                        <Image
                          src={creator.image}
                          alt=""
                          width={40}
                          height={40}
                          className="h-10 w-10 rounded-lg object-cover"
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="grid h-10 w-10 place-items-center rounded-lg bg-[var(--hype-soft)]"
                        >
                          {creator.name?.[0] ?? "?"}
                        </span>
                      )}
                      <span>{creator.name}</span>
                    </div>
                  </th>
                  <td className="px-5 py-5 text-[var(--hype-muted)]">
                    {creator.instagram ?? creator.tiktok ?? "Not available"}
                  </td>
                  <td className="px-5 py-5 text-[var(--hype-muted)]">
                    {new Intl.NumberFormat("en-US", {
                      notation: "compact",
                      maximumFractionDigits: 1,
                    }).format(creator.followers)}
                  </td>
                  <td className="px-5 py-5">
                    <span
                      className={`rounded-md px-2.5 py-1.5 text-xs ${status === "active" ? "bg-[var(--hype-green-soft)] text-[var(--hype-green)]" : "bg-[var(--hype-surface2)] text-[var(--hype-muted)]"}`}
                    >
                      {status === "active" ? "Active" : "Ended"}
                    </span>
                  </td>
                  <td className="px-5 py-5">
                    <Link
                      href={`/brand/collaborations/${encodeURIComponent(collaboration.id)}/collab?creator=${encodeURIComponent(creator.id)}`}
                      aria-label={`View ${creator.name}`}
                      className="inline-block whitespace-nowrap rounded-lg border border-[var(--hype-line)] px-3 py-2 font-medium text-[var(--hype-pink2)] hover:border-[var(--hype-pink)]"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </>
      ) : (
        <p className="mt-5 rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 text-sm text-[var(--hype-muted)]">
          No creator collaborations are available for this campaign in the
          sample data.
        </p>
      )}
      <p className="mt-4 text-xs text-[var(--hype-muted)]">
        Sample collaboration data.
      </p>
    </section>
  );
}
