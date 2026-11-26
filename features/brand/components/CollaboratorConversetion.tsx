"use client";
import { useState } from "react";
import { asterConversation } from "@/features/creator/data/collaborationOverview";
import type { collaborations } from "@/features/creator/data/collaborations";

export default function CollaboratorConversation({
  collaboration,
}: {
  collaboration: (typeof collaborations)[number];
}) {
  const [message, setMessage] = useState("");
  const conversation =
    collaboration.id === "aster-everyday-rituals" ? asterConversation : null;
  return (
    <div className="mt-8 grid items-start gap-6 lg:grid-cols-[2fr_0.9fr]">
      <section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
        <h2 className="text-xl font-semibold">
          {collaboration.brand} campaign team
        </h2>
        <p className="mt-3 text-xs text-[var(--hype-muted)]">
          {conversation?.contact ?? "Campaign team details are unavailable"}
        </p>
        <div className="mt-10 space-y-7">
          {conversation ? (
            conversation.messages.map((item) => (
              <article
                key={item.id}
                className={`max-w-[90%] rounded-xl p-4 ${item.outgoing ? "ml-auto bg-[var(--hype-soft)]" : "bg-[var(--hype-surface2)]"}`}
              >
                <p
                  className={`text-xs ${item.outgoing ? "text-[var(--hype-pink2)]" : "text-[var(--hype-muted)]"}`}
                >
                  {item.sender} · {item.date}
                </p>
                <p className="mt-4 text-sm leading-6">{item.body}</p>
              </article>
            ))
          ) : (
            <p className="text-sm text-[var(--hype-muted)]">
              No messages are available in this preview.
            </p>
          )}
        </div>
        <p className="mt-10 text-xs text-[var(--hype-amber)]">
          Only Studio can record an approval. Chat messages do not approve
          content.
        </p>
        <label
          htmlFor="campaign-message"
          className="mt-10 block text-sm font-medium"
        >
          Reply to the campaign team
        </label>
        <textarea
          id="campaign-message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Write a message..."
          className="mt-3 min-h-20 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface2)] p-3 text-sm outline-none focus:border-[var(--hype-pink)]"
        />
        <div className="mt-5 flex justify-end">
          <button
            type="button"
            disabled
            title="Messaging is not connected"
            className="cursor-not-allowed rounded-lg bg-[var(--hype-pink)] px-10 py-3 text-[13px] font-semibold text-white opacity-50"
          >
            Send message
          </button>
        </div>
        <p className="mt-3 text-xs text-[var(--hype-muted)]">
          Messaging is not connected; drafts stay on this page and are not sent.
        </p>
      </section>
      <aside className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 lg:min-h-[364px]">
        <h2 className="text-lg font-semibold">One shared conversation</h2>
        <p className="mt-8 text-sm leading-6 text-[var(--hype-muted)]">
          Keep deliverable questions, timelines, and brand feedback together.
        </p>
        <p className="mt-12 text-sm leading-6 text-[var(--hype-muted)]">
          For compensation disputes or private account issues, contact Hypechain
          support.
        </p>
        <button
          type="button"
          disabled
          title="Support is not connected"
          className="mt-12 w-full cursor-not-allowed rounded-lg border border-[var(--hype-line)] px-4 py-3 text-[13px] font-semibold text-[var(--hype-muted)] opacity-50"
        >
          Get support
        </button>
      </aside>
    </div>
  );
}
