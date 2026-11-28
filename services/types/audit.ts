// Audit records shown in the admin workspace are illustrative preview data.
// Time, date, and context values are formatted for display.
export type AuditResult = "Success" | "Failed";

export interface AuditEvent {
  id?: string;
  event: string;
  actor: string;
  target: string;
  time: string;
  result: AuditResult;
}

export interface AuditContextEntry {
  label: string;
  value: string;
}

/** Fields available on the sample campaign status change detail page. */
export interface AuditEventDetails extends AuditEvent {
  id: string;
  dateTime: string;
  administrator: string;
  role: string;
  targetDetails: string;
  eventType: string;
  source: string;
  campaignReference: string;
  field: string;
  previousValue: string;
  newValue: string;
  reason: string;
  context: readonly AuditContextEntry[];
}

export interface AuditStatPreview {
  label: string;
  value: string;
  detail: string;
  tone: string;
}

export interface AuditFilters {
  search: string;
  actor: string;
}
