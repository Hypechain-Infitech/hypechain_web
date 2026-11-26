export const statuses = [
  { label: "Action needed", count: 1 },
  { label: "Accepted", count: 3 },
  { label: "Declined", count: 1 },
  { label: "Expired", count: 1 },
] as const;

export type Status = (typeof statuses)[number]["label"];

export const partnerships = [
  { id: "forme-move-together", campaign: "Forme · Move Together", fee: "$1,250", accepted: "2 Nov", status: "Active collaboration" },
  { id: "kinfolk-at-home", campaign: "Kinfolk · At Home", fee: "$1,500", accepted: "1 Nov", status: "Active collaboration" },
  { id: "pace-city-miles", campaign: "Pace · City Miles", fee: "$1,250", accepted: "8 Oct", status: "Completed" },
];

export const pendingOffer = {
  id: "offer-00841",
  status: "Awaiting your decision",
  campaign: "Aster · Everyday Rituals",
  deliverables: "1 Reel + 2 Stories",
  rights: "Organic rights for 90 days",
  expiry: "7 Nov, 23:59 UTC",
  fee: "$1,500",
  feeDescription: "Fixed creator fee",
} as const;

