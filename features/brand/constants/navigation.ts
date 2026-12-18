import { BarChart3, Building2, Clapperboard, FileCheck, Handshake, Headset, LayoutDashboard, Mail, Megaphone, Settings, Store, UserRound, UsersRound, Wallet } from "lucide-react";

export const brandNavGroups = [
  { label: "Workspace", items: [
    ["Overview", LayoutDashboard, "/brand"],
    ["Campaigns", Megaphone, "/brand/campaigns"],
    ["Creators", UsersRound, "/brand/creators"],
    ["Store", Store, "/brand/store"],
    ["Applications", FileCheck, "/brand/applications"],
    ["Invitations", Mail, "/brand/invitations"],
    ["Offers", FileCheck, "/brand/offers"],
    ["Collaborations", Handshake, "/brand/collaborations"],
    ["Studio", Clapperboard, "/brand/studio"],
    ["Finances", Wallet, "/brand/finances"],
    ["Analytics", BarChart3, "/brand/analytics"],
  ] },
  { label: "Workspace Settings", items: [
    ["Profile", UserRound, "/brand/profile"],
    ["Organization & Team", Building2, "/brand/organization"],
    ["Settings", Settings, "/brand/settings"],
    ["Support", Headset, "/brand/support"],
  ] },
] as const;
