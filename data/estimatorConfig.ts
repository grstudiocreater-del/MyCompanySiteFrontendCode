export const estimatorCategories = [
  { id: "mobile", label: "Mobile Application", baseMin: 3500, baseMax: 7500, baseWeeks: 6 },
  { id: "web", label: "Web Application", baseMin: 3000, baseMax: 6500, baseWeeks: 5 },
  { id: "website", label: "Business Website", baseMin: 1200, baseMax: 2800, baseWeeks: 3 },
  { id: "backend", label: "Backend Development", baseMin: 2500, baseMax: 5500, baseWeeks: 4 },
  { id: "api", label: "API & Microservices", baseMin: 2200, baseMax: 5000, baseWeeks: 4 },
  { id: "fullstack", label: "Full-Stack Development", baseMin: 5000, baseMax: 11000, baseWeeks: 8 },
  { id: "ai", label: "AI Integration", baseMin: 2800, baseMax: 6500, baseWeeks: 4 },
] as const;

export const complexityLevels = [
  { id: "starter", label: "Focused / MVP", multiplier: 1.0, weekFactor: 1.0 },
  { id: "growth", label: "Standard Production", multiplier: 1.35, weekFactor: 1.3 },
  { id: "enterprise", label: "Complex / Multi-Role", multiplier: 1.75, weekFactor: 1.6 },
] as const;

export const featureCounts = [
  { id: "core", label: "Core (3-5 features)", addMin: 0, addMax: 500, addWeeks: 0 },
  { id: "medium", label: "Standard (6-10 features)", addMin: 1200, addMax: 2500, addWeeks: 2 },
  { id: "large", label: "Extensive (11+ features)", addMin: 2800, addMax: 5500, addWeeks: 4 },
] as const;

export const timelineExpectations = [
  { id: "accelerated", label: "Accelerated (4-6 weeks)", note: "Parallel sprints with prioritized MVP scope", factor: 1.15 },
  { id: "balanced", label: "Balanced (2-3 months)", note: "Standard iterative delivery and QA", factor: 1.0 },
  { id: "flexible", label: "Flexible (3+ months)", note: "Phased milestones and continuous expansion", factor: 0.95 },
] as const;
