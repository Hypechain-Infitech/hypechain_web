"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCheck,
  ChevronRight,
  Clock3,
  FileCheck2,
  FileText,
  Handshake,
  ListFilter,
  LockKeyhole,
  MessageCircle,
  Plus,
  Search,
  ShieldCheck,
  TrendingUp,
  X,
} from "lucide-react";
import {
  initialOffers,
  type BrandOffer as Offer,
  type BrandOfferStatus as Status,
} from "../data/offers";

const statusStyles: Record<Status, string> = {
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
const filters = [
  "All offers",
  "Needs attention",
  "In negotiation",
  "Ready to sign",
  "Active",
];

function StatusPill({ status }: { status: Status }) {
  return (
    <span
      className={`status-pill inline-flex items-center gap-[6px] p-[4px_8px] border border-transparent rounded-[20px] text-[10px] font-[600] whitespace-nowrap ${statusStyles[status]} `}
    >
      <span className="status-dot w-[5px] h-[5px] rounded-[50%] bg-current" />
      {status}
    </span>
  );
}

export default function Page() {
  const [offers, setOffers] = useState(initialOffers);
  const [filter, setFilter] = useState("All offers");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Offer | null>(null);
  const [toast, setToast] = useState("");

  const visibleOffers = useMemo(
    () =>
      offers.filter((offer) => {
        const matchesQuery =
          `${offer.creator} ${offer.campaign} ${offer.id} ${offer.status}`
            .toLowerCase()
            .includes(query.toLowerCase());
        const matchesFilter =
          filter === "All offers" ||
          (filter === "Needs attention" &&
            ["Awaiting response", "Ready to sign"].includes(offer.status)) ||
          offer.status === filter;
        return matchesQuery && matchesFilter;
      }),
    [offers, filter, query],
  );

  const announce = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  };
  const updateStatus = (offer: Offer, status: Status) => {
    setOffers((current) =>
      current.map((item) =>
        item.id === offer.id ? { ...item, status, updated: "Just now" } : item,
      ),
    );
    setSelected({ ...offer, status, updated: "Just now" });
    announce(`Offer ${offer.id} moved to ${status.toLowerCase()}`);
  };
  return (
    <div>
      <section>
        <div className="page-content w-[min(100%,_1450px)] m-[0_auto] p-[36px_42px_28px] max-[1100px]:pr-[25px] max-[1100px]:pl-[25px] max-[760px]:p-[26px_16px_20px]">
          <div className="page-heading flex items-end justify-between gap-5 mb-[27px] max-[760px]:items-start max-[760px]:mb-[21px] max-[760px]:[&_>_.primary-button]:min-h-[35px] max-[760px]:[&_>_.primary-button]:p-[0_10px] max-[760px]:[&_>_.primary-button]:text-[12px] max-[760px]:[&_>_.primary-button]:whitespace-nowrap max-[440px]:gap-[9px] max-[440px]:[&_>_.primary-button]:gap-[5px] max-[440px]:[&_>_.primary-button]:text-[0] max-[440px]:[&_>_.primary-button_svg]:w-[18px] max-[440px]:[&_>_.primary-button_svg]:h-[18px]">
            <div>
              <div className="eyebrow flex items-center gap-2 text-[var(--hype-muted)] text-[10px] font-[750] tracking-[1.2px] max-[440px]:text-[10px]">
                <span className="eyebrow-line inline-block w-[15px] h-[2px] rounded-[2px] bg-[var(--hype-pink)]" />
                PARTNERSHIPS
              </div>
              <h1 className="mt-3 text-3xl font-semibold">Brand offers</h1>
              <p className="page-subtitle m-[0] text-[var(--hype-muted)] text-[14px] max-[760px]:max-w-[410px] max-[760px]:text-[13px] max-[440px]:max-w-65 max-[440px]:text-[12px]">
                Create and manage creator partnerships, from first offer to
                final sign-off.
              </p>
            </div>
            <Link
              href="/brand/offers/create"
              className="primary-button inline-flex items-center justify-center gap-2 min-h-[39px] p-[0_14px] border border-transparent rounded-[7px] text-[14px] font-[650] transition-[background_.15s_ease,_transform_.15s_ease] bg-[var(--hype-pink)] text-white shadow-[0_2px_4px_rgb(70_58_180_/_15%)] hover:bg-[var(--hype-pink2)] hover:-translate-y-px"
            >
              <Plus size={17} />
              Create offer
            </Link>
          </div>

          <div className="summary-grid grid grid-cols-[repeat(4,_minmax(0,_1fr))] gap-[14px] mb-[30px] max-[1100px]:grid-cols-[repeat(2,_minmax(0,_1fr))] max-[760px]:gap-[9px] max-[760px]:mb-5">
            <article className="summary-card min-h-[127px] p-[15px_17px] border border-[var(--hype-line)] rounded-[9px] bg-[var(--hype-surface)] [&_p]:m-[2px_0_0] [&_p]:text-[var(--hype-muted)] [&_p]:text-[12px] max-[760px]:min-h-[110px] max-[760px]:p-3 max-[760px]:[&_p]:text-[10px] max-[440px]:min-h-26">
              <div className="summary-heading flex items-center justify-between text-[var(--hype-muted)] text-[13px] font-[550] max-[760px]:text-[12px] max-[440px]:gap-1 max-[440px]:text-[10px]">
                <span>Offers this month</span>
                <span className="summary-icon grid w-[29px] h-[29px] place-items-center rounded-[8px] [&_svg]:w-[15px] [&_svg]:h-[15px] max-[440px]:w-[25px] max-[440px]:h-[25px] violet-icon bg-[var(--hype-soft)] text-[var(--hype-pink2)]">
                  <FileText />
                </span>
              </div>
              <div className="summary-value flex items-center gap-[9px] mt-[9px] text-[var(--hype-text)] text-[25px] font-[680] tracking-[-.9px] max-[760px]:text-[22px] max-[440px]:text-[20px]">
                24{" "}
                <span className="summary-change inline-flex items-center gap-[3px] p-[3px_5px] rounded-[5px] bg-[var(--hype-green-soft)] text-[var(--hype-green)] text-[10px] font-[700] tracking-[0]">
                  <TrendingUp size={13} />
                  18%
                </span>
              </div>
              <p>vs. 20 last month</p>
            </article>
            <article className="summary-card min-h-[127px] p-[15px_17px] border border-[var(--hype-line)] rounded-[9px] bg-[var(--hype-surface)] [&_p]:m-[2px_0_0] [&_p]:text-[var(--hype-muted)] [&_p]:text-[12px] max-[760px]:min-h-[110px] max-[760px]:p-3 max-[760px]:[&_p]:text-[10px] max-[440px]:min-h-26">
              <div className="summary-heading flex items-center justify-between text-[var(--hype-muted)] text-[13px] font-[550] max-[760px]:text-[12px] max-[440px]:gap-1 max-[440px]:text-[10px]">
                <span>Awaiting your action</span>
                <span className="summary-icon grid w-[29px] h-[29px] place-items-center rounded-[8px] [&_svg]:w-[15px] [&_svg]:h-[15px] max-[440px]:w-[25px] max-[440px]:h-[25px] amber-icon bg-[color-mix(in_srgb,var(--hype-amber)_12%,var(--hype-surface))] text-[var(--hype-amber)]">
                  <Clock3 />
                </span>
              </div>
              <div className="summary-value flex items-center gap-[9px] mt-[9px] text-[var(--hype-text)] text-[25px] font-[680] tracking-[-.9px] max-[760px]:text-[22px] max-[440px]:text-[20px]">
                3
              </div>
              <p>2 need a response today</p>
            </article>
            <article className="summary-card min-h-[127px] p-[15px_17px] border border-[var(--hype-line)] rounded-[9px] bg-[var(--hype-surface)] [&_p]:m-[2px_0_0] [&_p]:text-[var(--hype-muted)] [&_p]:text-[12px] max-[760px]:min-h-[110px] max-[760px]:p-3 max-[760px]:[&_p]:text-[10px] max-[440px]:min-h-26">
              <div className="summary-heading flex items-center justify-between text-[var(--hype-muted)] text-[13px] font-[550] max-[760px]:text-[12px] max-[440px]:gap-1 max-[440px]:text-[10px]">
                <span>In negotiation</span>
                <span className="summary-icon grid w-[29px] h-[29px] place-items-center rounded-[8px] [&_svg]:w-[15px] [&_svg]:h-[15px] max-[440px]:w-[25px] max-[440px]:h-[25px] blue-icon bg-[var(--hype-soft)] text-[var(--hype-pink2)]">
                  <Handshake />
                </span>
              </div>
              <div className="summary-value flex items-center gap-[9px] mt-[9px] text-[var(--hype-text)] text-[25px] font-[680] tracking-[-.9px] max-[760px]:text-[22px] max-[440px]:text-[20px]">
                5
              </div>
              <p>Across 3 campaigns</p>
            </article>
            <article className="summary-card min-h-[127px] p-[15px_17px] border border-[var(--hype-line)] rounded-[9px] bg-[var(--hype-surface)] [&_p]:m-[2px_0_0] [&_p]:text-[var(--hype-muted)] [&_p]:text-[12px] max-[760px]:min-h-[110px] max-[760px]:p-3 max-[760px]:[&_p]:text-[10px] max-[440px]:min-h-26">
              <div className="summary-heading flex items-center justify-between text-[var(--hype-muted)] text-[13px] font-[550] max-[760px]:text-[12px] max-[440px]:gap-1 max-[440px]:text-[10px]">
                <span>Committed spend</span>
                <span className="summary-icon grid w-[29px] h-[29px] place-items-center rounded-[8px] [&_svg]:w-[15px] [&_svg]:h-[15px] max-[440px]:w-[25px] max-[440px]:h-[25px] green-icon bg-[var(--hype-green-soft)] text-[var(--hype-green)]">
                  <CheckCheck />
                </span>
              </div>
              <div className="summary-value flex items-center gap-[9px] mt-[9px] text-[var(--hype-text)] text-[25px] font-[680] tracking-[-.9px] max-[760px]:text-[22px] max-[440px]:text-[20px]">
                $18.4k
              </div>
              <p>Across signed offers</p>
            </article>
          </div>

          <section className="offers-section overflow-hidden border border-[var(--hype-line)] rounded-[10px] bg-[var(--hype-surface)]">
            <div className="section-heading flex items-center justify-between p-[19px_20px_17px] [&_h2]:flex [&_h2]:items-center [&_h2]:gap-2 [&_h2]:m-[0] [&_h2]:text-[var(--hype-text)] [&_h2]:text-[15px] [&_h2]:font-[680] [&_h2]:tracking-[-.2px] [&_p]:m-[3px_0_0] [&_p]:text-[var(--hype-muted)] [&_p]:text-[13px] max-[760px]:p-[15px] max-[440px]:[&_p]:text-[12px]">
              <div>
                <h2>
                  Your offers{" "}
                  <span className="total-count grid min-w-[21px] h-5 place-items-center rounded-[6px] bg-[var(--hype-soft)] text-[var(--hype-muted)] text-[12px] font-[600]">
                    {visibleOffers.length}
                  </span>
                </h2>
                <p>Every collaboration, all in one place.</p>
              </div>
              <button
                className="outline-button inline-flex items-center justify-center gap-2 min-h-[39px] p-[0_14px] border border-transparent rounded-[7px] text-[14px] font-[650] transition-[background_.15s_ease,_transform_.15s_ease] border-[var(--hype-line)] bg-[var(--hype-surface)] text-[var(--hype-muted)] [&:hover]:bg-[var(--hype-soft)] export-button min-h-[33px] p-[0_11px] text-[13px] max-[440px]:min-h-[30px] max-[440px]:p-[0_8px] max-[440px]:text-[12px]"
                onClick={() => announce("Your offer report is being prepared")}
              >
                <FileText size={15} />
                Export
              </button>
            </div>
            <div className="filter-row flex items-center justify-between gap-3 p-[0_20px] border-b border-[var(--hype-line)] max-[1100px]:pr-[14px] max-[1100px]:pl-[14px] max-[760px]:flex-wrap max-[760px]:gap-[2px] max-[760px]:p-[0_14px_9px]">
              <div
                className="filter-tabs flex items-center gap-[23px] [align-self:stretch] max-[1100px]:gap-[15px] max-[760px]:w-full max-[760px]:gap-[18px] max-[760px]:overflow-x-auto"
                role="tablist"
                aria-label="Filter offers"
              >
                {filters.map((item) => (
                  <button
                    key={item}
                    role="tab"
                    aria-selected={filter === item}
                    className={`filter-tab relative inline-flex items-center gap-[6px] min-h-[43px] p-[0] border-0 bg-transparent text-[var(--hype-muted)] text-[13px] whitespace-nowrap [&:hover]:text-[var(--hype-text)] [&.filter-active]:text-[var(--hype-pink2)] [&.filter-active]:font-[650] max-[1100px]:text-[12px] max-[760px]:min-h-10 ${filter === item ? "filter-active [&::after]:absolute [&::after]:right-[0] [&::after]:bottom-[-1px] [&::after]:left-[0] [&::after]:h-[2px] [&::after]:rounded-[2px_2px_0_0] [&::after]:bg-[var(--hype-soft)] [&::after]:content-['']" : ""} `}
                    onClick={() => setFilter(item)}
                  >
                    {item}
                    {item === "Needs attention" && (
                      <span className="tab-badge grid w-[17px] h-[17px] place-items-center rounded-[5px] bg-[color-mix(in_srgb,var(--hype-amber)_12%,var(--hype-surface))] text-[var(--hype-amber)] text-[10px]">
                        3
                      </span>
                    )}
                  </button>
                ))}
              </div>
              <div className="table-tools flex items-center gap-2 max-[760px]:w-full">
                <label className="search-box flex w-[194px] h-8 items-center gap-[7px] p-[0_8px] border border-[var(--hype-line)] rounded-[6px] text-[var(--hype-muted)] [&_input]:w-full [&_input]:min-w-[0] [&_input]:border-0 [&_input]:outline-none [&_input]:bg-transparent [&_input]:text-[var(--hype-text)] [&_input]:text-[12px] [&_input::placeholder]:text-[var(--hype-muted)] [&_kbd]:shrink-0 [&_kbd]:p-[2px_4px] [&_kbd]:border [&_kbd]:border-[var(--hype-line)] [&_kbd]:rounded-[3px] [&_kbd]:text-[var(--hype-muted)] [&_kbd]:text-[10px] max-[760px]:w-[auto] max-[760px]:flex-1">
                  <Search size={16} />
                  <input
                    aria-label="Search offers"
                    placeholder="Search offers..."
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                  />
                  <kbd>⌘ K</kbd>
                </label>
                <button
                  className="icon-button relative inline-grid w-[35px] h-[35px] place-items-center border-0 rounded-[7px] bg-transparent text-[var(--hype-muted)] [&:hover]:bg-[var(--hype-surface2)] [&_svg]:w-[18px] [&_svg]:h-[18px] [&_svg]:stroke-[1.8] filter-button w-[33px] h-8 border border-[var(--hype-line)] rounded-[6px] [&_svg]:w-[15px]"
                  aria-label="More filters"
                  onClick={() => announce("Showing all campaigns")}
                >
                  <ListFilter />
                </button>
              </div>
            </div>

            <div className="table-wrap overflow-x-auto">
              <table className="offers-table w-full border-collapse text-left [&_thead]:bg-[var(--hype-surface2)] [&_th]:h-[37px] [&_th]:text-[var(--hype-muted)] [&_th]:text-[10px] [&_th]:font-[650] [&_th]:tracking-[.55px] [&_th]:whitespace-nowrap [&_th:first-child]:w-10 [&_th:first-child]:pl-5 [&_td:first-child]:w-10 [&_td:first-child]:pl-5 [&_th:last-child]:w-10 [&_th:last-child]:pr-[15px] [&_td:last-child]:w-10 [&_td:last-child]:pr-[15px] [&_td]:h-[62px] [&_td]:border-t [&_td]:border-[var(--hype-line)] [&_td]:text-[var(--hype-text)] [&_td]:text-[13px] [&_td]:whitespace-nowrap [&_tbody_tr]:cursor-pointer [&_tbody_tr]:transition-[background_.12s_ease] [&_tbody_tr:hover]:bg-[var(--hype-soft)] [&_input[type='checkbox']]:w-[14px] [&_input[type='checkbox']]:h-[14px] [&_input[type='checkbox']]:accent-[var(--hype-pink)] [&_input[type='checkbox']]:cursor-pointer max-[760px]:min-w-[790px]">
                <thead>
                  <tr>
                    <th>
                      <input type="checkbox" aria-label="Select all offers" />
                    </th>
                    <th>CREATOR</th>
                    <th>CAMPAIGN</th>
                    <th>OFFER VALUE</th>
                    <th>STATUS</th>
                    <th>LAST UPDATED</th>
                    <th>
                      <span className="sr-only absolute w-[1px] h-[1px] overflow-hidden [clip:rect(0,_0,_0,_0)] whitespace-nowrap [clip-path:inset(50%)]">
                        Open offer
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {visibleOffers.map((offer) => (
                    <tr
                      key={offer.id}
                      onClick={() => setSelected(offer)}
                      tabIndex={0}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") setSelected(offer);
                      }}
                    >
                      <td onClick={(event) => event.stopPropagation()}>
                        <input
                          type="checkbox"
                          aria-label={`Select offer ${offer.id}`}
                        />
                      </td>
                      <td>
                        <div className="creator-cell flex items-center gap-[9px]">
                          <span
                            className={`creator-avatar grid w-[33px] h-[33px] shrink-0 place-items-center [border:1px_solid_rgb(0_0_0_/_4%)] rounded-[50%] text-[12px] font-[700] [&.violet]:bg-[var(--hype-soft)] [&.violet]:text-[var(--hype-pink2)] [&.blue]:bg-[var(--hype-soft)] [&.blue]:text-[var(--hype-pink2)] [&.orange]:bg-[color-mix(in_srgb,var(--hype-amber)_12%,var(--hype-surface))] [&.orange]:text-[var(--hype-amber)] [&.green]:bg-[var(--hype-green-soft)] [&.green]:text-[var(--hype-green)] [&.rose]:bg-[var(--hype-soft)] [&.rose]:text-[var(--hype-pink2)] [&.slate]:bg-[var(--hype-surface2)] [&.slate]:text-[var(--hype-muted)] [&.pink]:bg-[var(--hype-soft)] [&.pink]:text-[var(--hype-pink2)] ${offer.avatar} `}
                          >
                            {offer.initials}
                          </span>
                          <span className="creator-text flex flex-col gap-[1px] [&_strong]:text-[var(--hype-text)] [&_strong]:text-[13px] [&_strong]:font-[620] [&_small]:text-[var(--hype-muted)] [&_small]:text-[12px]">
                            <strong>{offer.creator}</strong>
                            <small>{offer.handle}</small>
                          </span>
                        </div>
                      </td>
                      <td>
                        <div className="campaign-cell flex flex-col gap-[1px] [&_strong]:text-[var(--hype-text)] [&_strong]:text-[13px] [&_strong]:font-[620] [&_small]:text-[var(--hype-muted)] [&_small]:text-[12px]">
                          <strong>{offer.campaign}</strong>
                          <small>{offer.deliverables}</small>
                        </div>
                      </td>
                      <td>
                        <span className="offer-amount text-[var(--hype-text)] text-[13px] font-[650]">
                          ${offer.amount.toLocaleString()}
                        </span>
                      </td>
                      <td>
                        <StatusPill status={offer.status} />
                      </td>
                      <td>
                        <span className="updated-cell text-[var(--hype-muted)] text-[12px]">
                          {offer.updated}
                        </span>
                      </td>
                      <td>
                        <Link
                          className="row-open grid w-[25px] h-[25px] place-items-center border-0 rounded-[5px] bg-transparent text-[var(--hype-muted)] [&:hover]:bg-[var(--hype-soft)] [&:hover]:text-[var(--hype-pink2)]"
                          href={`/brand/offers/${offer.id}`}
                          aria-label={`View full details for offer ${offer.id}`}
                          onClick={(event) => event.stopPropagation()}
                        >
                          <ChevronRight size={17} />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {visibleOffers.length === 0 && (
                <div className="empty-state flex min-h-50 flex-col items-center justify-center gap-[7px] text-[var(--hype-muted)] [&_strong]:text-[var(--hype-text)] [&_strong]:text-[14px] [&_span]:text-[13px] [&_button]:mt-1 [&_button]:border-0 [&_button]:bg-transparent [&_button]:text-[var(--hype-pink2)] [&_button]:text-[13px]">
                  <Search size={22} />
                  <strong>No offers found</strong>
                  <span>Try a different search or filter.</span>
                  <button
                    onClick={() => {
                      setQuery("");
                      setFilter("All offers");
                    }}
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>
            <div className="table-footer flex items-center justify-between min-h-12 p-[0_20px] border-t border-[var(--hype-line)] text-[var(--hype-muted)] text-[12px] [&_strong]:text-[var(--hype-muted)] [&_strong]:font-[600]">
              <span>
                Showing{" "}
                <strong>
                  {visibleOffers.length ? 1 : 0}–{visibleOffers.length}
                </strong>{" "}
                of <strong>{offers.length}</strong> offers
              </span>
              <div className="pagination flex gap-[5px] [&_button]:grid [&_button]:w-[27px] [&_button]:h-[27px] [&_button]:place-items-center [&_button]:border [&_button]:border-[var(--hype-line)] [&_button]:rounded-[5px] [&_button]:bg-[var(--hype-surface)] [&_button]:text-[var(--hype-muted)] [&_button:disabled]:text-[var(--hype-muted)] [&_button:disabled]:cursor-default [&_.page-number]:border-[var(--hype-line)] [&_.page-number]:bg-[var(--hype-soft)] [&_.page-number]:text-[var(--hype-pink2)] [&_.page-number]:text-[12px] [&_.page-number]:font-[650]">
                <button disabled aria-label="Previous page">
                  <ArrowLeft size={15} />
                </button>
                <button className="page-number">1</button>
                <button
                  aria-label="Next page"
                  onClick={() =>
                    announce("You are viewing all available offers")
                  }
                >
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </section>

          <div className="security-note flex items-center gap-[7px] p-[15px_2px] text-[var(--hype-muted)] text-[12px] [&_svg]:text-[var(--hype-muted)] [&_button]:inline-flex [&_button]:items-center [&_button]:gap-1 [&_button]:p-[0] [&_button]:border-0 [&_button]:bg-transparent [&_button]:text-[var(--hype-pink2)] [&_button]:text-[12px] max-[760px]:flex-wrap max-[760px]:[&_button]:ml-[21px]">
            <ShieldCheck size={15} />
            <span>Your agreements are encrypted and securely stored.</span>
            <button
              onClick={() =>
                announce(
                  "Documents are only visible to authorized collaborators",
                )
              }
            >
              Learn about document security <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </section>

      {selected && (
        <div
          className="overlay fixed inset-0 z-[20] flex justify-end bg-[rgb(29_29_40_/_28%)] animate-[fade-in_.15s_ease]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelected(null);
          }}
        >
          <aside
            className="detail-panel flex w-[min(440px,_100%)] h-full flex-col overflow-y-auto bg-[var(--hype-surface)] p-[25px_26px_20px] shadow-[-10px_0_40px_rgb(30_30_50_/_10%)] animate-[slide-in_.2s_ease] max-[440px]:pr-5 max-[440px]:pl-5"
            aria-label="Offer details"
          >
            <div className="detail-header [&_>_div]:flex [&_>_div]:items-center [&_>_div]:justify-between [&_>_.status-pill]:[align-self:flex-start] [&_>_.status-pill]:mt-[9px]">
              <div>
                <span className="detail-kicker text-[var(--hype-muted)] text-[10px] font-[750] tracking-[1px]">
                  OFFER {selected.id}
                </span>
                <button
                  className="icon-button relative inline-grid w-[35px] h-[35px] place-items-center border-0 rounded-[7px] bg-transparent text-[var(--hype-muted)] [&:hover]:bg-[var(--hype-surface2)] [&_svg]:w-[18px] [&_svg]:h-[18px] [&_svg]:stroke-[1.8]"
                  aria-label="Close details"
                  onClick={() => setSelected(null)}
                >
                  <X />
                </button>
              </div>
              <StatusPill status={selected.status} />
            </div>
            <div className="detail-person flex items-center gap-3 m-[25px_0_22px] [&_h2]:m-[0] [&_h2]:text-[var(--hype-text)] [&_h2]:text-[17px] [&_h2]:tracking-[-.4px] [&_span:not(.creator-avatar)]:text-[var(--hype-muted)] [&_span:not(.creator-avatar)]:text-[13px]">
              <span
                className={`creator-avatar grid w-[33px] h-[33px] shrink-0 place-items-center [border:1px_solid_rgb(0_0_0_/_4%)] rounded-[50%] text-[12px] font-[700] [&.violet]:bg-[var(--hype-soft)] [&.violet]:text-[var(--hype-pink2)] [&.blue]:bg-[var(--hype-soft)] [&.blue]:text-[var(--hype-pink2)] [&.orange]:bg-[color-mix(in_srgb,var(--hype-amber)_12%,var(--hype-surface))] [&.orange]:text-[var(--hype-amber)] [&.green]:bg-[var(--hype-green-soft)] [&.green]:text-[var(--hype-green)] [&.rose]:bg-[var(--hype-soft)] [&.rose]:text-[var(--hype-pink2)] [&.slate]:bg-[var(--hype-surface2)] [&.slate]:text-[var(--hype-muted)] [&.pink]:bg-[var(--hype-soft)] [&.pink]:text-[var(--hype-pink2)] large-avatar w-12 h-12 text-[14px] ${selected.avatar} `}
              >
                {selected.initials}
              </span>
              <div>
                <h2>{selected.creator}</h2>
                <span>{selected.handle}</span>
              </div>
            </div>
            <div className="detail-campaign flex flex-col gap-1 p-[15px_0] border-t border-[var(--hype-line)] border-b border-[var(--hype-line)] [&_>_span]:text-[var(--hype-muted)] [&_>_span]:text-[10px] [&_>_span]:font-[700] [&_>_span]:tracking-[.7px] [&_strong]:text-[var(--hype-text)] [&_strong]:text-[14px] [&_small]:text-[var(--hype-muted)] [&_small]:text-[12px]">
              <span>CAMPAIGN</span>
              <strong>{selected.campaign}</strong>
              <small>{selected.deliverables}</small>
            </div>
            <div className="detail-value flex flex-col gap-1 p-[17px_0] border-b border-[var(--hype-line)] text-[var(--hype-muted)] text-[13px] [&_strong]:text-[var(--hype-text)] [&_strong]:text-[24px] [&_strong]:tracking-[-.7px] [&_small]:text-[var(--hype-muted)] [&_small]:text-[12px]">
              <span>Offer value</span>
              <strong>${selected.amount.toLocaleString()}</strong>
              <small>Payment due after deliverables are approved</small>
            </div>
            <div className="detail-section p-[17px_0_15px]">
              <div className="detail-section-heading flex items-center justify-between mb-[15px] [&_h3]:m-[0] [&_h3]:text-[var(--hype-text)] [&_h3]:text-[14px] [&_h3]:font-[650] [&_svg]:text-[var(--hype-muted)]">
                <h3>Agreement lifecycle</h3>
                <LockKeyhole size={15} />
              </div>
              <div className="lifecycle flex flex-col">
                <div className="lifecycle-step relative flex gap-[11px] min-h-[49px] text-[var(--hype-muted)] [&:not(:last-child)::after]:absolute [&:not(:last-child)::after]:top-[23px] [&:not(:last-child)::after]:left-[9px] [&:not(:last-child)::after]:w-[1px] [&:not(:last-child)::after]:h-[26px] [&:not(:last-child)::after]:bg-[var(--hype-surface2)] [&:not(:last-child)::after]:content-[''] [&_>_span]:z-[1] [&_>_span]:grid [&_>_span]:w-[19px] [&_>_span]:h-[19px] [&_>_span]:shrink-0 [&_>_span]:place-items-center [&_>_span]:border [&_>_span]:border-[var(--hype-line)] [&_>_span]:rounded-[50%] [&_>_span]:bg-[var(--hype-surface)] [&_>_span]:text-[var(--hype-muted)] [&_>_span]:text-[10px] [&.done_>_span]:border-[var(--hype-line)] [&.done_>_span]:bg-[var(--hype-green-soft)] [&.done_>_span]:text-[var(--hype-green)] [&.current_>_span]:border-[var(--hype-line)] [&.current_>_span]:bg-[var(--hype-soft)] [&.current_>_span]:text-[var(--hype-pink2)] [&_div]:flex [&_div]:flex-col [&_div]:gap-[1px] [&_div]:pt-[1px] [&_strong]:text-[var(--hype-muted)] [&_strong]:text-[12px] [&_strong]:font-[600] [&_small]:text-[var(--hype-muted)] [&_small]:text-[10px] [&.done_strong]:text-[var(--hype-text)] [&.current_strong]:text-[var(--hype-text)] done">
                  <span>
                    <Check size={13} />
                  </span>
                  <div>
                    <strong>Offer created</strong>
                    <small>Jun 16 · Northstar Studio</small>
                  </div>
                </div>
                <div
                  className={`lifecycle-step relative flex gap-[11px] min-h-[49px] text-[var(--hype-muted)] [&:not(:last-child)::after]:absolute [&:not(:last-child)::after]:top-[23px] [&:not(:last-child)::after]:left-[9px] [&:not(:last-child)::after]:w-[1px] [&:not(:last-child)::after]:h-[26px] [&:not(:last-child)::after]:bg-[var(--hype-surface2)] [&:not(:last-child)::after]:content-[''] [&_>_span]:z-[1] [&_>_span]:grid [&_>_span]:w-[19px] [&_>_span]:h-[19px] [&_>_span]:shrink-0 [&_>_span]:place-items-center [&_>_span]:border [&_>_span]:border-[var(--hype-line)] [&_>_span]:rounded-[50%] [&_>_span]:bg-[var(--hype-surface)] [&_>_span]:text-[var(--hype-muted)] [&_>_span]:text-[10px] [&.done_>_span]:border-[var(--hype-line)] [&.done_>_span]:bg-[var(--hype-green-soft)] [&.done_>_span]:text-[var(--hype-green)] [&.current_>_span]:border-[var(--hype-line)] [&.current_>_span]:bg-[var(--hype-soft)] [&.current_>_span]:text-[var(--hype-pink2)] [&_div]:flex [&_div]:flex-col [&_div]:gap-[1px] [&_div]:pt-[1px] [&_strong]:text-[var(--hype-muted)] [&_strong]:text-[12px] [&_strong]:font-[600] [&_small]:text-[var(--hype-muted)] [&_small]:text-[10px] [&.done_strong]:text-[var(--hype-text)] [&.current_strong]:text-[var(--hype-text)] ${["In negotiation [border-color:#e6e1ff] [background:#f5f2ff] [color:#705cc3]", "Ready to sign", "Signed", "Active", "Completed"].includes(selected.status) ? "done" : "current"} `}
                >
                  <span>
                    {[
                      "In negotiation",
                      "Ready to sign",
                      "Signed",
                      "Active",
                      "Completed",
                    ].includes(selected.status) ? (
                      <Check size={13} />
                    ) : (
                      "2"
                    )}
                  </span>
                  <div>
                    <strong>Negotiation</strong>
                    <small>
                      {selected.status === "In negotiation"
                        ? "Changes requested · 12 min ago"
                        : "Terms discussed"}
                    </small>
                  </div>
                </div>
                <div
                  className={`lifecycle-step relative flex gap-[11px] min-h-[49px] text-[var(--hype-muted)] [&:not(:last-child)::after]:absolute [&:not(:last-child)::after]:top-[23px] [&:not(:last-child)::after]:left-[9px] [&:not(:last-child)::after]:w-[1px] [&:not(:last-child)::after]:h-[26px] [&:not(:last-child)::after]:bg-[var(--hype-surface2)] [&:not(:last-child)::after]:content-[''] [&_>_span]:z-[1] [&_>_span]:grid [&_>_span]:w-[19px] [&_>_span]:h-[19px] [&_>_span]:shrink-0 [&_>_span]:place-items-center [&_>_span]:border [&_>_span]:border-[var(--hype-line)] [&_>_span]:rounded-[50%] [&_>_span]:bg-[var(--hype-surface)] [&_>_span]:text-[var(--hype-muted)] [&_>_span]:text-[10px] [&.done_>_span]:border-[var(--hype-line)] [&.done_>_span]:bg-[var(--hype-green-soft)] [&.done_>_span]:text-[var(--hype-green)] [&.current_>_span]:border-[var(--hype-line)] [&.current_>_span]:bg-[var(--hype-soft)] [&.current_>_span]:text-[var(--hype-pink2)] [&_div]:flex [&_div]:flex-col [&_div]:gap-[1px] [&_div]:pt-[1px] [&_strong]:text-[var(--hype-muted)] [&_strong]:text-[12px] [&_strong]:font-[600] [&_small]:text-[var(--hype-muted)] [&_small]:text-[10px] [&.done_strong]:text-[var(--hype-text)] [&.current_strong]:text-[var(--hype-text)] ${["Ready to sign", "Signed", "Active", "Completed"].includes(selected.status) ? "done" : selected.status === "Ready to sign" ? "current" : ""} `}
                >
                  <span>
                    {[
                      "Ready to sign",
                      "Signed",
                      "Active",
                      "Completed",
                    ].includes(selected.status) ? (
                      <Check size={13} />
                    ) : (
                      "3"
                    )}
                  </span>
                  <div>
                    <strong>Agreement</strong>
                    <small>
                      {selected.status === "Ready to sign"
                        ? "Ready for signature"
                        : "Awaiting final terms"}
                    </small>
                  </div>
                </div>
                <div
                  className={`lifecycle-step relative flex gap-[11px] min-h-[49px] text-[var(--hype-muted)] [&:not(:last-child)::after]:absolute [&:not(:last-child)::after]:top-[23px] [&:not(:last-child)::after]:left-[9px] [&:not(:last-child)::after]:w-[1px] [&:not(:last-child)::after]:h-[26px] [&:not(:last-child)::after]:bg-[var(--hype-surface2)] [&:not(:last-child)::after]:content-[''] [&_>_span]:z-[1] [&_>_span]:grid [&_>_span]:w-[19px] [&_>_span]:h-[19px] [&_>_span]:shrink-0 [&_>_span]:place-items-center [&_>_span]:border [&_>_span]:border-[var(--hype-line)] [&_>_span]:rounded-[50%] [&_>_span]:bg-[var(--hype-surface)] [&_>_span]:text-[var(--hype-muted)] [&_>_span]:text-[10px] [&.done_>_span]:border-[var(--hype-line)] [&.done_>_span]:bg-[var(--hype-green-soft)] [&.done_>_span]:text-[var(--hype-green)] [&.current_>_span]:border-[var(--hype-line)] [&.current_>_span]:bg-[var(--hype-soft)] [&.current_>_span]:text-[var(--hype-pink2)] [&_div]:flex [&_div]:flex-col [&_div]:gap-[1px] [&_div]:pt-[1px] [&_strong]:text-[var(--hype-muted)] [&_strong]:text-[12px] [&_strong]:font-[600] [&_small]:text-[var(--hype-muted)] [&_small]:text-[10px] [&.done_strong]:text-[var(--hype-text)] [&.current_strong]:text-[var(--hype-text)] ${["Signed", "Active", "Completed"].includes(selected.status) ? "done" : ""} `}
                >
                  <span>
                    {["Signed", "Active", "Completed"].includes(
                      selected.status,
                    ) ? (
                      <Check size={13} />
                    ) : (
                      "4"
                    )}
                  </span>
                  <div>
                    <strong>Signed & active</strong>
                    <small>Due {selected.due}</small>
                  </div>
                </div>
              </div>
            </div>
            <div className="agreement-card flex items-center gap-[10px] m-[1px_0_18px] p-[11px] border border-[var(--hype-line)] rounded-[8px] [&_>_span:nth-child(2)]:flex [&_>_span:nth-child(2)]:flex-1 [&_>_span:nth-child(2)]:flex-col [&_>_span:nth-child(2)]:gap-[2px] [&_strong]:text-[var(--hype-text)] [&_strong]:text-[12px] [&_small]:text-[var(--hype-muted)] [&_small]:text-[10px] [&_button]:border-0 [&_button]:bg-transparent [&_button]:text-[var(--hype-muted)]">
              <span className="agreement-icon grid w-[31px] h-[34px] place-items-center rounded-[6px] bg-[var(--hype-soft)] text-[var(--hype-pink2)]">
                <FileCheck2 size={17} />
              </span>
              <span>
                <strong>Collaboration agreement</strong>
                <small>
                  {selected.status === "Signed" || selected.status === "Active"
                    ? "Signed document · PDF"
                    : "Draft · Updated just now"}
                </small>
              </span>
              <button
                aria-label="View agreement"
                onClick={() =>
                  announce(
                    "Agreement preview is not connected in this UI shell",
                  )
                }
              >
                <ChevronRight size={17} />
              </button>
            </div>
            <div className="detail-actions flex flex-col gap-[10px] mt-[auto] pt-2">
              {selected.status === "Ready to sign" && (
                <button
                  className="primary-button inline-flex items-center justify-center gap-2 min-h-[39px] p-[0_14px] border border-transparent rounded-[7px] text-[14px] font-[650] transition-[background_.15s_ease,_transform_.15s_ease] bg-[var(--hype-pink)] text-white shadow-[0_2px_4px_rgb(70_58_180_/_15%)] hover:bg-[var(--hype-pink2)] hover:-translate-y-px wide-button w-full"
                  onClick={() => updateStatus(selected, "Signed")}
                >
                  <FileCheck2 size={16} />
                  Sign agreement
                </button>
              )}
              {selected.status === "In negotiation" && (
                <button
                  className="primary-button inline-flex items-center justify-center gap-2 min-h-[39px] p-[0_14px] border border-transparent rounded-[7px] text-[14px] font-[650] transition-[background_.15s_ease,_transform_.15s_ease] bg-[var(--hype-pink)] text-white shadow-[0_2px_4px_rgb(70_58_180_/_15%)] hover:bg-[var(--hype-pink2)] hover:-translate-y-px wide-button w-full"
                  onClick={() => updateStatus(selected, "Ready to sign")}
                >
                  <Check size={16} />
                  Accept terms
                </button>
              )}
              {selected.status === "Awaiting response" && (
                <button
                  className="primary-button inline-flex items-center justify-center gap-2 min-h-[39px] p-[0_14px] border border-transparent rounded-[7px] text-[14px] font-[650] transition-[background_.15s_ease,_transform_.15s_ease] bg-[var(--hype-pink)] text-white shadow-[0_2px_4px_rgb(70_58_180_/_15%)] hover:bg-[var(--hype-pink2)] hover:-translate-y-px wide-button w-full"
                  onClick={() => updateStatus(selected, "In negotiation")}
                >
                  <MessageCircle size={16} />
                  Start negotiation
                </button>
              )}
              {selected.status === "Signed" && (
                <button
                  className="primary-button inline-flex items-center justify-center gap-2 min-h-[39px] p-[0_14px] border border-transparent rounded-[7px] text-[14px] font-[650] transition-[background_.15s_ease,_transform_.15s_ease] bg-[var(--hype-pink)] text-white shadow-[0_2px_4px_rgb(70_58_180_/_15%)] hover:bg-[var(--hype-pink2)] hover:-translate-y-px wide-button w-full"
                  onClick={() => updateStatus(selected, "Active")}
                >
                  <CheckCheck size={16} />
                  Mark as active
                </button>
              )}
              {["Active", "Completed"].includes(selected.status) && (
                <button
                  className="outline-button inline-flex items-center justify-center gap-2 min-h-[39px] p-[0_14px] border border-transparent rounded-[7px] text-[14px] font-[650] transition-[background_.15s_ease,_transform_.15s_ease] border-[var(--hype-line)] bg-[var(--hype-surface)] text-[var(--hype-muted)] [&:hover]:bg-[var(--hype-soft)] wide-button w-full"
                  onClick={() => updateStatus(selected, "Completed")}
                >
                  <CheckCheck size={16} />
                  Mark completed
                </button>
              )}
              {!["Completed", "Terminated"].includes(selected.status) && (
                <button
                  className="terminate-button [align-self:center] p-[7px_12px] border-0 bg-transparent text-[var(--hype-pink2)] text-[12px]"
                  onClick={() => updateStatus(selected, "Terminated")}
                >
                  Terminate offer
                </button>
              )}
            </div>
          </aside>
        </div>
      )}

      {toast && (
        <div
          className="toast-message fixed right-6 bottom-6 z-[30] flex items-center gap-[9px] p-[12px_16px] border border-[var(--hype-line)] rounded-[8px] bg-[var(--hype-surface)] text-[var(--hype-text)] shadow-[0_8px_25px_rgb(25_25_45_/_12%)] text-[13px] animate-[fade-in_.15s_ease] [&_svg]:text-[var(--hype-green)]"
          role="status"
        >
          <Check size={16} />
          {toast}
        </div>
      )}
    </div>
  );
}
