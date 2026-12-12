export const AUTOMATION_TRIGGERS = [
  "lead.created",
  "proposal.sent",
  "proposal.approved",
  "project.created",
  "deadline.upcoming",
  "invoice.due_soon",
  "invoice.overdue",
  "onboarding.completed",
] as const;

export type AutomationTrigger = (typeof AUTOMATION_TRIGGERS)[number];

export type AutomationRule = {
  id: string;
  name: string;
  trigger_event: AutomationTrigger;
  condition_json: string | null;
  action_json: string;
  enabled: number;
  timezone: string;
};

/**
 * Builds an idempotency key so duplicate automation executions are skipped safely.
 */
export function buildExecutionKey(automationId: string, entityId: string, dateBucket: string): string {
  return `${automationId}:${entityId}:${dateBucket}`;
}
