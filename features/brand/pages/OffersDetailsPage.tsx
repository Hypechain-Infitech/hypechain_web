"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCheck,
  Clock3,
  Download,
  FileCheck2,
  FileText,
  LockKeyhole,
  MessageCircle,
  MoreHorizontal,
  Paperclip,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import {
  initialOffers,
  type BrandOfferStatus as OfferStatus,
} from "../data/offers";

const statusClass: Record<OfferStatus, string> = {
  "Awaiting response":
    "pending border-[var(--hype-line)] bg-[color-mix(in_srgb,var(--hype-amber)_12%,var(--hype-surface))] text-[var(--hype-amber)]",
  "In negotiation":
    "negotiation border-[var(--hype-line)] bg-[var(--hype-soft)] text-[var(--hype-pink2)]",
  "Ready to sign":
    "ready border-[var(--hype-line)] bg-[var(--hype-soft)] text-[var(--hype-pink2)]",
  Signed:
    "signed border-[var(--hype-line)] bg-[var(--hype-green-soft)] text-[var(--hype-green)]",
  Active:
    "active border-[var(--hype-line)] bg-[var(--hype-green-soft)] text-[var(--hype-green)]",
  Completed:
    "completed border-[var(--hype-line)] bg-[var(--hype-surface2)] text-[var(--hype-muted)]",
  Terminated: "terminated border-[var(--hype-line)] bg-red-500/10 text-red-500",
};

const lifecycle = [
  "Offer created",
  "Negotiation",
  "Agreement ready",
  "Signed & active",
];

