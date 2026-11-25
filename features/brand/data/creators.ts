import type { User } from "@/features/authentication/types/user.types";

export type CreatorPreview = User & {
  image?: string;
  niches: string[];
  followers: number;
  engagement: number;
  location: string;
  match: number;
};

export const creators: CreatorPreview[] = [
  {
    id: "1",
    name: "Maya Chen",
    email: "maya@example.test",
    role: "creator",
    instagram: "@mayachen",
    tiktok: "@mayachen",
    image: "/creators/maya.png",
    niches: ["Lifestyle", "Skincare"],
    followers: 84200,
    engagement: 5.8,
    location: "United States",
    match: 98,
  },
  {
    id: "2",
    name: "Jasmine Brooks",
    email: "jasmine@example.test",
    role: "creator",
    instagram: "@jasminecreates",
    tiktok: "@jasminecreates",
    image: "/creators/jasmine.png",
    niches: ["Beauty", "Self-care"],
    followers: 126000,
    engagement: 6.2,
    location: "United States",
    match: 96,
  },
  {
    id: "3",
    name: "Alex Morgan",
    email: "alex@example.test",
    role: "creator",
    instagram: "@alexmoves",
    tiktok: "@alexmoves",
    image: "/creators/alex.png",
    niches: ["Fitness", "Wellness"],
    followers: 62800,
    engagement: 4.9,
    location: "United States",
    match: 94,
  },
  {
    id: "4",
    name: "Sofia Rivera",
    email: "sofia@example.test",
    role: "creator",
    instagram: "@sofiaeveryday",
    tiktok: "@sofiaeveryday",
    image: "/creators/sofia.png",
    niches: ["Wellness", "Lifestyle"],
    followers: 98400,
    engagement: 5.4,
    location: "United States",
    match: 93,
  },
  { id: "5", name: "Amara Okafor", email: "amara@example.test", role: "creator", image: "/creators/amara.png", instagram: "@amarastyle", tiktok: "@amarastyle", niches: ["Fashion", "Lifestyle"], followers: 73500, engagement: 5.3, location: "United States", match: 92 },
  { id: "6", name: "Daniel Kim", email: "daniel@example.test", role: "creator", image: "/creators/daniel.png", instagram: "@danielcooks", youtube: "@danielcooks", niches: ["Food", "Lifestyle"], followers: 103000, engagement: 4.8, location: "United States", match: 90 },
  { id: "7", name: "Priya Shah", email: "priya@example.test", role: "creator", image: "/creators/priya.png", instagram: "@priyawellness", tiktok: "@priyawellness", niches: ["Wellness", "Fitness"], followers: 67500, engagement: 6.1, location: "United States", match: 89 },
  { id: "8", name: "Noah Williams", email: "noah@example.test", role: "creator", image: "/creators/noah.png", instagram: "@noahoutdoors", youtube: "@noahoutdoors", niches: ["Travel", "Outdoors"], followers: 149000, engagement: 4.7, location: "United States", match: 88 },
  { id: "9", name: "Lena Park", email: "lena@example.test", role: "creator", image: "/creators/lena.png", instagram: "@lenamakeshome", tiktok: "@lenamakeshome", niches: ["Home", "Lifestyle"], followers: 51800, engagement: 5.9, location: "United States", match: 87 },
  { id: "10", name: "Jordan Ellis", email: "jordan@example.test", role: "creator", image: "/creators/jordan.png", instagram: "@jordanmoves", tiktok: "@jordanmoves", niches: ["Fitness", "Wellness"], followers: 91000, engagement: 5.1, location: "United States", match: 86 },
  { id: "11", name: "Nia Thompson", email: "nia@example.test", role: "creator", image: "/creators/nia.png", instagram: "@niabeauty", youtube: "@niabeauty", niches: ["Beauty", "Skincare"], followers: 118000, engagement: 6.4, location: "United States", match: 85 },
  { id: "12", name: "Mateo Garcia", email: "mateo@example.test", role: "creator", image: "/creators/mateo.png", instagram: "@mateoathome", tiktok: "@mateoathome", niches: ["Food", "Home"], followers: 45300, engagement: 5.6, location: "United States", match: 84 },
  { id: "13", name: "Aisha Patel", email: "aisha@example.test", role: "creator", image: "/creators/aisha.png", instagram: "@aishatravels", youtube: "@aishatravels", niches: ["Travel", "Lifestyle"], followers: 137000, engagement: 4.6, location: "United States", match: 83 },
  { id: "14", name: "Ethan Reed", email: "ethan@example.test", role: "creator", image: "/creators/ethan.png", instagram: "@ethanmakes", tiktok: "@ethanmakes", niches: ["Home", "Lifestyle"], followers: 58400, engagement: 5.2, location: "United States", match: 82 },
];

export const creatorRelationships = [
  { creatorId: "5", status: "invited", campaign: "The Daily Edit", detail: "Invitation sent · Awaiting response" },
  { creatorId: "6", status: "invited", campaign: "Gather Around", detail: "Invitation sent · Awaiting response" },
  { creatorId: "7", status: "invited", campaign: "Move Together", detail: "Invitation sent · Awaiting response" },
  { creatorId: "8", status: "invited", campaign: "Little Adventures", detail: "Invitation sent · Awaiting response" },
  { creatorId: "9", status: "invited", campaign: "Make Space", detail: "Invitation sent · Awaiting response" },
  { creatorId: "10", status: "working", campaign: "Move Together", detail: "Active collaboration" },
  { creatorId: "11", status: "working", campaign: "Fresh Perspective", detail: "Active collaboration" },
  { creatorId: "12", status: "working", campaign: "Gather Around", detail: "Active collaboration" },
  { creatorId: "13", status: "working", campaign: "Little Adventures", detail: "Active collaboration" },
  { creatorId: "14", status: "working", campaign: "Make Space", detail: "Active collaboration" },
] as const;

export const creatorContracts: { creatorId: string; campaign: string; status: "active" | "terminated" }[] = [
  ...creatorRelationships.filter(item => item.status === "working").map(item => ({ creatorId: item.creatorId, campaign: item.campaign, status: "active" as const })),
  { creatorId: "10", campaign: "Summer in Motion", status: "terminated" },
  { creatorId: "11", campaign: "Everyday Rituals", status: "terminated" },
  { creatorId: "12", campaign: "The Weekend Table", status: "terminated" },
  { creatorId: "13", campaign: "Morning Reset", status: "terminated" },
  { creatorId: "14", campaign: "At Home with Aster", status: "terminated" },
];
