import type { Campaign, CampaignPlatform } from "../types/campaigns";

import { campaignBriefs } from "./campaignBriefs";

export type CampaignPreview = Campaign & {
  platforms: CampaignPlatform[];
  usedPercent: number;
};

const campaignSeeds: CampaignPreview[] = (
  [
    {
      id: 1,
      brand_id: 1,
      name: "Everyday Rituals",
      category: "Beauty & Skincare",
      description:
        "Introduce a daily skincare routine through authentic creator stories.",
      status: "ACTIVE",
      launch_at: "2026-11-01",
      ends_at: "2026-11-30",
      target_influencer_count: 16,
      budget_eth: 12,
      usedPercent: 70,
      platforms: ["INSTAGRAM", "TIKTOK"],
      deliverables: [
        {
          title: "Morning routine video",
          description: "Show the product as part of a daily routine.",
          content_type: "VIDEO",
          quantity: 1,
          platforms: ["INSTAGRAM", "TIKTOK"],
          is_required: true,
        },
      ],
    },
    {
      id: 2,
      brand_id: 1,
      name: "Move Together",
      category: "Fitness & Wellness",
      description: "Inspire audiences to make movement part of their day.",
      status: "ACTIVE",
      launch_at: "2026-11-05",
      ends_at: "2026-12-05",
      target_influencer_count: 14,
      budget_eth: 10,
      usedPercent: 72,
      platforms: ["INSTAGRAM", "TIKTOK"],
      deliverables: [
        {
          title: "Movement video",
          description: "Share an approachable workout or movement routine.",
          content_type: "VIDEO",
          quantity: 1,
          platforms: ["INSTAGRAM", "TIKTOK"],
          is_required: true,
        },
      ],
    },
    {
      id: 3,
      brand_id: 1,
      name: "At Home with Aster",
      category: "Home & Lifestyle",
      description: "Show how small rituals can make a home feel welcoming.",
      status: "ACTIVE",
      launch_at: "2026-11-08",
      ends_at: "2026-12-08",
      target_influencer_count: 12,
      budget_eth: 8,
      usedPercent: 55,
      platforms: ["INSTAGRAM", "TIKTOK"],
      deliverables: [
        {
          title: "At-home story",
          description: "Share a personal moment at home.",
          content_type: "STORY",
          quantity: 2,
          platforms: ["INSTAGRAM"],
          is_required: true,
        },
      ],
    },
    {
      id: 4,
      brand_id: 1,
      name: "Morning Reset",
      category: "Health & Wellness",
      description: "Share a refreshing start to the day.",
      status: "ACTIVE",
      launch_at: "2026-11-10",
      ends_at: "2026-12-10",
      target_influencer_count: 10,
      budget_eth: 9.5,
      usedPercent: 42,
      platforms: ["INSTAGRAM", "YOUTUBE"],
      deliverables: [
        {
          title: "Morning routine",
          description: "Create a video about a healthy morning habit.",
          content_type: "VIDEO",
          quantity: 1,
          platforms: ["YOUTUBE", "INSTAGRAM"],
          is_required: true,
        },
      ],
    },
    {
      id: 5,
      brand_id: 1,
      name: "The Daily Edit",
      category: "Fashion & Style",
      description: "Bring everyday style ideas to life.",
      status: "ACTIVE",
      launch_at: "2026-11-12",
      ends_at: "2026-12-12",
      target_influencer_count: 18,
      budget_eth: 15,
      usedPercent: 38,
      platforms: ["INSTAGRAM", "TIKTOK"],
      deliverables: [
        {
          title: "Style edit",
          description: "Showcase a styled everyday look.",
          content_type: "VIDEO",
          quantity: 1,
          platforms: ["INSTAGRAM", "TIKTOK"],
          is_required: true,
        },
      ],
    },
    {
      id: 6,
      brand_id: 1,
      name: "Gather Around",
      category: "Food & Drink",
      description:
        "Celebrate the moments that bring people together over food.",
      status: "ACTIVE",
      launch_at: "2026-11-14",
      ends_at: "2026-12-14",
      target_influencer_count: 8,
      budget_eth: 7,
      usedPercent: 31,
      platforms: ["TIKTOK", "YOUTUBE"],
      deliverables: [
        {
          title: "Gathering video",
          description: "Share a meal or gathering with your community.",
          content_type: "VIDEO",
          quantity: 1,
          platforms: ["TIKTOK", "YOUTUBE"],
          is_required: true,
        },
      ],
    },
    {
      id: 7,
      brand_id: 1,
      name: "Little Adventures",
      category: "Travel & Lifestyle",
      description: "Celebrate memorable moments close to home and beyond.",
      status: "ACTIVE",
      launch_at: "2026-11-16",
      ends_at: "2026-12-16",
      target_influencer_count: 12,
      budget_eth: 11,
      usedPercent: 25,
      platforms: ["INSTAGRAM", "YOUTUBE"],
      deliverables: [
        {
          title: "Adventure diary",
          description: "Document a favorite local adventure.",
          content_type: "VIDEO",
          quantity: 1,
          platforms: ["INSTAGRAM", "YOUTUBE"],
          is_required: true,
        },
      ],
    },
    {
      id: 8,
      brand_id: 1,
      name: "Fresh Perspective",
      category: "Beauty & Skincare",
      description: "Explore a fresh approach to personal care.",
      status: "ACTIVE",
      launch_at: "2026-11-18",
      ends_at: "2026-12-18",
      target_influencer_count: 15,
      budget_eth: 13,
      usedPercent: 20,
      platforms: ["INSTAGRAM", "TIKTOK"],
      deliverables: [
        {
          title: "Skincare story",
          description: "Share an honest skincare experience.",
          content_type: "VIDEO",
          quantity: 1,
          platforms: ["INSTAGRAM", "TIKTOK"],
          is_required: true,
        },
      ],
    },
    {
      id: 9,
      brand_id: 1,
      name: "Make Space",
      category: "Home & Lifestyle",
      description:
        "Inspire audiences to create a space that feels like their own.",
      status: "ACTIVE",
      launch_at: "2026-11-20",
      ends_at: "2026-12-20",
      target_influencer_count: 9,
      budget_eth: 8.5,
      usedPercent: 15,
      platforms: ["INSTAGRAM", "TIKTOK"],
      deliverables: [
        {
          title: "Space refresh",
          description: "Show a simple home refresh.",
          content_type: "VIDEO",
          quantity: 1,
          platforms: ["INSTAGRAM", "TIKTOK"],
          is_required: true,
        },
      ],
    },
    {
      id: 10,
      brand_id: 1,
      name: "Summer in Motion",
      category: "Fitness & Wellness",
      description: "Celebrate active summer routines.",
      status: "COMPLETED",
      launch_at: "2026-06-01",
      ends_at: "2026-07-01",
      target_influencer_count: 20,
      budget_eth: 16,
      usedPercent: 100,
      platforms: ["INSTAGRAM", "TIKTOK"],
      deliverables: [
        {
          title: "Summer movement",
          description: "Share an active summer moment.",
          content_type: "VIDEO",
          quantity: 1,
          platforms: ["INSTAGRAM", "TIKTOK"],
          is_required: true,
        },
      ],
    },
    {
      id: 11,
      brand_id: 1,
      name: "The Weekend Table",
      category: "Food & Drink",
      description: "Share the joy of a relaxed weekend meal.",
      status: "COMPLETED",
      launch_at: "2026-08-01",
      ends_at: "2026-08-31",
      target_influencer_count: 10,
      budget_eth: 9,
      usedPercent: 95,
      platforms: ["INSTAGRAM", "YOUTUBE"],
      deliverables: [
        {
          title: "Weekend recipe",
          description: "Create a video featuring a favorite weekend meal.",
          content_type: "VIDEO",
          quantity: 1,
          platforms: ["INSTAGRAM", "YOUTUBE"],
          is_required: true,
        },
      ],
    },
  ] satisfies Array<
    Pick<
      CampaignPreview,
      | "id"
      | "brand_id"
      | "name"
      | "category"
      | "description"
      | "status"
      | "launch_at"
      | "ends_at"
      | "target_influencer_count"
      | "budget_eth"
      | "usedPercent"
      | "platforms"
      | "deliverables"
    >
  >
).map((seed) => ({
  currency: "ETH",
  category_id: null,
  objective: "BRAND_AWARENESS",
  payment_type: "HYBRID",
  target_niche: seed.category,
  required_followers: 10000,
  targeting: {
    niches: [seed.category],
    locations: ["Kenya"],
    age_range: { min: 18, max: 35 },
  },
  requirements: {
    hashtags: campaignBriefs[seed.id - 1].hashtags,
    brand_mentions_required: true,
    content_guidelines: [
      "Create authentic content",
      "Follow advertising disclosure requirements",
    ],
  },
  headline: campaignBriefs[seed.id - 1].headline,
  objectives: [
    "Increase brand awareness and social media visibility.",
    `Help audiences ${campaignBriefs[seed.id - 1].outcome}.`,
    "Encourage conversation and authentic creator content.",
    "Build a positive connection between the brand and its community.",
  ],
  creator_instructions: [
    `${campaignBriefs[seed.id - 1].action}.`,
    `Create content featuring ${campaignBriefs[seed.id - 1].scene}.`,
    `Publish on ${seed.platforms.join(" or ")}.`,
    `Include ${campaignBriefs[seed.id - 1].hashtags[0]} and tag the brand where applicable.`,
    "Invite your audience to share their experience.",
    "Clearly disclose the paid partnership.",
  ],
  creative_direction: campaignBriefs[seed.id - 1].direction,
  key_message: campaignBriefs[seed.id - 1].message,
  content_restrictions: [
    campaignBriefs[seed.id - 1].restriction,
    "Follow platform advertising disclosure requirements.",
    "Use approved brand assets where provided.",
    "Do not misrepresent your experience or the product.",
  ],
  tags: [seed.category],
  funded_eth: 0,
  earnings_eth: 0,
  deadline: seed.ends_at,
  is_launched: true,
  hype_tag: null,
  hype_tag_on_chain: null,
  hype_tag_tx_hash: null,
  created_at: "2026-01-01T00:00:00Z",
  updated_at: "2026-01-01T00:00:00Z",
  ...seed,
  description: `${seed.description}\n\nInvite your audience into ${campaignBriefs[seed.id - 1].scene}. Share a personal perspective that feels natural to your community and shows why the moment matters to you.`,
  deliverables: [...(seed.deliverables ?? []), { title: "Campaign follow-up", description: `Share a follow-up highlighting ${campaignBriefs[seed.id - 1].scene} and invite your audience to respond.`, content_type: "VIDEO", quantity: 1, platforms: [seed.platforms[0]], is_required: true }],
}));

