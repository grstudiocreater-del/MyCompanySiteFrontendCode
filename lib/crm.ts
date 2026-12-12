export const PIPELINE_STAGES = [
  "New Lead",
  "Contacted",
  "Qualified",
  "Discovery",
  "Proposal Sent",
  "Negotiation",
  "Won",
  "Lost",
] as const;

export type PipelineStage = (typeof PIPELINE_STAGES)[number];

export type LeadRecord = {
  id: string;
  name: string;
  email: string;
  company: string | null;
  source: string;
  stage: PipelineStage;
  score: number;
  assigned_to: string | null;
  next_follow_up_at: string | null;
  summary: string | null;
  created_at: string;
};

/**
 * Deterministic lead qualification score (0-100) based on inquiry completeness.
 */
export function computeLeadScore(input: {
  subject: string;
  message: string;
  company?: string;
}): number {
  let score = 25;
  if (input.company && input.company.trim().length > 1) score += 15;
  if (input.message.length >= 120) score += 20;
  if (/budget|timeline|proposal|mvp|android|ios|web|saas|api/i.test(input.message)) score += 25;
  if (/discovery|estimate|package|onboarding/i.test(input.subject)) score += 15;
  return Math.min(100, score);
}
