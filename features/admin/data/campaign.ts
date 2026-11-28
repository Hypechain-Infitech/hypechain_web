export const everydayRituals = {
  name: "Everyday Rituals",
  brand: "Aster Studio",
  budget: "$24,000",
  creators: 12,
  status: "Active",
  reference: "CMP-2184",
  policy: "Policy clear",
  dates: "12 Nov ? 12 Dec 2026",
  brandOwner: "Olivia Bennett ? Aster Studio",
  channels: "Instagram ? TikTok",
  assignedAdmin: "Sam Rivera",
  lastUpdated: "15 Nov 2026 ? 10:22 UTC",
  overview: "Creator-led stories celebrating everyday routines.",
  deliverables: 36,
  brief: [
    "Show authentic daily rituals featuring Aster products.",
    "1 reel + 2 stories per creator ? Paid partnership disclosure required.",
    "Funding received ? No active policy flags ? Usage rights: 90 days.",
  ],
  onTrack: 8,
  awaitingReview: 4,
  collaborations: [
    {
      creator: "Maya Chen",
      deliverable: "Instagram reel",
      due: "18 Nov",
      status: "Active",
    },
    {
      creator: "Noah Williams",
      deliverable: "Instagram story",
      due: "19 Nov",
      status: "Active",
    },
    {
      creator: "Ava Scott",
      deliverable: "Instagram reel",
      due: "20 Nov",
      status: "In review",
    },
  ],
};

export const campaigns = [
  everydayRituals,
  {
    name: "Move Together",
    brand: "Forme Athletics",
    budget: "$18,500",
    creators: 8,
    status: "Active",
  },
  {
    name: "At Home, Naturally",
    brand: "Kinfolk",
    budget: "$32,000",
    creators: 16,
    status: "Active",
  },
  {
    name: "Winter Essentials",
    brand: "Studio North",
    budget: "$12,000",
    creators: 6,
    status: "Review",
  },
  {
    name: "City in Motion",
    brand: "Urban Theory",
    budget: "$28,000",
    creators: 14,
    status: "Pending",
  },
  {
    name: "The Daily Edit",
    brand: "Muse Beauty",
    budget: "$16,800",
    creators: 10,
    status: "Completed",
  },
  {
    name: "Slow Weekend",
    brand: "Sunday Goods",
    budget: "$9,500",
    creators: 5,
    status: "Active",
  },
];

export const stats = [
  {
    label: "Active campaigns",
    value: "248",
    detail: "32 launched this month",
    tone: "text-[var(--hype-muted)]",
  },
  {
    label: "Pending approval",
    value: "16",
    detail: "6 awaiting policy review",
    tone: "text-[var(--hype-amber)]",
  },
  {
    label: "Completed this month",
    value: "86",
    detail: "+14.7% vs previous month",
    tone: "text-[var(--hype-green)]",
  },
  {
    label: "Total campaign budget",
    value: "$1.24M",
    detail: "Across all active campaigns",
    tone: "text-[var(--hype-muted)]",
  },
];
