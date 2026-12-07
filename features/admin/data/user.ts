import type { User } from "@/features/authentication/types/user.types";

export const defaultCreatorProfile: User = {
    id: "creator-demo-001",
    name: "Maya Chen",
    email: "maya@example.com",
    role: "creator",
    bio: "Lifestyle and wellness creator sharing thoughtful routines and everyday inspiration.",
    phone: null,
    email_verified_at: "2026-01-15T00:00:00Z",
    instagram: "@mayachen",
    tiktok: "@mayachen",
    youtube: null,
    wallet_address: null,
    preferred_payment_provider: null,
    stripe_onboarded: false,
    two_factor_confirmed_at: null,
    created_at: "2026-01-15T00:00:00Z",
};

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
        ...defaultCreatorProfile,
        image: "/creators/maya.png",
        niches: ["Lifestyle", "Skincare"],
        followers: 84200,
        engagement: 5.8,
        location: "London, United Kingdom",
        match: 98,
    },
    {
        id: "2",
        name: "Jasmine Brooks",
        bio: "Beauty and self-care creator sharing approachable routines and everyday inspiration.",
        email: "jasmine@example.test",
        role: "creator",
        instagram: "@jasminecreates",
        tiktok: "@jasminecreates",
        image: "/creators/jasmine.png",
        niches: ["Beauty", "Self-care"],
        followers: 126000,
        engagement: 6.2,
        location: "New York, United States",
        match: 96,
    },
    {
        id: "3",
        name: "Alex Morgan",
        bio: "Fitness and wellness creator sharing movement tips and healthy habits.",
        email: "alex@example.test",
        role: "creator",
        instagram: "@alexmoves",
        tiktok: "@alexmoves",
        image: "/creators/alex.png",
        niches: ["Fitness", "Wellness"],
        followers: 62800,
        engagement: 4.9,
        location: "Los Angeles, United States",
        match: 94,
    },
    {
        id: "4",
        name: "Sofia Rivera",
        bio: "Wellness and lifestyle creator sharing mindful routines for everyday life.",
        email: "sofia@example.test",
        role: "creator",
        instagram: "@sofiaeveryday",
        tiktok: "@sofiaeveryday",
        image: "/creators/sofia.png",
        niches: ["Wellness", "Lifestyle"],
        followers: 98400,
        engagement: 5.4,
        location: "Madrid, Spain",
        match: 93,
    },
    {
        id: "5",
        name: "Amara Okafor",
        bio: "Fashion and lifestyle creator sharing personal style and everyday inspiration.",
        email: "amara@example.test",
        role: "creator",
        image: "/creators/amara.png",
        instagram: "@amarastyle",
        tiktok: "@amarastyle",
        niches: ["Fashion", "Lifestyle"],
        followers: 73500,
        engagement: 5.3,
        location: "Lagos, Nigeria",
        match: 92,
    },
    {
        id: "6",
        name: "Daniel Kim",
        bio: "Food and lifestyle creator sharing recipes and moments from the kitchen.",
        email: "daniel@example.test",
        role: "creator",
        image: "/creators/daniel.png",
        instagram: "@danielcooks",
        youtube: "@danielcooks",
        niches: ["Food", "Lifestyle"],
        followers: 103000,
        engagement: 4.8,
        location: "Seoul, South Korea",
        match: 90,
    },
    {
        id: "7",
        name: "Priya Shah",
        bio: "Wellness and fitness creator sharing movement and self-care inspiration.",
        email: "priya@example.test",
        role: "creator",
        image: "/creators/priya.png",
        instagram: "@priyawellness",
        tiktok: "@priyawellness",
        niches: ["Wellness", "Fitness"],
        followers: 67500,
        engagement: 6.1,
        location: "Mumbai, India",
        match: 89,
    },
    {
        id: "8",
        name: "Noah Williams",
        bio: "Travel and outdoors creator sharing adventures and time in nature.",
        email: "noah@example.test",
        role: "creator",
        image: "/creators/noah.png",
        instagram: "@noahoutdoors",
        youtube: "@noahoutdoors",
        niches: ["Travel", "Outdoors"],
        followers: 149000,
        engagement: 4.7,
        location: "Vancouver, Canada",
        match: 88,
    },
    {
        id: "9",
        name: "Lena Park",
        bio: "Home and lifestyle creator sharing ideas for a welcoming space.",
        email: "lena@example.test",
        role: "creator",
        image: "/creators/lena.png",
        instagram: "@lenamakeshome",
        tiktok: "@lenamakeshome",
        niches: ["Home", "Lifestyle"],
        followers: 51800,
        engagement: 5.9,
        location: "Singapore",
        match: 87,
    },
    {
        id: "10",
        name: "Jordan Ellis",
        bio: "Fitness and wellness creator sharing workouts and everyday movement.",
        email: "jordan@example.test",
        role: "creator",
        image: "/creators/jordan.png",
        instagram: "@jordanmoves",
        tiktok: "@jordanmoves",
        niches: ["Fitness", "Wellness"],
        followers: 91000,
        engagement: 5.1,
        location: "Sydney, Australia",
        match: 86,
    },
    {
        id: "11",
        name: "Nia Thompson",
        bio: "Beauty and skincare creator sharing routines and product inspiration.",
        email: "nia@example.test",
        role: "creator",
        image: "/creators/nia.png",
        instagram: "@niabeauty",
        youtube: "@niabeauty",
        niches: ["Beauty", "Skincare"],
        followers: 118000,
        engagement: 6.4,
        location: "Nairobi, Kenya",
        match: 85,
    },
    {
        id: "12",
        name: "Mateo Garcia",
        bio: "Food and home creator sharing recipes and inspiration for everyday living.",
        email: "mateo@example.test",
        role: "creator",
        image: "/creators/mateo.png",
        instagram: "@mateoathome",
        tiktok: "@mateoathome",
        niches: ["Food", "Home"],
        followers: 45300,
        engagement: 5.6,
        location: "Mexico City, Mexico",
        match: 84,
    },
    {
        id: "13",
        name: "Aisha Patel",
        bio: "Travel and lifestyle creator sharing places and experiences along the way.",
        email: "aisha@example.test",
        role: "creator",
        image: "/creators/aisha.png",
        instagram: "@aishatravels",
        youtube: "@aishatravels",
        niches: ["Travel", "Lifestyle"],
        followers: 137000,
        engagement: 4.6,
        location: "Dubai, United Arab Emirates",
        match: 83,
    },
    {
        id: "14",
        name: "Ethan Reed",
        bio: "Home and lifestyle creator sharing creative ideas for everyday spaces.",
        email: "ethan@example.test",
        role: "creator",
        image: "/creators/ethan.png",
        instagram: "@ethanmakes",
        tiktok: "@ethanmakes",
        niches: ["Home", "Lifestyle"],
        followers: 58400,
        engagement: 5.2,
        location: "Cape Town, South Africa",
        match: 82,
    },
];

