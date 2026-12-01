export type InvitationStatus = "Pending" | "Accepted" | "Cancelled";
export const brandInvitations: { id: string; creator: string; image: string; campaign: string; offer: number; status: InvitationStatus; sent: string }[] = [
  { id: "maya", creator: "Maya Chen", image: "/creators/maya.png", campaign: "Everyday Rituals", offer: 650, status: "Pending", sent: "Nov 12" },
  { id: "jasmine", creator: "Jasmine Brooks", image: "/creators/jasmine.png", campaign: "Everyday Rituals", offer: 800, status: "Accepted", sent: "Nov 10" },
  { id: "alex", creator: "Alex Morgan", image: "/creators/alex.png", campaign: "Move Together", offer: 550, status: "Pending", sent: "Nov 09" },
  { id: "sofia", creator: "Sofia Rivera", image: "/creators/sofia.png", campaign: "At Home with Aster", offer: 600, status: "Accepted", sent: "Nov 08" },
];