export const campaigns: CampaignPreview[] = [
  ...campaignSeeds,
  {
    id: 12,
    brand_id: 1,
    name: "Share a Coke – Make It Personal",
    category: "Food & Drink",
    category_id: 3,
    headline: "A name, a bottle, and a moment worth sharing!",
    description:
      "Coca-Cola invites creators to bring the iconic Share a Coke experience to life through authentic, creative, and engaging social media content.\n\nCreate content that celebrates friendship, family, relationships, and the special people who make everyday moments memorable.",
    objective: "BRAND_AWARENESS",
    objectives: [
      "Increase brand awareness and social media visibility.",
      "Encourage consumers to discover personalized Coca-Cola bottles.",
      "Drive user-generated content and organic engagement.",
      "Position Coca-Cola as a brand that brings people together.",
    ],
    creator_instructions: [
      "Create at least one engaging short-form video featuring Coca-Cola.",
      "Showcase a personalized Coke bottle or the idea of sharing a Coke with someone special.",
      "Publish content on Instagram, TikTok, or YouTube Shorts.",
      "Include the official campaign hashtag #ShareACoke.",
      "Tag the official Coca-Cola account where applicable.",
      "Encourage followers to share their own Coke moments.",
    ],
    creative_direction:
      "Be authentic, fun, emotional, and creative. Show real experiences rather than traditional advertisements.",
    key_message: "Share a Coke. Share a moment. Make it personal.",
    content_restrictions: [
      "Do not portray irresponsible consumption.",
      "Do not associate the product with unsafe activities.",
      "Follow platform advertising disclosure requirements.",
      "Use approved Coca-Cola branding and campaign assets.",
    ],
    payment_type: "HYBRID",
    currency: "ETH",
    budget_eth: 5,
    funded_eth: 0,
    earnings_eth: 0,
    usedPercent: 0,
    target_influencer_count: 50,
    required_followers: 10000,
    target_niche: "Lifestyle",
    targeting: {
      niches: ["Lifestyle", "Food", "Entertainment"],
      locations: ["Kenya"],
      age_range: { min: 18, max: 35 },
    },
    platforms: ["INSTAGRAM", "TIKTOK", "YOUTUBE"],
    deliverables: [
      {
        title: "Short-form video",
        description: "Create a video showcasing the Share a Coke experience.",
        content_type: "VIDEO",
        quantity: 1,
        platforms: ["TIKTOK", "INSTAGRAM"],
        is_required: true,
      },
      {
        title: "Instagram story",
        description: "Share a personal moment with Coca-Cola.",
        content_type: "STORY",
        quantity: 2,
        platforms: ["INSTAGRAM"],
        is_required: true,
      },
    ],
    requirements: {
      hashtags: ["#ShareACoke", "#MakeItPersonal"],
      brand_mentions_required: true,
      content_guidelines: [
        "Use approved brand assets",
        "Create authentic content",
        "Follow advertising disclosure requirements",
      ],
    },
    deadline: "2027-01-15",
    launch_at: "2026-12-01T00:00:00",
    ends_at: "2027-01-15T23:59:59",
    tags: ["Brand Awareness", "Lifestyle", "Food & Beverage", "UGC"],
    status: "DRAFT",
    is_launched: false,
    hype_tag: null,
    hype_tag_on_chain: null,
    hype_tag_tx_hash: null,
    created_at: "2026-11-25T00:00:00Z",
    updated_at: "2026-11-25T00:00:00Z",
  },
];

export const draftCampaign: Pick<Campaign, "name" | "status"> & {
  progress: string;
  edited: string;
} = {
  name: "Winter Glow Collection",
  status: "DRAFT",
  progress: "3 of 5 steps complete",
  edited: "Edited 2 hours ago",
};
