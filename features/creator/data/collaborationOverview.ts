export const asterCollaborationOverview = {
  nextStep: "Your next step: address the feedback on version 2.",
  nextStepDetail: "Morning ritual reel · Due 8 Nov, 23:59 UTC",
  team: "Sophie Ellis · Aster",
  teamDetail: "Brand partnerships · Replies in ~1 day",
  deliverables: [
    { title: "Morning ritual reel", due: "8 Nov", version: "v2", status: "Changes requested", nextStep: "Revise in Studio" },
    { title: "Story frame set", due: "10 Nov", version: "v1", status: "Approved", nextStep: "Add live links" },
  ],
} as const;

export const asterConversation = {
  contact: "Sophie Ellis ? Brand partnerships",
  messages: [
    { id: "sophie", sender: "Sophie Ellis", date: "6 Nov, 09:14 UTC", body: "The opening looks lovely. Please use the exact product name ?Daily Serum? in the on-screen text. I?ve also left a timestamped note on v2.", outgoing: false },
    { id: "maya", sender: "You", date: "6 Nov, 10:02 UTC", body: "Thank you! I?ll update the title and resubmit a new version by tomorrow.", outgoing: true },
  ],
} as const;
