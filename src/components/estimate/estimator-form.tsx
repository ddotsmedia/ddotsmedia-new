"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export interface EstimatorOptions {
  projectTypes: { key: string; label: string }[];
  addOns: { key: string; label: string; unitLabel: string; maxUnits: number }[];
}

type Result =
  | { status: "not-configured" }
  | {
      status: "ok";
      low: number;
      high: number;
      lines: { label: string; amount: number }[];
      assumptions: string[];
      budgetBucket: string;
    };

const aed = (n: number) => `AED ${n.toLocaleString("en-AE")}`;

export function EstimatorForm({ options }: { options: EstimatorOptions }) {
  const [projectType, setProjectType] = useState(options.projectTypes[0]?.key ?? "");
  const [complexity, setComplexity] = useState<"low" | "medium" | "high">("low");
  const [rush, setRush] = useState(false);
  const [units, setUnits] = useState<Record<string, number>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const typeLabel = options.projectTypes.find((t) => t.key === projectType)?.label ?? "";

  if (options.projectTypes.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
        <p className="mb-4 text-slate-700">Instant pricing is being prepared. Tell us about your project and we will send a quote within two working days.</p>
        <Button asChild>
          <Link href="/request-a-quote">Request a quote</Link>
        </Button>
      </div>
    );
  }

  async function calculate(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectType,
          complexity,
          rush,
          addOns: Object.entries(units).map(([key, u]) => ({ key, units: u })),
        }),
      });
      if (!res.ok) throw new Error("Could not calculate. Please try again.");
      setResult((await res.json()) as Result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not calculate.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-10">
      <form onSubmit={calculate} className="space-y-8" noValidate>
        <div className="space-y-2">
          <Label htmlFor="projectType">Project type</Label>
          <select id="projectType" value={projectType} onChange={(e) => setProjectType(e.target.value)} className="h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-base md:text-sm">
            {options.projectTypes.map((t) => (
              <option key={t.key} value={t.key}>{t.label}</option>
            ))}
          </select>
        </div>

        {options.addOns.length > 0 && (
          <fieldset className="space-y-4">
            <legend className="mb-2 font-semibold text-slate-900">Scope</legend>
            {options.addOns.map((a) => (
              <div key={a.key} className="flex items-center justify-between gap-4">
                <Label htmlFor={`addon-${a.key}`}>{a.label} <span className="text-slate-500">({a.unitLabel})</span></Label>
                <input
                  id={`addon-${a.key}`}
                  type="number"
                  min={0}
                  max={a.maxUnits}
                  value={units[a.key] ?? 0}
                  onChange={(e) => setUnits((u) => ({ ...u, [a.key]: Math.max(0, Math.min(a.maxUnits, Number(e.target.value) || 0)) }))}
                  className="h-10 w-24 rounded-md border border-slate-300 px-3 text-base md:text-sm"
                />
              </div>
            ))}
          </fieldset>
        )}

        <fieldset className="space-y-3">
          <legend className="mb-2 font-semibold text-slate-900">Complexity</legend>
          <div className="flex flex-wrap gap-2">
            {(["low", "medium", "high"] as const).map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={complexity === c}
                onClick={() => setComplexity(c)}
                className={complexity === c ? "rounded-full border border-teal-600 bg-teal-600 px-4 py-2 text-sm font-medium text-white" : "rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700"}
              >
                {c === "low" ? "Simple" : c === "medium" ? "Moderate" : "Complex"}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="flex items-center gap-3 text-sm text-slate-700">
          <input type="checkbox" checked={rush} onChange={(e) => setRush(e.target.checked)} className="accent-teal-600" />
          I need it on a rush timeline
        </label>

        <Button type="submit" disabled={busy}>{busy ? "Calculating…" : "Calculate estimate"}</Button>
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      </form>

      {result?.status === "not-configured" && (
        <p className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-slate-600">
          Pricing for {typeLabel} is not configured yet. Request a quote and we will prepare a proposal.
        </p>
      )}

      {result?.status === "ok" && (
        <div aria-live="polite" className="space-y-6 rounded-xl border border-teal-200 bg-teal-50 p-6">
          <div>
            <p className="text-sm text-slate-600">Indicative range for {typeLabel}</p>
            <p className="text-3xl font-bold text-slate-900">{aed(result.low)} – {aed(result.high)}</p>
          </div>
          <ul className="space-y-1 text-sm text-slate-700">
            {result.lines.map((l) => (
              <li key={l.label} className="flex justify-between gap-4"><span>{l.label}</span><span>{aed(l.amount)}</span></li>
            ))}
          </ul>
          {result.assumptions.length > 0 && (
            <div>
              <p className="mb-2 text-sm font-semibold text-slate-900">Assumptions</p>
              <ul className="list-disc space-y-1 ps-5 text-sm text-slate-600">
                {result.assumptions.map((a) => <li key={a}>{a}</li>)}
              </ul>
            </div>
          )}
          <Button asChild>
            <Link href={`/request-a-quote?service=${encodeURIComponent(typeLabel)}&budget=${encodeURIComponent(result.budgetBucket)}`}>
              Get exact quote
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
