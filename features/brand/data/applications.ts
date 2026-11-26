export type BrandApplicationStatus = "Needs review" | "Shortlisted" | "Accepted" | "Declined";
export type BrandApplication = { id: string; name: string; handle: string; image: string; campaign: string; followers: string; engagement: string; match: number; status: BrandApplicationStatus; location?: string; note?: string; fee?: string; audience?: string };
export const brandApplications: BrandApplication[] = [
  { id: "maya", name: "Maya Chen", handle: "@mayachen", image: "/creators/maya.png", campaign: "Everyday Rituals", followers: "84.2k", engagement: "5.8%", match: 98, status: "Needs review", location: "San Francisco, CA", note: "My community loves honest skincare routines. I’d love to share how Aster fits into my slow mornings. Real light, real results.", fee: "$650", audience: "82% women · 68% US · Ages 25–34" },
  { id: "jasmine", name: "Jasmine Brooks", handle: "@jasminecreates", image: "/creators/jasmine.png", campaign: "Everyday Rituals", followers: "126k", engagement: "6.2%", match: 96, status: "Needs review" },
  { id: "sofia", name: "Sofia Rivera", handle: "", image: "/creators/sofia.png", campaign: "Everyday Rituals", followers: "98.4k", engagement: "5.4%", match: 93, status: "Needs review" },
  { id: "alex", name: "Alex Morgan", handle: "@alexmoves", image: "/creators/alex.png", campaign: "Move Together", followers: "62.8k", engagement: "4.9%", match: 94, status: "Needs review" },
  { id: "emma", name: "Emma Wilson", handle: "", image: "", campaign: "Everyday Rituals", followers: "48.1k", engagement: "5.1%", match: 91, status: "Needs review" },
  { id: "nia-shortlisted", name: "Nia Carter", handle: "@niacarter", image: "/creators/nia.png", campaign: "Everyday Rituals", followers: "72k", engagement: "5.2%", match: 95, status: "Shortlisted", fee: "$800" },
  { id: "priya-accepted", name: "Priya Shah", handle: "@priyashah", image: "/creators/priya.png", campaign: "Move Together", followers: "91k", engagement: "5.6%", match: 92, status: "Accepted", fee: "$1,000" },
  { id: "noah-declined", name: "Noah Williams", handle: "@noahw", image: "/creators/noah.png", campaign: "Everyday Rituals", followers: "54k", engagement: "4.8%", match: 85, status: "Declined", fee: "$700" },
];