export default function OfferDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const offer =
    initialOffers.find((item) => item.id === id) ?? initialOffers[0];
  const [status, setStatus] = useState(offer.status);
  const [note, setNote] = useState("");
  const [activity, setActivity] = useState([
    {
      author: "You",
      time: "Today, 10:42 AM",
      message:
        "Thanks Jade — we love the creative direction. Could we add one quick story frame featuring the product close-up?",
    },
    {
      author: "Jade Williams",
      time: "Today, 9:18 AM",
      message:
        "I can make that work. Updated the deliverables and added a usage window of 90 days.",
    },
  ]);
  const [notice, setNotice] = useState("");
  const notify = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2800);
  };
  const changeStatus = (next: OfferStatus) => {
    setStatus(next);
    notify(`Offer ${offer.id} updated to ${next.toLowerCase()}`);
  };
  const sendNote = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!note.trim()) return;
    setActivity((current) => [
      { author: "You", time: "Just now", message: note.trim() },
      ...current,
    ]);
    setNote("");
    notify("Message added to the offer thread");
  };

  const currentStep =
    status === "Awaiting response"
      ? 0
      : status === "In negotiation"
        ? 1
        : status === "Ready to sign"
          ? 2
          : 3;

  return (
    <>
      <section>
        <div className="page-content w-[min(100%,_1450px)] m-[0_auto] p-[36px_42px_28px] max-[1100px]:pr-[25px] max-[1100px]:pl-[25px] max-[760px]:p-[26px_16px_20px] offer-detail-content pt-[26px] max-[760px]:p-[21px_16px_20px]">
          <div className="offer-detail-title mb-[22px] flex flex-col gap-3 [&_h1]:mt-[10px] [&_.page-subtitle_strong]:text-[var(--hype-muted)] [&_.page-subtitle_strong]:font-[600] max-[760px]:mb-4 max-[760px]:[&_h1]:text-[25px] max-[440px]:[&_h1]:text-[22px]">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="eyebrow flex items-center gap-2 text-[var(--hype-muted)] text-[10px] font-[750] tracking-[1.2px] max-[440px]:text-[10px]">
                  <span className="eyebrow-line inline-block w-[15px] h-[2px] rounded-[2px] bg-[var(--hype-pink)]" />
                  CAMPAIGN OFFER{" "}
                  <span className="offer-id-label ml-[5px] p-[3px_6px] border border-[var(--hype-line)] rounded-[4px] text-[var(--hype-muted)] text-[10px] tracking-[.2px]">
                    {offer.id}
                  </span>
                </div>
                <h1 className="mt-3 text-3xl font-semibold">
                  {offer.campaign}
                </h1>
                <p className="page-subtitle m-[0] text-[var(--hype-muted)] text-[14px] max-[760px]:max-w-[410px] max-[760px]:text-[13px] max-[440px]:max-w-65 max-[440px]:text-[12px]">
                  A creator partnership with <strong>{offer.creator}</strong>
                </p>
              </div>
              <Link
                href="/brand/offers"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-2 text-sm font-semibold text-[var(--hype-text)] shadow-sm hover:border-[var(--hype-pink)]"
              >
                <ArrowLeft size={16} /> Back to offers
              </Link>
            </div>
            <span
              className={`status-pill inline-flex self-start items-center gap-[6px] p-[4px_8px] border border-transparent rounded-[20px] text-[10px] font-[600] whitespace-nowrap ${statusClass[status]} `}
            >
              <span className="status-dot w-[5px] h-[5px] rounded-[50%] bg-current" />
              {status}
            </span>
          </div>

          <div className="detail-layout grid grid-cols-[minmax(0,_1.72fr)_minmax(270px,_.88fr)] [align-items:start] gap-4 max-[1100px]:grid-cols-[minmax(0,_1.4fr)_minmax(250px,_.9fr)] max-[760px]:grid-cols-[1fr] max-[760px]:gap-3">
            <div className="detail-main-column flex min-w-[0] flex-col gap-[14px]">
              <section className="detail-card border border-[var(--hype-line)] rounded-[9px] bg-[var(--hype-surface)] p-[19px] max-[440px]:p-[15px] creator-summary-card">
                <div className="creator-summary flex items-center gap-3">
                  <span
                    className={`creator-avatar grid w-[33px] h-[33px] shrink-0 place-items-center [border:1px_solid_rgb(0_0_0_/_4%)] rounded-[50%] text-[12px] font-[700] [&.violet]:bg-[var(--hype-soft)] [&.violet]:text-[var(--hype-pink2)] [&.blue]:bg-[var(--hype-soft)] [&.blue]:text-[var(--hype-pink2)] [&.orange]:bg-[color-mix(in_srgb,var(--hype-amber)_12%,var(--hype-surface))] [&.orange]:text-[var(--hype-amber)] [&.green]:bg-[var(--hype-green-soft)] [&.green]:text-[var(--hype-green)] [&.rose]:bg-[var(--hype-soft)] [&.rose]:text-[var(--hype-pink2)] [&.slate]:bg-[var(--hype-surface2)] [&.slate]:text-[var(--hype-muted)] [&.pink]:bg-[var(--hype-soft)] [&.pink]:text-[var(--hype-pink2)] creator-detail-avatar w-11 h-11 text-[14px] ${offer.avatar} `}
                  >
                    {offer.initials}
                  </span>
                  <div className="creator-summary-copy flex min-w-[0] flex-1 flex-col gap-[1px] [&_h2]:m-[1px_0_0] [&_h2]:text-[var(--hype-text)] [&_h2]:text-[14px] [&_h2]:font-[680] [&_>_span:last-child]:text-[var(--hype-muted)] [&_>_span:last-child]:text-[12px]">
                    <span className="detail-overline text-[var(--hype-muted)] text-[10px] font-[700] tracking-[.7px]">
                      CREATOR
                    </span>
                    <h2>{offer.creator}</h2>
                    <span>
                      {offer.handle}{" "}
                      <span className="verified-mark inline-grid w-[13px] h-[13px] place-items-center rounded-[50%] bg-[var(--hype-green-soft)] text-[var(--hype-green)] [vertical-align:-2px]">
                        <Check size={11} />
                      </span>
                    </span>
                  </div>
                  <button
                    className="outline-button inline-flex items-center justify-center gap-2 min-h-[39px] p-[0_14px] border border-transparent rounded-[7px] text-[14px] font-[650] transition-[background_.15s_ease,_transform_.15s_ease] border-[var(--hype-line)] bg-[var(--hype-surface)] text-[var(--hype-muted)] [&:hover]:bg-[var(--hype-soft)] creator-message-button min-h-8 p-[0_10px] text-[12px] max-[440px]:gap-[5px] max-[440px]:min-h-[30px] max-[440px]:p-[0_8px] max-[440px]:text-[10px]"
                    onClick={() =>
                      notify("Messaging opens from the HypeChain inbox")
                    }
                  >
                    <MessageCircle size={15} />
                    Message
                  </button>
                </div>
                <div className="creator-meta grid grid-cols-[repeat(3,_minmax(0,_1fr))] gap-[10px] mt-[17px] pt-[14px] border-t border-[var(--hype-line)] [&_>_div]:flex [&_>_div]:min-w-[0] [&_>_div]:flex-col [&_>_div]:gap-1 [&_>_div_>_span]:text-[var(--hype-muted)] [&_>_div_>_span]:text-[10px] [&_>_div_>_span]:font-[700] [&_>_div_>_span]:tracking-[.55px] [&_strong]:flex [&_strong]:items-center [&_strong]:gap-[5px] [&_strong]:overflow-hidden [&_strong]:text-[var(--hype-text)] [&_strong]:text-[12px] [&_strong]:font-[600] [&_strong]:[text-overflow:ellipsis] [&_strong]:whitespace-nowrap [&_strong_svg]:text-[var(--hype-muted)] max-[440px]:grid-cols-[1fr_1fr] max-[440px]:[row-gap:12px] max-[440px]:[&_>_div:last-child]:[grid-column:span_2]">
                  <div>
                    <span>CAMPAIGN</span>
                    <strong>{offer.campaign}</strong>
                  </div>
                  <div>
                    <span>OFFER SENT</span>
                    <strong>Jun 16, 2025</strong>
                  </div>
                  <div>
                    <span>DELIVERY DUE</span>
                    <strong>
                      <CalendarDays size={13} />
                      {offer.due}
                    </strong>
                  </div>
                </div>
              </section>

              <section className="detail-card border border-[var(--hype-line)] rounded-[9px] bg-[var(--hype-surface)] p-[19px] max-[440px]:p-[15px] terms-card">
                <div className="detail-card-heading flex items-center justify-between gap-[10px] mb-4 [&_h2]:m-[3px_0_0] [&_h2]:text-[var(--hype-text)] [&_h2]:text-[14px] [&_h2]:font-[680] [&_h2]:tracking-[-.2px]">
                  <div>
                    <span className="detail-overline text-[var(--hype-muted)] text-[10px] font-[700] tracking-[.7px]">
                      THE COLLABORATION
                    </span>
                    <h2>Offer terms</h2>
                  </div>
                  <button
                    className="quiet-action inline-flex items-center gap-[5px] p-[5px_7px] border-0 rounded-[5px] bg-transparent text-[var(--hype-muted)] text-[12px] [&:hover]:bg-[var(--hype-soft)] [&:hover]:text-[var(--hype-pink2)]"
                    onClick={() =>
                      notify(
                        "Editing terms will be available when connected to your workspace",
                      )
                    }
                  >
                    <MoreHorizontal size={18} />
                    <span>Edit terms</span>
                  </button>
                </div>
                <div className="deliverables-block flex items-start gap-3 p-[14px] border border-[var(--hype-line)] rounded-[7px] bg-[var(--hype-soft)] [&_>_div:last-child]:flex [&_>_div:last-child]:flex-col [&_>_div:last-child]:gap-[3px] [&_strong]:text-[var(--hype-text)] [&_strong]:text-[14px] [&_strong]:font-[650] [&_p]:m-[0] [&_p]:text-[var(--hype-muted)] [&_p]:text-[12px]">
                  <div className="deliverable-icon grid w-8 h-8 shrink-0 place-items-center rounded-[7px] bg-[var(--hype-soft)] text-[var(--hype-pink2)]">
                    <Sparkles size={17} />
                  </div>
                  <div>
                    <span className="term-label text-[var(--hype-muted)] text-[10px] font-[700] tracking-[.7px]">
                      DELIVERABLES
                    </span>
                    <strong>{offer.deliverables}</strong>
                    <p>
                      Original content published to the creator&apos;s social
                      channels.
                    </p>
                  </div>
                </div>
                <div className="terms-grid grid grid-cols-[repeat(2,_minmax(0,_1fr))] gap-[0] m-[12px_0_15px]">
                  <div className="term-item flex min-h-19 flex-col justify-center gap-[3px] p-[8px_10px] border-b border-[var(--hype-line)] [&:nth-child(odd)]:pl-[0] [&:nth-child(n+3)]:[border-bottom:0] [&_strong]:text-[var(--hype-text)] [&_strong]:text-[14px] [&_strong]:font-[650] [&_small]:text-[var(--hype-muted)] [&_small]:text-[10px]">
                    <span className="term-label text-[var(--hype-muted)] text-[10px] font-[700] tracking-[.7px]">
                      CREATOR FEE
                    </span>
                    <strong>${offer.amount.toLocaleString()}</strong>
                    <small>One-time collaboration fee</small>
                  </div>
                  <div className="term-item flex min-h-19 flex-col justify-center gap-[3px] p-[8px_10px] border-b border-[var(--hype-line)] [&:nth-child(odd)]:pl-[0] [&:nth-child(n+3)]:[border-bottom:0] [&_strong]:text-[var(--hype-text)] [&_strong]:text-[14px] [&_strong]:font-[650] [&_small]:text-[var(--hype-muted)] [&_small]:text-[10px]">
                    <span className="term-label text-[var(--hype-muted)] text-[10px] font-[700] tracking-[.7px]">
                      USAGE RIGHTS
                    </span>
                    <strong>90 days · Organic</strong>
                    <small>Brand social channels only</small>
                  </div>
                  <div className="term-item flex min-h-19 flex-col justify-center gap-[3px] p-[8px_10px] border-b border-[var(--hype-line)] [&:nth-child(odd)]:pl-[0] [&:nth-child(n+3)]:[border-bottom:0] [&_strong]:text-[var(--hype-text)] [&_strong]:text-[14px] [&_strong]:font-[650] [&_small]:text-[var(--hype-muted)] [&_small]:text-[10px]">
                    <span className="term-label text-[var(--hype-muted)] text-[10px] font-[700] tracking-[.7px]">
                      EXCLUSIVITY
                    </span>
                    <strong>30 days</strong>
                    <small>Category exclusivity</small>
                  </div>
                  <div className="term-item flex min-h-19 flex-col justify-center gap-[3px] p-[8px_10px] border-b border-[var(--hype-line)] [&:nth-child(odd)]:pl-[0] [&:nth-child(n+3)]:[border-bottom:0] [&_strong]:text-[var(--hype-text)] [&_strong]:text-[14px] [&_strong]:font-[650] [&_small]:text-[var(--hype-muted)] [&_small]:text-[10px]">
                    <span className="term-label text-[var(--hype-muted)] text-[10px] font-[700] tracking-[.7px]">
                      PAYMENT TERMS
                    </span>
                    <strong>Net 30</strong>
                    <small>After content approval</small>
                  </div>
                </div>
                <div className="campaign-brief p-[13px] border border-[var(--hype-line)] rounded-[7px] [&_>_p]:m-[12px_0_10px] [&_>_p]:text-[var(--hype-muted)] [&_>_p]:text-[12px] [&_>_p]:leading-[1.6]">
                  <div className="brief-heading flex items-center gap-[9px] [&_>_div]:flex [&_>_div]:min-w-[0] [&_>_div]:flex-1 [&_>_div]:flex-col [&_>_div]:gap-[1px] [&_strong]:text-[var(--hype-text)] [&_strong]:text-[12px] [&_strong]:font-[650] [&_small]:overflow-hidden [&_small]:text-[var(--hype-muted)] [&_small]:text-[10px] [&_small]:[text-overflow:ellipsis] [&_small]:whitespace-nowrap [&_button]:grid [&_button]:w-7 [&_button]:h-7 [&_button]:place-items-center [&_button]:border-0 [&_button]:rounded-[5px] [&_button]:bg-transparent [&_button]:text-[var(--hype-muted)] [&_button:hover]:bg-[var(--hype-soft)] [&_button:hover]:text-[var(--hype-pink2)]">
                    <span className="brief-icon grid w-[30px] h-8 shrink-0 place-items-center rounded-[6px] bg-[var(--hype-soft)] text-[var(--hype-pink2)]">
                      <FileText size={15} />
                    </span>
                    <div>
                      <strong>Campaign brief</strong>
                      <small>Summer-in-motion-brief.pdf · 2.4 MB</small>
                    </div>
                    <button
                      aria-label="Download campaign brief"
                      onClick={() =>
                        notify("Secure document delivery is not connected yet")
                      }
                    >
                      <Download size={16} />
                    </button>
                  </div>
                  <p>
                    Show your community how movement fits into real life. Keep
                    it candid, colorful, and unmistakably you.
                  </p>
                  <div className="brief-tags flex flex-wrap gap-[5px] [&_span]:p-[3px_7px] [&_span]:rounded-[4px] [&_span]:bg-[var(--hype-surface2)] [&_span]:text-[var(--hype-muted)] [&_span]:text-[10px]">
                    <span>Creator-led</span>
                    <span>Summer launch</span>
                    <span>Organic usage</span>
                  </div>
                </div>
              </section>

              <section className="detail-card border border-[var(--hype-line)] rounded-[9px] bg-[var(--hype-surface)] p-[19px] max-[440px]:p-[15px] discussion-card">
                <div className="detail-card-heading flex items-center justify-between gap-[10px] mb-4 [&_h2]:m-[3px_0_0] [&_h2]:text-[var(--hype-text)] [&_h2]:text-[14px] [&_h2]:font-[680] [&_h2]:tracking-[-.2px] discussion-heading mb-[9px]">
                  <div>
                    <span className="detail-overline text-[var(--hype-muted)] text-[10px] font-[700] tracking-[.7px]">
                      KEEP IT MOVING
                    </span>
                    <h2>
                      Negotiation{" "}
                      <span className="discussion-count inline-grid min-w-[18px] h-[18px] ml-1 place-items-center rounded-[5px] bg-[var(--hype-soft)] text-[var(--hype-muted)] text-[10px] [vertical-align:1px]">
                        {activity.length}
                      </span>
                    </h2>
                  </div>
                  <span className="secure-thread inline-flex items-center gap-[5px] text-[var(--hype-muted)] text-[10px]">
                    <LockKeyhole size={13} />
                    Private thread
                  </span>
                </div>
                <div className="activity-feed flex flex-col">
                  {activity.map((entry, index) => (
                    <article
                      className="activity-entry flex gap-[9px] p-[12px_0] border-b border-[var(--hype-line)]"
                      key={`${entry.author}-${entry.time}-${index}`}
                    >
                      <span
                        className={`feed-avatar grid w-7 h-7 shrink-0 place-items-center rounded-[50%] text-[10px] font-[700] ${entry.author === "You" ? "you-avatar bg-[var(--hype-soft)] text-[var(--hype-pink2)]" : "creator-feed-avatar bg-[var(--hype-soft)] text-[var(--hype-pink2)]"} `}
                      >
                        {entry.author === "You" ? "NS" : offer.initials}
                      </span>
                      <div className="activity-entry-content min-w-[0] flex-1 [&_p]:m-[4px_0_0] [&_p]:text-[var(--hype-muted)] [&_p]:text-[12px] [&_p]:leading-[1.6]">
                        <div className="activity-meta flex [align-items:baseline] gap-2 [&_strong]:text-[var(--hype-text)] [&_strong]:text-[12px] [&_strong]:font-[650] [&_span]:text-[var(--hype-muted)] [&_span]:text-[10px]">
                          <strong>{entry.author}</strong>
                          <span>{entry.time}</span>
                        </div>
                        <p>{entry.message}</p>
                      </div>
                    </article>
                  ))}
                </div>
                <form
                  className="message-composer flex items-center gap-[6px] mt-3 p-[5px] border border-[var(--hype-line)] rounded-[7px] [&_input]:min-w-[0] [&_input]:flex-1 [&_input]:p-[5px_6px] [&_input]:border-0 [&_input]:outline-none [&_input]:bg-transparent [&_input]:text-[var(--hype-text)] [&_input]:text-[12px] [&_input::placeholder]:text-[var(--hype-muted)]"
                  onSubmit={sendNote}
                >
                  <label
                    className="sr-only absolute w-[1px] h-[1px] overflow-hidden [clip:rect(0,_0,_0,_0)] whitespace-nowrap [clip-path:inset(50%)]"
                    htmlFor="offer-note"
                  >
                    Write a message
                  </label>
                  <input
                    id="offer-note"
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                    placeholder="Write a message about this offer..."
                  />
                  <button
                    className="attach-action grid w-[29px] h-[29px] shrink-0 place-items-center border-0 rounded-[5px] bg-transparent text-[var(--hype-muted)] [&:hover]:bg-[var(--hype-surface2)]"
                    type="button"
                    aria-label="Attach a document"
                    onClick={() =>
                      notify(
                        "Secure document upload will be connected to storage",
                      )
                    }
                  >
                    <Paperclip size={16} />
                  </button>
                  <button
                    className="send-action grid w-[29px] h-[29px] shrink-0 place-items-center border-0 rounded-[5px] bg-transparent text-[var(--hype-muted)] bg-[var(--hype-soft)] text-white [&:disabled]:bg-[var(--hype-soft)] [&:disabled]:text-[var(--hype-muted)] [&:disabled]:[cursor:not-allowed]"
                    type="submit"
                    aria-label="Send message"
                    disabled={!note.trim()}
                  >
                    <Send size={15} />
                  </button>
                </form>
              </section>
            </div>

            <aside className="detail-side-column flex min-w-[0] flex-col gap-[14px] max-[760px]:grid max-[760px]:grid-cols-[1fr_1fr] max-[760px]:[align-items:start] max-[760px]:gap-[10px] max-[440px]:flex">
              <section className="detail-card border border-[var(--hype-line)] rounded-[9px] bg-[var(--hype-surface)] p-[19px] max-[440px]:p-[15px] lifecycle-card [&_.detail-card-heading]:mb-[15px] max-[760px]:[grid-row:span_2]">
                <div className="detail-card-heading flex items-center justify-between gap-[10px] mb-4 [&_h2]:m-[3px_0_0] [&_h2]:text-[var(--hype-text)] [&_h2]:text-[14px] [&_h2]:font-[680] [&_h2]:tracking-[-.2px]">
                  <div>
                    <span className="detail-overline text-[var(--hype-muted)] text-[10px] font-[700] tracking-[.7px]">
                      AGREEMENT LIFECYCLE
                    </span>
                    <h2>Progress</h2>
                  </div>
                  <LockKeyhole
                    size={15}
                    className="muted-lock text-[var(--hype-muted)]"
                  />
                </div>
                <div className="detail-lifecycle flex flex-col">
                  {lifecycle.map((step, index) => (
                    <div
                      className={`detail-lifecycle-step relative flex gap-[10px] min-h-[53px] [&:not(:last-child)::after]:absolute [&:not(:last-child)::after]:top-[21px] [&:not(:last-child)::after]:left-[9px] [&:not(:last-child)::after]:w-[1px] [&:not(:last-child)::after]:h-8 [&:not(:last-child)::after]:bg-[var(--hype-surface2)] [&:not(:last-child)::after]:content-[''] [&.is-done_.lifecycle-marker]:border-[var(--hype-line)] [&.is-done_.lifecycle-marker]:bg-[var(--hype-green-soft)] [&.is-done_.lifecycle-marker]:text-[var(--hype-green)] [&.is-current_.lifecycle-marker]:border-[var(--hype-line)] [&.is-current_.lifecycle-marker]:bg-[var(--hype-soft)] [&.is-current_.lifecycle-marker]:text-[var(--hype-pink2)] [&_>_div]:flex [&_>_div]:min-w-[0] [&_>_div]:flex-col [&_>_div]:gap-[2px] [&_>_div]:pt-[1px] [&_strong]:text-[var(--hype-muted)] [&_strong]:text-[12px] [&_strong]:font-[600] [&.is-current_strong]:text-[var(--hype-text)] [&.is-done_strong]:text-[var(--hype-text)] [&_small]:text-[var(--hype-muted)] [&_small]:text-[10px] ${index < currentStep ? "is-done" : index === currentStep ? "is-current" : ""} `}
                      key={step}
                    >
                      <span className="lifecycle-marker z-[1] grid w-[19px] h-[19px] shrink-0 place-items-center border border-[var(--hype-line)] rounded-[50%] bg-[var(--hype-surface)] text-[var(--hype-muted)] text-[10px]">
                        {index < currentStep ? <Check size={13} /> : index + 1}
                      </span>
                      <div>
                        <strong>{step}</strong>
                        <small>
                          {index === 0
                            ? "Created Jun 16 by Northstar"
                            : index === 1
                              ? status === "In negotiation"
                                ? "Waiting on final terms"
                                : "Terms discussed"
                              : index === 2
                                ? status === "Ready to sign"
                                  ? "Ready for both signatures"
                                  : "Review terms and sign"
                                : status === "Signed" ||
                                    status === "Active" ||
                                    status === "Completed"
                                  ? "Agreement executed"
                                  : `Target delivery ${offer.due}`}
                        </small>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="lifecycle-note flex items-center gap-[6px] mt-[1px] p-[9px] rounded-[5px] bg-[var(--hype-soft)] text-[var(--hype-muted)] text-[10px] [&_svg]:text-[var(--hype-pink2)]">
                  <Clock3 size={14} />
                  <span>
                    {status === "In negotiation"
                      ? "Last activity 12 minutes ago"
                      : `Next milestone: ${lifecycle[Math.min(currentStep + 1, 3)]}`}
                  </span>
                </div>
              </section>

              <section className="detail-card border border-[var(--hype-line)] rounded-[9px] bg-[var(--hype-surface)] p-[19px] max-[440px]:p-[15px] value-card flex flex-col gap-[10px]">
                <span className="detail-overline text-[var(--hype-muted)] text-[10px] font-[700] tracking-[.7px]">
                  TOTAL OFFER VALUE
                </span>
                <strong className="value-total m-[-3px_0_2px] text-[var(--hype-text)] text-[27px] font-[700] tracking-[-1px]">
                  ${offer.amount.toLocaleString()}
                </strong>
                <div className="value-breakdown flex items-center justify-between text-[var(--hype-muted)] text-[10px] [&_strong]:text-[var(--hype-text)] [&_strong]:text-[10px] [&_strong]:font-[600]">
                  <span>Creator fee</span>
                  <strong>${offer.amount.toLocaleString()}</strong>
                </div>
                <div className="value-breakdown flex items-center justify-between text-[var(--hype-muted)] text-[10px] [&_strong]:text-[var(--hype-text)] [&_strong]:text-[10px] [&_strong]:font-[600]">
                  <span>Paid media</span>
                  <strong>$0</strong>
                </div>
                <div className="value-divider h-[1px] bg-[var(--hype-surface2)]" />
                <div className="value-breakdown flex items-center justify-between text-[var(--hype-muted)] text-[10px] [&_strong]:text-[var(--hype-text)] [&_strong]:text-[10px] [&_strong]:font-[600] value-total-row text-[var(--hype-text)] font-[650] [&_strong]:text-[var(--hype-text)] [&_strong]:text-[13px]">
                  <span>Total</span>
                  <strong>${offer.amount.toLocaleString()}</strong>
                </div>
                <div className="secure-payment-note flex items-center gap-[6px] mt-[2px] p-[9px] rounded-[5px] bg-[var(--hype-green-soft)] text-[var(--hype-green)] text-[10px]">
                  <ShieldCheck size={14} />
                  Payment released after approval
                </div>
              </section>

              <section className="detail-card border border-[var(--hype-line)] rounded-[9px] bg-[var(--hype-surface)] p-[19px] max-[440px]:p-[15px] agreement-file-card p-[15px] [&_>_p]:m-[9px_0] [&_>_p]:text-[var(--hype-muted)] [&_>_p]:text-[10px] max-[760px]:[grid-column:auto]">
                <div className="agreement-file-heading flex items-center gap-[9px] [&_>_div]:flex [&_>_div]:min-w-[0] [&_>_div]:flex-1 [&_>_div]:flex-col [&_>_div]:gap-[3px] [&_strong]:overflow-hidden [&_strong]:text-[var(--hype-text)] [&_strong]:text-[10px] [&_strong]:font-[650] [&_strong]:[text-overflow:ellipsis] [&_strong]:whitespace-nowrap [&_.icon-button]:w-[27px] [&_.icon-button]:h-[27px]">
                  <span className="agreement-file-icon grid w-[31px] h-[34px] shrink-0 place-items-center rounded-[6px] bg-[var(--hype-soft)] text-[var(--hype-pink2)]">
                    <FileCheck2 size={17} />
                  </span>
                  <div>
                    <span className="detail-overline text-[var(--hype-muted)] text-[10px] font-[700] tracking-[.7px]">
                      AGREEMENT
                    </span>
                    <strong>Collaboration agreement</strong>
                  </div>
                  <button
                    className="icon-button relative inline-grid w-[35px] h-[35px] place-items-center border-0 rounded-[7px] bg-transparent text-[var(--hype-muted)] [&:hover]:bg-[var(--hype-surface2)] [&_svg]:w-[18px] [&_svg]:h-[18px] [&_svg]:stroke-[1.8]"
                    aria-label="Agreement actions"
                    onClick={() => notify("Agreement options")}
                  >
                    <MoreHorizontal />
                  </button>
                </div>
                <p>
                  {status === "Signed" || status === "Active"
                    ? "Signed agreement · PDF"
                    : "Draft agreement · Updated just now"}
                </p>
                <button
                  className="agreement-view-button flex items-center gap-[5px] p-[0] border-0 bg-transparent text-[var(--hype-pink2)] text-[10px] font-[650]"
                  onClick={() =>
                    notify(
                      "Agreement preview will be available once secure document storage is connected",
                    )
                  }
                >
                  View agreement <ArrowRight size={14} />
                </button>
              </section>

              <section className="detail-card border border-[var(--hype-line)] rounded-[9px] bg-[var(--hype-surface)] p-[19px] max-[440px]:p-[15px] access-card flex items-start gap-[10px] p-[13px] bg-[var(--hype-soft)] [&_strong]:text-[var(--hype-text)] [&_strong]:text-[10px] [&_strong]:font-[650] [&_p]:m-[3px_0_0] [&_p]:text-[var(--hype-muted)] [&_p]:text-[10px] [&_p]:leading-[1.5] max-[760px]:[grid-column:auto]">
                <div className="access-icon grid w-7 h-7 shrink-0 place-items-center rounded-[6px] bg-[var(--hype-green-soft)] text-[var(--hype-green)]">
                  <ShieldCheck size={16} />
                </div>
                <div>
                  <strong>Private by design</strong>
                  <p>
                    Only you and {offer.creator} can access this offer and its
                    shared documents.
                  </p>
                </div>
              </section>
            </aside>
          </div>

          <div className="offer-page-actions sticky bottom-0 z-[4] flex min-h-[66px] w-full items-center justify-between gap-3 border-t border-[var(--hype-line)] bg-[var(--hype-surface)]/95 px-5 py-2.5 backdrop-blur-[12px] max-[760px]:min-h-[62px] max-[760px]:px-[14px] max-[760px]:py-2">
            <div className="offer-action-context flex items-center gap-[7px] text-[var(--hype-muted)] text-[10px] [&_svg]:text-[var(--hype-pink2)] max-[760px]:hidden">
              <ArrowDownLeft size={16} />
              <span>Changes are visible to both collaborators.</span>
            </div>
            <div className="offer-action-buttons flex items-center gap-2 [&_.primary-button]:min-h-[35px] [&_.primary-button]:text-[12px] [&_.outline-button]:min-h-[35px] [&_.outline-button]:text-[12px] max-[760px]:w-full max-[760px]:justify-end max-[760px]:[&_.outline-button]:min-h-[37px] max-[760px]:[&_.primary-button]:min-h-[37px] max-[440px]:gap-[5px] max-[440px]:[&_.outline-button]:gap-[5px] max-[440px]:[&_.outline-button]:p-[0_9px] max-[440px]:[&_.outline-button]:text-[10px] max-[440px]:[&_.primary-button]:gap-[5px] max-[440px]:[&_.primary-button]:p-[0_9px] max-[440px]:[&_.primary-button]:text-[10px]">
              {status === "In negotiation" && (
                <button
                  className="outline-button inline-flex items-center justify-center gap-2 min-h-[39px] p-[0_14px] border border-transparent rounded-[7px] text-[14px] font-[650] transition-[background_.15s_ease,_transform_.15s_ease] border-[var(--hype-line)] bg-[var(--hype-surface)] text-[var(--hype-muted)] [&:hover]:bg-[var(--hype-soft)]"
                  onClick={() =>
                    notify("A revision request was added to the offer thread")
                  }
                >
                  <MessageCircle size={15} />
                  Request changes
                </button>
              )}
              {(status === "In negotiation" ||
                status === "Awaiting response") && (
                <button
                  className="primary-button inline-flex items-center justify-center gap-2 min-h-[39px] p-[0_14px] border border-transparent rounded-[7px] text-[14px] font-[650] transition-[background_.15s_ease,_transform_.15s_ease] bg-[var(--hype-pink)] text-white shadow-[0_2px_4px_rgb(70_58_180_/_15%)] hover:bg-[var(--hype-pink2)] hover:-translate-y-px"
                  onClick={() => changeStatus("Ready to sign")}
                >
                  <Check size={16} />
                  Accept terms
                </button>
              )}
              {status === "Ready to sign" && (
                <button
                  className="primary-button inline-flex items-center justify-center gap-2 min-h-[39px] p-[0_14px] border border-transparent rounded-[7px] text-[14px] font-[650] transition-[background_.15s_ease,_transform_.15s_ease] bg-[var(--hype-pink)] text-white shadow-[0_2px_4px_rgb(70_58_180_/_15%)] hover:bg-[var(--hype-pink2)] hover:-translate-y-px"
                  onClick={() => changeStatus("Signed")}
                >
                  <FileCheck2 size={16} />
                  Sign agreement
                </button>
              )}
              {status === "Signed" && (
                <button
                  className="primary-button inline-flex items-center justify-center gap-2 min-h-[39px] p-[0_14px] border border-transparent rounded-[7px] text-[14px] font-[650] transition-[background_.15s_ease,_transform_.15s_ease] bg-[var(--hype-pink)] text-white shadow-[0_2px_4px_rgb(70_58_180_/_15%)] hover:bg-[var(--hype-pink2)] hover:-translate-y-px"
                  onClick={() => changeStatus("Active")}
                >
                  <CheckCheck size={16} />
                  Mark as active
                </button>
              )}
              {status === "Active" && (
                <button
                  className="primary-button inline-flex items-center justify-center gap-2 min-h-[39px] p-[0_14px] border border-transparent rounded-[7px] text-[14px] font-[650] transition-[background_.15s_ease,_transform_.15s_ease] bg-[var(--hype-pink)] text-white shadow-[0_2px_4px_rgb(70_58_180_/_15%)] hover:bg-[var(--hype-pink2)] hover:-translate-y-px"
                  onClick={() => changeStatus("Completed")}
                >
                  <CheckCheck size={16} />
                  Mark completed
                </button>
              )}
              {!["Completed", "Terminated"].includes(status) && (
                <button
                  className="terminate-link inline-flex items-center gap-1 p-2 border-0 bg-transparent text-[var(--hype-pink2)] text-[10px] max-[440px]:text-[10px]"
                  onClick={() => changeStatus("Terminated")}
                >
                  <X size={14} />
                  Terminate offer
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
      {notice && (
        <div
          className="toast-message fixed right-6 bottom-6 z-[30] flex items-center gap-[9px] p-[12px_16px] border border-[var(--hype-line)] rounded-[8px] bg-[var(--hype-surface)] text-[var(--hype-text)] shadow-[0_8px_25px_rgb(25_25_45_/_12%)] text-[13px] animate-[fade-in_.15s_ease] [&_svg]:text-[var(--hype-green)] offer-detail-toast bottom-[78px]"
          role="status"
        >
          <Check size={16} />
          {notice}
        </div>
      )}
    </>
  );
}
