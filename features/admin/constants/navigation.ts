import {
  ChartNoAxesCombined,
  ClipboardList,
  FileCheck,
  Gavel,
  Handshake,
  LayoutDashboard,
  Megaphone,
  Settings,
  UsersRound,
  Wallet,
} from "lucide-react";

export const adminNavGroups = [
  {
    label: "Workspace",
    items: [
      ["Overview", LayoutDashboard],
      ["Users", UsersRound],
      ["Campaigns", Megaphone],
      ["Collaborations", Handshake],
      ["Verifications", FileCheck],
      ["Finances", Wallet],
      ["Disputes", Gavel],
      ["Analytics", ChartNoAxesCombined],
    ],
  },
  {
    label: "Workspace Settings",
    items: [
      ["Audit", ClipboardList],
      ["Settings", Settings],
    ],
  },
] as const;
