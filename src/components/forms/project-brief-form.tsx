"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { TurnstileWidget, Honeypot, antiBotFields } from "@/components/forms/turnstile";
import { captureAttribution } from "@/lib/attribution";
import { BUDGET_OPTIONS, GOAL_OPTIONS, TIMELINE_OPTIONS } from "@/lib/project-brief";
import { cn } from "@/lib/utils";

const DRAFT_KEY = "ddots_brief_draft";

const briefSchema = z.object({
  serviceType: z.string().min(1, "Choose a service"),
  goals: z.array(z.enum(GOAL_OPTIONS)).min(1, "Choose at least one goal"),
  budget: z.enum(BUDGET_OPTIONS, { message: "Choose a budget range" }),
  timeline: z.enum(TIMELINE_OPTIONS, { message: "Choose a timeline" }),
  name: z.string().min(2, "Enter your name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().max(30).optional(),
  company: z.string().max(100).optional(),
  notes: z.string().max(3000).optional(),
  consent: z.literal(true, { message: "Please agree so we can reply" }),
});

type BriefForm = z.infer<typeof briefSchema>;

const STEP_FIELDS: (keyof BriefForm)[][] = [
  ["serviceType"],
  ["goals"],
  ["budget", "timeline"],
  ["name", "email", "consent"],
];

const STEP_TITLES = ["Service", "Goals", "Budget & timeline", "Your details"];

export function ProjectBriefForm({
  services,
  initial,
}: {
  services: { title: string }[];
  /** Prefill from /estimate (service, budget bucket). When present, the saved draft is not restored. */
  initial?: { serviceType?: string; budget?: string };
}) {
  const hasInitial = Boolean(initial?.serviceType || initial?.budget);
  const prefilledBudget = (BUDGET_OPTIONS as readonly string[]).includes(initial?.budget ?? "") ? initial?.budget : undefined;
  const serviceOptions = [
    ...services.map((s) => s.title),
    ...(initial?.serviceType && !services.some((s) => s.title === initial.serviceType) ? [initial.serviceType] : []),
  ];
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    reset,
    setValue,
    formState: { errors },
  } = useForm<BriefForm>({
    resolver: zodResolver(briefSchema),
    mode: "onTouched",
    defaultValues: { serviceType: initial?.serviceType ?? "", goals: [], budget: prefilledBudget, timeline: undefined, consent: undefined } as unknown as BriefForm,
  });

  // Restore draft from sessionStorage (per tab; cleared after a successful send).
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(DRAFT_KEY);
      if (raw && !hasInitial) reset(JSON.parse(raw) as BriefForm);
    } catch {
      // ignore corrupt drafts
    }
  }, [reset]);

  // Save draft on every change.
  const values = watch();
  useEffect(() => {
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(values));
    } catch {
      // storage unavailable — form still works
    }
  }, [values]);

  const goals = watch("goals") ?? [];
  const toggleGoal = (goal: (typeof GOAL_OPTIONS)[number]) => {
    const next = goals.includes(goal) ? goals.filter((g) => g !== goal) : [...goals, goal];
    setValue("goals", next, { shouldValidate: true });
  };

  const next = async () => {
    const ok = await trigger(STEP_FIELDS[step]);
    if (ok) setStep((s) => Math.min(s + 1, STEP_TITLES.length - 1));
  };

  const onSubmit = async (data: BriefForm) => {
    setStatus("submitting");
    setError(null);
    try {
      const res = await fetch("/api/leads/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, ...antiBotFields(), ...captureAttribution() }),
      });
      if (!res.ok) {
        const json = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(json.error ?? "Something went wrong. Please try again.");
      }
      sessionStorage.removeItem(DRAFT_KEY);
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div className="rounded-xl border border-teal-200 bg-teal-50 p-8 text-center">
        <CheckCircle2 className="mx-auto mb-4 h-10 w-10 text-teal-600" aria-hidden="true" />
        <h2 className="mb-2 text-xl font-semibold text-slate-900">Thank you — your brief is in.</h2>
        <p className="text-slate-600">We have sent you a confirmation email. Our team usually replies within two working days.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-8">
      <ol className="flex flex-wrap gap-2 text-xs font-semibold" aria-label="Progress">
        {STEP_TITLES.map((title, i) => (
          <li key={title} className={cn("rounded-full px-3 py-1", i === step ? "bg-teal-600 text-white" : i < step ? "bg-teal-100 text-teal-800" : "bg-slate-100 text-slate-500")} aria-current={i === step ? "step" : undefined}>
            {i + 1}. {title}
          </li>
        ))}
      </ol>

      {step === 0 && (
        <fieldset className="space-y-3">
          <legend className="mb-2 font-semibold text-slate-900">Which service do you need?</legend>
          <Label htmlFor="serviceType">Service</Label>
          <select id="serviceType" {...register("serviceType")} className="h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-base md:text-sm">
            <option value="">Select a service</option>
            {serviceOptions.map((title) => (
              <option key={title} value={title}>{title}</option>
            ))}
            <option value="Not sure yet">Not sure yet</option>
          </select>
          {errors.serviceType && <p className="text-sm text-red-600">{errors.serviceType.message}</p>}
        </fieldset>
      )}

      {step === 1 && (
        <fieldset className="space-y-3">
          <legend className="mb-2 font-semibold text-slate-900">What do you want to achieve? Pick any that apply.</legend>
          <div className="flex flex-wrap gap-2">
            {GOAL_OPTIONS.map((goal) => {
              const on = goals.includes(goal);
              return (
                <button
                  key={goal}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleGoal(goal)}
                  className={cn("rounded-full border px-4 py-2 text-sm font-medium transition-colors", on ? "border-teal-600 bg-teal-600 text-white" : "border-slate-300 bg-white text-slate-700 hover:border-teal-400")}
                >
                  {goal}
                </button>
              );
            })}
          </div>
          {errors.goals && <p className="text-sm text-red-600">{errors.goals.message}</p>}
        </fieldset>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <fieldset className="space-y-3">
            <legend className="mb-2 font-semibold text-slate-900">Approximate budget (AED)</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {BUDGET_OPTIONS.map((b) => (
                <label key={b} className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm has-[:checked]:border-teal-600">
                  <input type="radio" value={b} {...register("budget")} className="accent-teal-600" />
                  {b}
                </label>
              ))}
            </div>
            {errors.budget && <p className="text-sm text-red-600">{errors.budget.message}</p>}
          </fieldset>
          <fieldset className="space-y-3">
            <legend className="mb-2 font-semibold text-slate-900">When would you like to start?</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {TIMELINE_OPTIONS.map((t) => (
                <label key={t} className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm has-[:checked]:border-teal-600">
                  <input type="radio" value={t} {...register("timeline")} className="accent-teal-600" />
                  {t}
                </label>
              ))}
            </div>
            {errors.timeline && <p className="text-sm text-red-600">{errors.timeline.message}</p>}
          </fieldset>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Full name *</Label>
              <Input id="name" autoComplete="name" {...register("name")} />
              {errors.name && <p className="text-sm text-red-600">{errors.name.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Work email *</Label>
              <Input id="email" type="email" autoComplete="email" {...register("email")} />
              {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone / WhatsApp</Label>
              <Input id="phone" type="tel" autoComplete="tel" {...register("phone")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company">Company</Label>
              <Input id="company" autoComplete="organization" {...register("company")} />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="notes">Anything else we should know?</Label>
            <Textarea id="notes" rows={4} {...register("notes")} />
          </div>
          <label className="flex items-start gap-3 text-sm text-slate-600">
            <input type="checkbox" className="mt-1 accent-teal-600" {...register("consent")} />
            <span>I agree that Ddotsmedia may contact me about this enquiry. See our privacy policy.</span>
          </label>
          {errors.consent && <p className="text-sm text-red-600">{errors.consent.message}</p>}
          <Honeypot />
          <TurnstileWidget />
        </div>
      )}

      {error && <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <div className="flex items-center justify-between gap-4">
        <Button type="button" variant="outline" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0 || status === "submitting"}>
          Back
        </Button>
        {step < STEP_TITLES.length - 1 ? (
          <Button type="button" onClick={next}>Continue</Button>
        ) : (
          <Button type="submit" disabled={status === "submitting"}>
            {status === "submitting" ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" /> Sending…</> : "Send my brief"}
          </Button>
        )}
      </div>
    </form>
  );
}
