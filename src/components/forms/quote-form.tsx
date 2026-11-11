"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  company: z.string().optional(),
  serviceType: z.string().min(1, "Please select a service area"),
  projectDescription: z.string().min(20, "Please describe your project in at least 20 characters"),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  consent: z.boolean().refine((v) => v === true, "You must agree to be contacted"),
});

type FormData = z.infer<typeof schema>;

const serviceOptions = [
  "Web Application Development",
  "Mobile App Development",
  "ERP / CRM Development",
  "SaaS Product Development",
  "UI/UX Design",
  "Cloud & DevOps",
  "IT Infrastructure",
  "CCTV & Surveillance",
  "SEO & Digital Marketing",
  "HR Consultancy",
  "Other",
];

export function QuoteForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/leads/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Submission failed");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <CheckCircle className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-emerald-900 mb-2">Quote Request Received</h2>
        <p className="text-emerald-700">Our team will review your requirements and respond within two working days.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      {status === "error" && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 flex gap-3 text-red-700 text-sm">
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
          Something went wrong. Please try again or email us directly.
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <Label htmlFor="name" required>Full Name</Label>
          <Input id="name" {...register("name")} error={errors.name?.message} placeholder="Your name" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email" required>Email Address</Label>
          <Input id="email" type="email" {...register("email")} error={errors.email?.message} placeholder="you@company.ae" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="phone">Phone / WhatsApp</Label>
          <Input id="phone" {...register("phone")} placeholder="+971 50 000 0000" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="company">Company Name</Label>
          <Input id="company" {...register("company")} placeholder="Your company" />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="serviceType" required>Service Area</Label>
        <select
          id="serviceType"
          {...register("serviceType")}
          className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
        >
          <option value="">Select a service…</option>
          {serviceOptions.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
        {errors.serviceType && <p className="text-xs text-red-600">{errors.serviceType.message}</p>}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="projectDescription" required>Project Description</Label>
        <Textarea
          id="projectDescription"
          {...register("projectDescription")}
          error={errors.projectDescription?.message}
          placeholder="Describe what you need built or solved, any existing systems it must integrate with, and your key goals."
          rows={5}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <Label htmlFor="budget">Budget Range (optional)</Label>
          <select
            id="budget"
            {...register("budget")}
            className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
          >
            <option value="">Prefer not to say</option>
            <option>Under AED 10,000</option>
            <option>AED 10,000 – 25,000</option>
            <option>AED 25,000 – 50,000</option>
            <option>AED 50,000 – 100,000</option>
            <option>AED 100,000+</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="timeline">Desired Timeline (optional)</Label>
          <select
            id="timeline"
            {...register("timeline")}
            className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
          >
            <option value="">Flexible</option>
            <option>ASAP / Urgent</option>
            <option>Within 1 month</option>
            <option>1 – 3 months</option>
            <option>3 – 6 months</option>
            <option>6 months +</option>
          </select>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id="consent"
          {...register("consent")}
          className="mt-1 h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
        />
        <label htmlFor="consent" className="text-sm text-slate-600">
          I agree to Ddotsmedia Technologies contacting me about my enquiry. I have read the{" "}
          <a href="/privacy-policy" className="text-teal-600 underline">Privacy Policy</a>.
        </label>
      </div>
      {errors.consent && <p className="text-xs text-red-600 -mt-4">{errors.consent.message}</p>}

      <Button type="submit" size="lg" disabled={status === "loading"} className="w-full sm:w-auto">
        {status === "loading" ? (
          <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</>
        ) : (
          "Submit Quote Request"
        )}
      </Button>
    </form>
  );
}
