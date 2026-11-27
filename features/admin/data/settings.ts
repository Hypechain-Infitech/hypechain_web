// Illustrative platform settings and safeguards; not connected to configuration.
export const defaultAdminSettings = {
  platformName: "Hypechain",
  supportEmail: "support@hypechain.com",
  currency: "USD · US Dollar",
  timezone: "UTC",
};

export const adminSafeguards = [
  { label: "Require multi-factor authentication", detail: "Mandatory for all administrator accounts", value: "Enabled", tone: "positive" },
  { label: "Administrator session timeout", detail: "Automatically end inactive sessions", value: "30 minutes", tone: "warning" },
  { label: "Dual approval for large payouts", detail: "A second reviewer is required above $5,000", value: "Enabled", tone: "positive" },
] as const;

// Descriptions identify available configuration areas; values are not connected.
export const adminSettingSections = {
  "Fees & payments": {
    description: "Review platform fees, settlement rules and payout controls.",
    items: [
      { label: "Platform fee", detail: "Fee applied to eligible transactions.", value: "Not available" },
      { label: "Payment processing fees", detail: "Fees charged by payment providers.", value: "Not available" },
      { label: "Payout schedule", detail: "Timing for eligible creator payouts.", value: "Not available" },
      { label: "Large payout approval", detail: "Additional review threshold for payouts.", value: "Example: $5,000" },
    ],
  },
  "Verification policy": {
    description: "Review requirements for verifying accounts and handling review requests.",
    items: [
      { label: "Creator verification", detail: "Identity requirements for creator accounts.", value: "Not available" },
      { label: "Brand verification", detail: "Business verification requirements for brand accounts.", value: "Not available" },
      { label: "Document requirements", detail: "Evidence requested during verification.", value: "Not available" },
      { label: "Review and escalation", detail: "How pending or disputed verification requests are reviewed.", value: "Not available" },
    ],
  },
  "Roles & permissions": {
    description: "Review access levels and administrative permissions.",
    items: [
      { label: "Administrator roles", detail: "Roles assigned to members of the platform team.", value: "Not available" },
      { label: "User and campaign access", detail: "Permissions to review and manage marketplace activity.", value: "Not available" },
      { label: "Financial permissions", detail: "Access to payouts, transactions and approvals.", value: "Not available" },
      { label: "Audit access", detail: "Permissions to view administrative activity records.", value: "Not available" },
    ],
  },
  "Notifications": {
    description: "Review operational alerts and notification delivery.",
    items: [
      { label: "Verification alerts", detail: "Notifications for requests requiring review.", value: "Not available" },
      { label: "Payment alerts", detail: "Updates about payouts and payment issues.", value: "Not available" },
      { label: "Dispute alerts", detail: "Notifications for new or escalated disputes.", value: "Not available" },
      { label: "Delivery channels", detail: "Where administrative notifications are sent.", value: "Not available" },
    ],
  },
  "Security & sessions": {
    description: "Review administrator sign-in and session safeguards.",
    items: [
      { label: "Multi-factor authentication", detail: "Additional sign-in verification for administrators.", value: "Example: enabled" },
      { label: "Session timeout", detail: "Inactivity period before an administrator session ends.", value: "Example: 30 minutes" },
      { label: "Sign-in monitoring", detail: "Review access events and unusual sign-in activity.", value: "Not available" },
      { label: "Session management", detail: "Review and revoke active administrator sessions.", value: "Not available" },
    ],
  },
} as const;
