export const mayaCollaboration = {
  creator: "Maya Chen", brand: "Aster", campaign: "Everyday Rituals", due: "18 Nov 2026", deliverable: "Instagram reel", status: "Active",
  reference: "COL-1048", campaignReference: "CMP-2184", funding: "Funded", handle: "@mayachen", brandContact: "Olivia Bennett · Aster Studio", fee: "$1,800.00 USD", deadline: "18 Nov 2026 · 18:00 UTC", assignedAdmin: "Alex Morgan", accepted: "08 Nov 2026", usageRights: "90 days",
  deliverables: [
    { name: "Instagram reel", due: "18 Nov 2026", version: "v2", status: "In progress" },
    { name: "Story set 01", due: "14 Nov 2026", version: "v1", status: "Approved" },
    { name: "Story set 02", due: "20 Nov 2026", version: "—", status: "Not started" },
  ],
  activity: [
    { time: "14 Nov · 16:15", title: "Story set 01 approved", detail: "Olivia Bennett · Version 1 accepted" },
    { time: "13 Nov · 10:24", title: "Reel revision requested", detail: "Brand requested a clearer product demonstration" },
    { time: "12 Nov · 14:10", title: "Campaign funding confirmed", detail: "Creator fee reserved in campaign balance" },
    { time: "08 Nov · 09:20", title: "Agreement accepted", detail: "Maya Chen accepted the brief and payment terms" },
  ],
};

export const collaborations = [
  mayaCollaboration,
  { creator: "Jordan Ellis", brand: "Forme", campaign: "Move Together", due: "16 Nov 2026", deliverable: "TikTok video", status: "Review" },
  { creator: "Sofia Reyes", brand: "Kinfolk", campaign: "At Home, Naturally", due: "14 Nov 2026", deliverable: "Photo carousel", status: "Overdue" },
  { creator: "Noah Williams", brand: "Aster", campaign: "Everyday Rituals", due: "19 Nov 2026", deliverable: "Instagram story", status: "Active" },
  { creator: "Ella Park", brand: "Muse", campaign: "The Daily Edit", due: "13 Nov 2026", deliverable: "YouTube short", status: "Completed" },
  { creator: "Liam Brooks", brand: "Sunday", campaign: "Slow Weekend", due: "20 Nov 2026", deliverable: "Instagram reel", status: "Active" },
  { creator: "Zoe Martin", brand: "Urban", campaign: "City in Motion", due: "17 Nov 2026", deliverable: "TikTok video", status: "Disputed" },
];
export const collaborationStats = [
  { label: "Active collaborations", value: "1,426", detail: "Across 248 active campaigns", tone: "text-[var(--hype-muted)]" },
  { label: "Awaiting approval", value: "84", detail: "Content ready for review", tone: "text-[var(--hype-muted)]" },
  { label: "Overdue deliverables", value: "23", detail: "Action needed from account owners", tone: "text-red-400" },
  { label: "Completion rate", value: "94.2%", detail: "+2.1 points vs previous month", tone: "text-[var(--hype-green)]" },
];
