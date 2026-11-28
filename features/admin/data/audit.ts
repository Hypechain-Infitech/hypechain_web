export const auditStats = [
  { label: "Admin actions today", value: "142", detail: "Across 8 active administrators", tone: "text-[var(--hype-muted)]" },
  { label: "Sensitive actions", value: "18", detail: "Access, finance and policy changes", tone: "text-[var(--hype-muted)]" },
  { label: "Failed access attempts", value: "3", detail: "No successful unauthorized access", tone: "text-[var(--hype-amber)]" },
  { label: "Audit retention", value: "365 days", detail: "Read-only event history", tone: "text-[var(--hype-muted)]" },
];

export const campaignStatusEvent = {
  id: "EVT-4217", event: "Campaign status changed", actor: "Sam Rivera", target: "Aster · Everyday Rituals", time: "10:22:40", result: "Success",
  dateTime: "15 Nov 2026 · 10:22:40 UTC", administrator: "Sam Rivera · ADM-002", role: "Campaign administrator", targetDetails: "Everyday Rituals · CMP-2184", eventType: "campaign.status.updated", source: "Admin workspace",
  campaignReference: "CMP-2184", field: "Campaign status", previousValue: "Pending approval", newValue: "Active",
  reason: "Campaign brief and funding verified. Approved for launch following policy review.",
  context: [
    { label: "Request ID", value: "req_hc_7f84c291" },
    { label: "IP address", value: "203.0.113.42 · Example address" },
    { label: "Authentication", value: "MFA verified · Administrator session" },
    { label: "Permission checked", value: "campaigns.status.update" },
    { label: "Event integrity", value: "Recorded · No subsequent edits allowed" },
  ],
};

export const auditEvents = [
  { event: "Account verification approved", actor: "Alex Morgan", target: "Maya Chen", time: "10:28:12", result: "Success" },
  campaignStatusEvent,
  { event: "Payout hold applied", actor: "Alex Morgan", target: "PAY-0843", time: "10:18:08", result: "Success" },
  { event: "Role permissions updated", actor: "Taylor Lee", target: "Finance reviewer role", time: "10:04:51", result: "Success" },
  { event: "Dispute escalated", actor: "Alex Morgan", target: "DS-0128", time: "09:56:14", result: "Success" },
  { event: "Admin sign-in rejected", actor: "Unknown actor", target: "Admin authentication", time: "09:41:02", result: "Failed" },
  { event: "Platform fee policy viewed", actor: "Sam Rivera", target: "Global fee settings", time: "09:33:27", result: "Success" },
];
