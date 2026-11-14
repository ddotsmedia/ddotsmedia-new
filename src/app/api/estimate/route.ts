import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { computeEstimate, getEstimatorRules } from "@/lib/estimator";

const schema = z.object({
  projectType: z.string().min(1).max(60),
  addOns: z.array(z.object({ key: z.string().min(1).max(60), units: z.number().int().min(0).max(500) })).max(20),
  complexity: z.enum(["low", "medium", "high"]),
  rush: z.boolean(),
});

/** Stateless price calculation from the EstimatorRules global. Nothing is stored. */
export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Validation failed" }, { status: 422 });

  const rules = await getEstimatorRules();
  return NextResponse.json(computeEstimate(rules, parsed.data));
}
