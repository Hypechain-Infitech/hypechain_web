// Example requests for the verification workspace preview.
export const verificationMetrics = [
  { label: "Pending reviews", value: "18", detail: "12 creators · 6 brands", tone: "muted" },
  { label: "Approved this week", value: "126", detail: "93% first-pass approval rate", tone: "positive" },
  { label: "Needs more information", value: "7", detail: "Waiting for applicant response", tone: "muted" },
  { label: "Oldest request", value: "2 days", detail: "Target review time: 48 hours", tone: "warning" },
] as const;

export const verificationRequests = [
  { id: "VR-0218", name: "Jordan Ellis", type: "Creator", submitted: "13 Nov · 2 days ago", details: { document: "Passport · United Kingdom", uploaded: "13 Nov 2026", expires: "21 Jul 2031", maskedNumber: "•••• 4826", checklist: [{ label: "Name matches account", status: "Passed" }, { label: "Document validity", status: "Passed" }, { label: "Selfie comparison", status: "Needs review" }, { label: "Duplicate account check", status: "No matches" }] } },
  { id: "VR-0217", name: "Noah Williams", type: "Creator", submitted: "14 Nov · 1 day ago", details: null },
  { id: "VR-0216", name: "Urban Theory", type: "Brand", submitted: "14 Nov · 1 day ago", details: null },
  { id: "VR-0215", name: "Sofia Lane", type: "Creator", submitted: "15 Nov · 4 hours ago", details: null },
  { id: "VR-0214", name: "Lumen Collective", type: "Brand", submitted: "15 Nov · 2 hours ago", details: null },
] as const;
