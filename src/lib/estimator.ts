import { getPayload } from "payload";
import configPromise from "@payload-config";
import { BUDGET_OPTIONS } from "@/lib/project-brief";

/** Shape of the EstimatorRules global (only what the calculator reads). */
export interface EstimatorRulesData {
  projectTypes?: { key: string; label: string; basePriceAED: number; enabled?: boolean | null }[] | null;
  addOns?: { key: string; label: string; unitLabel?: string | null; unitPriceAED: number; maxUnits?: number | null }[] | null;
  multipliers?: { complexityLow?: number; complexityMedium?: number; complexityHigh?: number; rush?: number } | null;
  range?: { lowFactor?: number; highFactor?: number } | null;
  assumptions?: { text: string }[] | null;
}

export interface EstimateInput {
  projectType: string;
  addOns: { key: string; units: number }[];
  complexity: "low" | "medium" | "high";
  rush: boolean;
}

export type EstimateResult =
  | { status: "not-configured" }
  | {
      status: "ok";
      currency: "AED";
      low: number;
      high: number;
      lines: { label: string; amount: number }[];
      assumptions: string[];
      budgetBucket: (typeof BUDGET_OPTIONS)[number];
    };

/** Rounds to the nearest 500 AED so the range never looks falsely precise. */
const roundTo500 = (n: number) => Math.round(n / 500) * 500;

/** Maps an amount to the budget option the quote form offers. */
export function budgetBucket(amount: number): (typeof BUDGET_OPTIONS)[number] {
  if (amount < 25_000) return BUDGET_OPTIONS[0];
  if (amount <= 75_000) return BUDGET_OPTIONS[1];
  if (amount <= 200_000) return BUDGET_OPTIONS[2];
  return BUDGET_OPTIONS[3];
}

/** Pure pricing: base × complexity × rush, plus capped add-on units, then the range factors. */
export function computeEstimate(rules: EstimatorRulesData, input: EstimateInput): EstimateResult {
  const type = (rules.projectTypes ?? []).find((t) => t.key === input.projectType && t.enabled !== false);
  if (!type || !type.basePriceAED) return { status: "not-configured" };

  const m = rules.multipliers ?? {};
  const complexityMult =
    input.complexity === "high" ? (m.complexityHigh ?? 1) : input.complexity === "medium" ? (m.complexityMedium ?? 1) : (m.complexityLow ?? 1);
  const rushMult = input.rush ? (m.rush ?? 1) : 1;

  const lines: { label: string; amount: number }[] = [];
  const baseAmount = type.basePriceAED * complexityMult * rushMult;
  lines.push({ label: `${type.label} (base)`, amount: baseAmount });

  for (const req of input.addOns) {
    const addon = (rules.addOns ?? []).find((a) => a.key === req.key);
    if (!addon || req.units <= 0) continue;
    const units = Math.min(Math.floor(req.units), addon.maxUnits ?? 20);
    lines.push({ label: `${addon.label} × ${units}`, amount: addon.unitPriceAED * units });
  }

  const subtotal = lines.reduce((sum, l) => sum + l.amount, 0);
  const lowF = rules.range?.lowFactor ?? 1;
  const highF = rules.range?.highFactor ?? 1;
  const low = roundTo500(subtotal * lowF);
  const high = roundTo500(subtotal * highF);

  return {
    status: "ok",
    currency: "AED",
    low: Math.min(low, high),
    high: Math.max(low, high),
    lines: lines.map((l) => ({ label: l.label, amount: Math.round(l.amount) })),
    assumptions: (rules.assumptions ?? []).map((a) => a.text),
    budgetBucket: budgetBucket(Math.max(low, high)),
  };
}

/** Reads the EstimatorRules global; returns an empty config if the CMS is unavailable. */
export async function getEstimatorRules(): Promise<EstimatorRulesData> {
  try {
    const payload = await getPayload({ config: configPromise });
    return (await payload.findGlobal({ slug: "estimator-rules" })) as unknown as EstimatorRulesData;
  } catch (err) {
    console.error("[estimator] rules unavailable:", err instanceof Error ? err.message : err);
    return {};
  }
}
