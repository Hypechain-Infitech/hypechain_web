export type PublishedVideo = {
  id: string;
  collaborationId: string;
  title: string;
  creatorName: string;
  creatorUsername: string;
  platform: string;
  published: string;
  hashtags: string[];
  verified: boolean;
  metrics: { label: string; value: string }[];
  videoUrl?: string;
  postUrl?: string;
};

// Preview data until published posts are supplied by the collaboration API.
export const publishedVideos: PublishedVideo[] = [
  {
    id: "summer-product-campaign",
    collaborationId: "aster-everyday-rituals",
    title: "Summer Product Campaign",
    creatorName: "Maya Chen",
    creatorUsername: "@mayachen",
    platform: "TikTok",
    published: "Nov 25",
    hashtags: ["#summer", "#campaigns"],
    verified: true,
    metrics: [
      { label: "Views", value: "45K" },
      { label: "Likes", value: "3.2K" },
      { label: "Saves", value: "123K" },
      { label: "Shares", value: "180" },
    ],
    videoUrl: "/video/example2.mp4",
  },
  {
    id: "summer-product-campaign-instagram",
    collaborationId: "aster-everyday-rituals",
    title: "Summer Product Campaign",
    creatorName: "Maya Chen",
    creatorUsername: "@mayachen",
    platform: "Instagram",
    published: "Nov 26",
    hashtags: ["#summer", "#campaigns"],
    verified: true,
    metrics: [
      { label: "Views", value: "28K" },
      { label: "Likes", value: "2.1K" },
      { label: "Saves", value: "860" },
      { label: "Shares", value: "120" },
    ],
    videoUrl: "/video/example2.mp4",
  },
  {
    id: "summer-product-campaign-youtube",
    collaborationId: "aster-everyday-rituals",
    title: "Summer Product Campaign",
    creatorName: "Maya Chen",
    creatorUsername: "@mayachen",
    platform: "YouTube",
    published: "Nov 27",
    hashtags: ["#summer", "#campaigns"],
    verified: true,
    metrics: [
      { label: "Views", value: "19K" },
      { label: "Likes", value: "1.4K" },
      { label: "Saves", value: "340" },
      { label: "Shares", value: "95" },
    ],
    videoUrl: "/video/example2.mp4",
  },
];
