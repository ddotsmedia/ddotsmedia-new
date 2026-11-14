/** Shared option lists for the project brief form (client and server). */

export const GOAL_OPTIONS = [
  "Launch a new product",
  "Replace manual processes",
  "Improve our website",
  "Connect our systems",
  "Reach more customers",
  "Other",
] as const;

export const BUDGET_OPTIONS = [
  "Under AED 25,000",
  "AED 25,000 – 75,000",
  "AED 75,000 – 200,000",
  "Above AED 200,000",
  "Not sure yet",
] as const;

export const TIMELINE_OPTIONS = ["Within 1 month", "1–3 months", "3–6 months", "Flexible"] as const;
