"use client";

import { useEffect, useState } from "react";

export const statuses = [
  "Draft",
  "Pending",
  "Negotiating",
  "Accepted",
  "Awaiting Signature",
  "Active",
  "Completed",
  "Declined",
  "Expired",
  "Terminated",
] as const;
export type OfferStatus = (typeof statuses)[number];
export type OfferTerms = {
  amount: string;
  currency: string;
  paymentTerms: string;
  deliverables: string;
  deadline: string;
  requirements: string;
  startDate: string;
  endDate: string;
  conditions: string;
  usageRights?: string;
  exclusivity?: string;
  approval?: string;
  cancellation?: string;
  expiry?: string;
};
export type Offer = {
  id: string;
  campaign: string;
  creator: string;
  status: OfferStatus;
  terms: OfferTerms;
  versions: { terms: OfferTerms; date: string; note: string }[];
  activity: { date: string; text: string }[];
  createdAt: string;
};
const key = "hypechain-brand-offers-preview-v1";
const sampleTerms: OfferTerms = {
  amount: "1500",
  currency: "USD",
  paymentTerms: "Net 30 after all deliverables are verified.",
  deliverables: "1 Instagram Reel (30–45 seconds) and 2 Story frames.",
  deadline: "2026-11-12",
  startDate: "2026-11-01",
  endDate: "2026-11-30",
  requirements:
    "Share an authentic skincare routine and include the campaign hashtag.",
  usageRights: "Organic reposting for 90 days; no paid usage.",
  exclusivity: "None",
  approval: "Each content version requires approval before publication.",
  cancellation: "Earned work will be reviewed case by case.",
  expiry: "2026-11-07T23:59",
  conditions: "Sample terms for preview purposes.",
};
export const sampleOfferId = "sample-everyday-rituals";
const sampleOffer: Offer = {
  id: sampleOfferId,
  campaign: "Everyday Rituals",
  creator: "Maya Chen",
  status: "Draft",
  terms: sampleTerms,
  createdAt: "2026-10-31T12:00:00Z",
  versions: [
    { terms: sampleTerms, date: "2026-10-31T12:00:00Z", note: "Sample draft" },
  ],
  activity: [{ date: "2026-10-31T12:00:00Z", text: "Sample draft created" }],
};

export function useOffers() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const saved = localStorage.getItem(key);
        const stored: Offer[] = saved ? JSON.parse(saved) : [];
        setOffers(
          stored.some((offer) => offer.id === sampleOfferId)
            ? stored
            : [sampleOffer, ...stored],
        );
      } catch {
        setError("Could not read saved offers in this browser.");
      }
      setReady(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);
  function save(next: Offer[]) {
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setOffers(next);
      setError("");
      return true;
    } catch {
      setError("Could not save this offer in this browser.");
      return false;
    }
  }
  return { offers, ready, error, save };
}
export const field =
  "mt-1.5 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-3 py-2.5 text-sm font-normal outline-none focus:border-[var(--hype-pink)]";
export const card =
  "rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-5";
export const button =
  "rounded-lg bg-[var(--hype-pink)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--hype-pink2)]";
export const formatDate = (date: string) =>
  date
    ? new Date(date).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "Not specified";


export type BrandOfferStatus =
  | "Awaiting response"
  | "In negotiation"
  | "Ready to sign"
  | "Signed"
  | "Active"
  | "Completed"
  | "Terminated";
export type BrandOffer = {
  id: string;
  creator: string;
  handle: string;
  initials: string;
  avatar: string;
  campaign: string;
  deliverables: string;
  amount: number;
  status: BrandOfferStatus;
  updated: string;
  due: string;
  role: "brand" | "creator";
};
export const initialOffers: BrandOffer[] = [
  {
    id: "HC-2048",
    creator: "Jade Williams",
    handle: "@jadewilliams",
    initials: "JW",
    avatar: "violet",
    campaign: "Summer in Motion",
    deliverables: "2 Reels · 3 Stories",
    amount: 4200,
    status: "In negotiation",
    updated: "12 min ago",
    due: "Jun 24, 2025",
    role: "brand",
  },
  {
    id: "HC-2047",
    creator: "Marcus Chen",
    handle: "@marcuscreates",
    initials: "MC",
    avatar: "blue",
    campaign: "The Everyday Edit",
    deliverables: "1 TikTok · 1 Reel",
    amount: 2800,
    status: "Ready to sign",
    updated: "1 hr ago",
    due: "Jun 28, 2025",
    role: "brand",
  },
  {
    id: "HC-2046",
    creator: "Amara Okafor",
    handle: "@amaraincolor",
    initials: "AO",
    avatar: "orange",
    campaign: "Color Outside",
    deliverables: "1 YouTube · 2 Shorts",
    amount: 6500,
    status: "Awaiting response",
    updated: "3 hrs ago",
    due: "Jul 02, 2025",
    role: "brand",
  },
  {
    id: "HC-2045",
    creator: "Leo Martinez",
    handle: "@leomakesmoves",
    initials: "LM",
    avatar: "green",
    campaign: "Summer in Motion",
    deliverables: "2 Reels · 3 Stories",
    amount: 3600,
    status: "Signed",
    updated: "Yesterday",
    due: "Jun 30, 2025",
    role: "brand",
  },
  {
    id: "HC-2044",
    creator: "Priya Sharma",
    handle: "@priyastyled",
    initials: "PS",
    avatar: "rose",
    campaign: "The Everyday Edit",
    deliverables: "1 TikTok · 1 Reel",
    amount: 3100,
    status: "Active",
    updated: "Yesterday",
    due: "Jun 26, 2025",
    role: "brand",
  },
  {
    id: "HC-2043",
    creator: "Noah Brooks",
    handle: "@noahonfilm",
    initials: "NB",
    avatar: "slate",
    campaign: "Color Outside",
    deliverables: "1 YouTube · 2 Shorts",
    amount: 5400,
    status: "Completed",
    updated: "Jun 12",
    due: "Jun 12, 2025",
    role: "brand",
  },
  {
    id: "HC-2042",
    creator: "Sofia Rivera",
    handle: "@sofiasunday",
    initials: "SR",
    avatar: "pink",
    campaign: "Summer in Motion",
    deliverables: "2 Reels · 3 Stories",
    amount: 3900,
    status: "Terminated",
    updated: "Jun 10",
    due: "Jun 20, 2025",
    role: "brand",
  },
];
