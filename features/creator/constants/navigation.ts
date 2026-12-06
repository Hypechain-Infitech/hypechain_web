import { BarChart3, Clapperboard, Compass, Handshake, Headset, LayoutDashboard, Mail, Send, Settings, Tag, UserRound, Wallet } from "lucide-react";

export const creatorNavGroups = [
  { label: "Workspace", items: [
    ["Overview", LayoutDashboard, "/creator"],
    ["Discover Campaigns", Compass, "/creator/discover"],
    ["My Applications", Send, "/creator/applications"],
    ["Invitations", Mail, "/creator/invitations"],
    ["Offers", Tag, "/creator/offers"],
    ["Collaborations", Handshake, "/creator/collaborations"],
    ["Studio", Clapperboard, "/creator/studio"],
    ["Performance", BarChart3, "/creator/performance"],
    ["Earnings & Payouts", Wallet, "/creator/earnings"],
    ["HypeTag", Tag, "/creator/hypetag"],
  ] },
  { label: "Workspace Settings", items: [
    ["My Profile", UserRound, "/creator/profile"],
    ["Settings", Settings, "/creator/settings"],
    ["Support", Headset, "/creator/support"],
  ] },
] as const;
