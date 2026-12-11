import type { collaborations } from "@/features/creator/data/collaborations";
import type { creators, creatorContracts } from "./creators";

// Example terms and activity for the collaboration preview.
const sampleDetails = {
  funding: "Funded",
  brandContact: "Olivia Bennett · Brand team",
  fee: "$1,800.00 USD",
  deadline: "18 Nov 2026 · 18:00 UTC",
  assignedAdmin: "Alex Morgan",
  accepted: "08 Nov 2026",
  usageRights: "90 days",
  deliverables: [
    { due: "18 Nov 2026", version: "v2", status: "In progress" },
    { due: "14 Nov 2026", version: "v1", status: "Approved" },
    { due: "20 Nov 2026", version: "—", status: "Not started" },
  ],
  activity: [
    { time: "14 Nov · 16:15", title: "Content approved", detail: "The brand accepted the latest submission." },
    { time: "13 Nov · 10:24", title: "Revision requested", detail: "The brand shared feedback with the creator." },
    { time: "12 Nov · 14:10", title: "Campaign funding confirmed", detail: "Creator fee reserved in the campaign balance." },
    { time: "08 Nov · 09:20", title: "Agreement accepted", detail: "The creator accepted the brief and payment terms." },
  ],
};

export function buildCollaborationDetails(
  collaboration: (typeof collaborations)[number],
  creator: (typeof creators)[number],
  contract: (typeof creatorContracts)[number],
) {
  return {
    creatorId: creator.id,
    creator: creator.name,
    brand: collaboration.brand,
    campaign: collaboration.title,
    reference: collaboration.id,
    campaignReference: String(collaboration.campaign.id),
    status: contract.status === "active" ? "Active" : "Terminated",
    funding: sampleDetails.funding,
    handle: creator.instagram ?? creator.tiktok ?? "@samplecreator",
    brandContact: sampleDetails.brandContact,
    fee: sampleDetails.fee,
    deadline: sampleDetails.deadline,
    assignedAdmin: sampleDetails.assignedAdmin,
    accepted: sampleDetails.accepted,
    usageRights: sampleDetails.usageRights,
    deliverables: (collaboration.campaign.deliverables ?? []).map((item, index) => ({
      name: item.title,
      ...sampleDetails.deliverables[index % sampleDetails.deliverables.length],
    })),
    activity: sampleDetails.activity,
  };
}

export type BrandCollaborationDetails = ReturnType<typeof buildCollaborationDetails>;