export type AdminUser = User & {
    image?: string;
    accountStatus: "Active" | "Review" | "Suspended";
    verification: "Verified" | "Pending";
    location: string;
    primaryChannel: string;
    collaborations: number;
    earnings: number;
    disputes: number;
    activity: { time: string; description: string }[];
};

const creatorAdminDetails: Record<string, Partial<AdminUser>> = {
    "creator-demo-001": {
        collaborations: 24,
        earnings: 18450,
        activity: [
            { time: "15 Nov · 08:42", description: "Signed in from London, UK" },
            {
                time: "14 Nov · 16:15",
                description: "Deliverable approved · Everyday Rituals",
            },
            { time: "12 Nov · 11:30", description: "Sample payout received" },
            {
                time: "08 Nov · 09:20",
                description: "Joined collaboration · Move Together",
            },
        ],
    },
    "10": { created_at: "2026-11-11", collaborations: 2 },
    "8": { created_at: "2026-11-06", accountStatus: "Review" },
};

const creatorAdminUsers: AdminUser[] = creators.map((creator) => {
    const details = creatorAdminDetails[creator.id] ?? {};
    return {
        ...creator,
        accountStatus:
            details.accountStatus ?? (creator.suspended_at ? "Suspended" : "Active"),
        verification: creator.email_verified_at ? "Verified" : "Pending",
        primaryChannel: creator.instagram
            ? `Instagram · ${Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(creator.followers)} followers`
            : creator.youtube
                ? "YouTube"
                : "Not provided",
        collaborations: 0,
        earnings: 0,
        disputes: 0,
        activity: [],
        ...details,
    };
});

const brandUsers: AdminUser[] = [
    {
        id: "USR-10483",
        name: "Aster Studio",
        email: "hello@aster.example",
        role: "brand",
        created_at: "2026-04-18",
        email_verified_at: "2026-04-19",
        accountStatus: "Active",
        verification: "Verified",
        location: "United States",
        primaryChannel: "Not provided",
        collaborations: 12,
        earnings: 0,
        disputes: 0,
        activity: [],
    },
    {
        id: "USR-10485",
        name: "Forme Athletics",
        email: "hello@forme.example",
        role: "brand",
        created_at: "2026-05-09",
        email_verified_at: "2026-05-10",
        accountStatus: "Active",
        verification: "Verified",
        location: "United States",
        primaryChannel: "Not provided",
        collaborations: 8,
        earnings: 0,
        disputes: 0,
        activity: [],
    },
    {
        id: "USR-10487",
        name: "Studio North",
        email: "hello@north.example",
        role: "brand",
        created_at: "2026-08-21",
        email_verified_at: "2026-08-22",
        suspended_at: "2026-11-01",
        accountStatus: "Suspended",
        verification: "Verified",
        location: "United States",
        primaryChannel: "Not provided",
        collaborations: 3,
        earnings: 0,
        disputes: 0,
        activity: [],
    },
];

export const adminUsers: AdminUser[] = [...creatorAdminUsers, ...brandUsers];

export function formatUserDate(value?: string | null) {
    return value
        ? new Intl.DateTimeFormat("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            timeZone: "UTC",
        }).format(new Date(`${value.slice(0, 10)}T00:00:00Z`))
        : "Not available";
}
