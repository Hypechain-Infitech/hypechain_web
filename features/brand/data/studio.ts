export type StudioStatus = "Awaiting review" | "Changes requested" | "Approved";
export type StudioMedia = {
  type: "video" | "image" | "carousel";
  urls: string[];
};
export type StudioVersion = {
  media?: StudioMedia;
  version: string;
  submitted: string;
  status: StudioStatus;
  note?: string;
  checklist?: string[];
  duration?: string;
};
export type StudioSubmission = {
  media?: StudioMedia;
  id: string;
  creator: string;
  image: string;
  campaign: string;
  title: string;
  format: string;
  version: string;
  submitted: string;
  status: StudioStatus;
  note?: string;
  checklist?: string[];
  duration?: string;
  versions?: StudioVersion[];
};
export const studioSubmissions: StudioSubmission[] = [
  {
    id: "maya-morning-glow",
    creator: "Maya Chen",
    image: "/creators/maya.png",
    campaign: "Everyday Rituals",
    title: "Morning glow routine",
    format: "Instagram Reel",
    version: "Version 4",
    submitted: "Nov 16, 2026 at 09:42 UTC",
    status: "Awaiting review",
    versions: [
      {
        version: "Version 4",
        media: { type: "video", urls: ["/video/example.mp4"] },
        submitted: "Nov 16, 2026 at 09:42 UTC",
        status: "Awaiting review",
        note: "Updated the opening shot and added the product close-up. Hope you love it!",
        checklist: [
          "Product visible in first 5 seconds",
          "Key message included",
          "Partnership disclosure added",
        ],
      },
      {
        version: "Version 3",
        media: { type: "video", urls: ["/video/example1.mp4"] },
        submitted: "Nov 15, 2026",
        status: "Changes requested",
        note: "Revised the opening and pacing.",
      },
      {
        version: "Version 2",
        media: { type: "video", urls: ["/video/example2.mp4"] },
        submitted: "Nov 13, 2026",
        status: "Changes requested",
        note: "Updated the product close-up.",
      },
      {
        version: "Version 1",
        media: { type: "video", urls: ["/video/foodex1.mp4"] },
        submitted: "Nov 11, 2026",
        status: "Changes requested",
        note: "First draft for review.",
      },
    ],
    note: "Updated the opening shot and added the product close-up. Hope you love it!",
    checklist: [
      "Product visible in first 5 seconds",
      "Key message included",
      "Partnership disclosure added",
    ],
  },
  {
    id: "maya-morning-glow-approved",
    media: { type: "video", urls: ["/video/example.mp4"] },
    creator: "Maya Chen",
    image: "/creators/maya.png",
    campaign: "Food Campaign",
    title: "Morning glow routine",
    format: "Instagram Reel",
    version: "Version 5",
    submitted: "Dec 5, 2026",
    status: "Approved",
    note: "Approved for publication.",
    checklist: [
      "Product visible in first 5 seconds",
      "Key message included",
      "Partnership disclosure added",
    ],
  },
  {
    id: "maya-evening-ritual",
    media: {
      type: "carousel",
      urls: ["/video/pic.jpg", "/video/pic2.jpg", "/video/pic3.jpg"],
    },
    creator: "Maya Chen",
    image: "/creators/maya.png",
    campaign: "Everyday Rituals",
    title: "Evening ritual carousel",
    format: "Instagram carousel",
    version: "Version 1",
    submitted: "Nov 14, 2026",
    status: "Changes requested",
    note: "A first look at the evening routine carousel.",
  },
  {
    id: "jasmine-skincare",
    media: {
      type: "carousel",
      urls: ["/video/pic.jpg", "/video/pic2.jpg", "/video/pic3.jpg"],
    },
    creator: "Jasmine Brooks",
    image: "/creators/jasmine.png",
    campaign: "Everyday Rituals",
    title: "My skincare essentials",
    format: "Instagram carousel",
    version: "Version 1",
    submitted: "Nov 12, 2026",
    status: "Awaiting review",
  },
  {
    id: "alex-move",
    media: { type: "video", urls: ["/video/example2.mp4"] },
    creator: "Alex Morgan",
    image: "/creators/alex.png",
    campaign: "Move Together",
    title: "Move with me",
    format: "Instagram Reel",
    version: "Version 1",
    submitted: "Nov 12, 2026",
    status: "Awaiting review",
  },
  {
    id: "sofia-sunday",
    media: { type: "image", urls: ["/video/pic4.jpg"] },
    creator: "Sofia Rivera",
    image: "/creators/sofia.png",
    campaign: "Everyday Rituals",
    title: "Sunday at home",
    format: "Instagram image",
    version: "Version 1",
    submitted: "Nov 12, 2026",
    status: "Awaiting review",
  },
  {
    id: "nia-routine",
    media: { type: "carousel", urls: ["/video/pic4.jpg", "/video/pic5.jpg"] },
    creator: "Nia Carter",
    image: "/creators/nia.png",
    campaign: "Everyday Rituals",
    title: "My daily routine",
    format: "Instagram carousel",
    version: "Version 1",
    submitted: "Nov 10, 2026",
    status: "Changes requested",
  },
  {
    id: "priya-morning",
    media: { type: "video", urls: ["/video/food.mp4"] },
    creator: "Priya Shah",
    image: "/creators/priya.png",
    campaign: "Everyday Rituals",
    title: "A fresh start",
    format: "Instagram Reel",
    version: "Version 1",
    submitted: "Nov 8, 2026",
    status: "Approved",
  },
  {
    id: "alex-cooldown",
    media: { type: "video", urls: ["/video/example.mp4"] },
    creator: "Alex Morgan",
    image: "/creators/alex.png",
    campaign: "Move Together",
    title: "Post-workout cooldown",
    format: "Instagram Reel",
    version: "Version 1",
    submitted: "Dec 4, 2026",
    status: "Approved",
    note: "Approved for publication.",
  },
];
export const studioStatuses: StudioStatus[] = [
  "Awaiting review",
  "Changes requested",
  "Approved",
];
