export const invitationStatuses = [
  { label: "Pending", count: 2 },
  { label: "Responded", count: 3 },
  { label: "Expired", count: 1 },
] as const;

export type InvitationStatus = (typeof invitationStatuses)[number]["label"];

export const invitations = [
  { id: "vale-studio", brand: "VALE STUDIO", title: "A quieter kind of luxury", category: "Lifestyle", platform: "Instagram", fee: "$2,000", expiry: "11 Nov 2026", accent: "pink" },
  { id: "orbit-audio", brand: "ORBIT AUDIO", title: "Soundtrack your everyday", category: "Technology", platform: "TikTok", fee: "$1,200", expiry: "13 Nov 2026", accent: "green" },
] as const;
