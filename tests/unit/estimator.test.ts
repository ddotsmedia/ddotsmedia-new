import { describe, it, expect, vi } from "vitest";

vi.mock("payload", () => ({ getPayload: async () => ({}) }));

const { computeEstimate, budgetBucket } = await import("@/lib/estimator");

const rules = {
  projectTypes: [{ key: "web-app", label: "Web app", basePriceAED: 40000, enabled: true }],
  addOns: [{ key: "page", label: "Page", unitPriceAED: 1000, maxUnits: 5 }],
  multipliers: { complexityLow: 1, complexityMedium: 1.2, complexityHigh: 1.5, rush: 1.25 },
  range: { lowFactor: 0.9, highFactor: 1.2 },
  assumptions: [{ text: "Excludes hosting." }],
};

describe("computeEstimate", () => {
  it("reports not-configured when the type has no price", () => {
    const r = computeEstimate({ projectTypes: [{ key: "x", label: "X", basePriceAED: 0 }] }, { projectType: "x", addOns: [], complexity: "low", rush: false });
    expect(r.status).toBe("not-configured");
  });

  it("applies complexity, rush and capped add-ons, then the range", () => {
    const r = computeEstimate(rules, { projectType: "web-app", addOns: [{ key: "page", units: 9 }], complexity: "medium", rush: true });
    if (r.status !== "ok") throw new Error("expected ok");
    // base 40000 × 1.2 × 1.25 = 60000; pages capped at 5 × 1000 = 5000; subtotal 65000
    expect(r.lines.reduce((s, l) => s + l.amount, 0)).toBe(65000);
    expect(r.low).toBe(58500); // 65000 × 0.9 = 58500
    expect(r.high).toBe(78000); // 65000 × 1.2 = 78000
    expect(r.assumptions).toEqual(["Excludes hosting."]);
  });

  it("ignores disabled types", () => {
    const r = computeEstimate({ ...rules, projectTypes: [{ ...rules.projectTypes[0]!, enabled: false }] }, { projectType: "web-app", addOns: [], complexity: "low", rush: false });
    expect(r.status).toBe("not-configured");
  });
});

describe("budgetBucket", () => {
  it("maps amounts to quote-form budget options", () => {
    expect(budgetBucket(10_000)).toBe("Under AED 25,000");
    expect(budgetBucket(60_000)).toBe("AED 25,000 – 75,000");
    expect(budgetBucket(300_000)).toBe("Above AED 200,000");
  });
});
