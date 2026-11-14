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
import { TurnstileWidget, Honeypot, antiBotFields } from "@/components/forms/turnstile";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  company: z.string().optional(),
  topic: z.string().min(1, "Please select a topic"),
  message: z.string().min(10, "Please describe your situation briefly"),
  preferredTime: z.string().optional(),
  consent: z.boolean().refine((v) => v === true, "You must agree to be contacted"),
});

type FormData = z.infer<typeof schema>;

export function ConsultationForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/leads/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, ...antiBotFields() }),
      });
      if (!res.ok) throw new Error();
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
        <h2 className="text-xl font-semibold text-emerald-900 mb-2">Consultation Request Sent</h2>
        <p className="text-emerald-700">We&apos;ll be in touch within one business day to confirm a time.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      {status === "error" && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 flex gap-3 text-red-700 text-sm">
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
          Something went wrong. Please try again or contact us directly.
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <Label htmlFor="name" required>Full Name</Label>
          <Input id="name" {...register("name")} error={errors.name?.message} placeholder="Your name" />
          {errors.name && <p className="text-xs text-red-600" role="alert">{errors.name.message}</p>}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email" required>Email Address</Label>
          <Input id="email" type="email" {...register("email")} error={errors.email?.message} placeholder="you@company.ae" />
          {errors.email && <p className="text-xs text-red-600" role="alert">{errors.email.message}</p>}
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
        <Label htmlFor="topic" required>What would you like to discuss?</Label>
        <select
          id="topic"
          {...register("topic")}
          className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-base ring-offset-white md:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
        >
          <option value="">Select a topic…</option>
          <option>Starting a software project</option>
          <option>Improving existing systems</option>
          <option>IT infrastructure or support</option>
          <option>Digital marketing or SEO</option>
          <option>HR and recruitment</option>
          <option>Not sure — just exploring options</option>
        </select>
        {errors.topic && <p className="text-xs text-red-600" role="alert">{errors.topic.message}</p>}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="message" required>Brief overview</Label>
        <Textarea
          id="message"
          {...register("message")}
          error={errors.message?.message}
          placeholder="In a sentence or two, what challenge or goal would you like to discuss?"
          rows={4}
        />
        {errors.message && <p className="text-xs text-red-600" role="alert">{errors.message.message}</p>}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="preferredTime">Preferred call time (optional)</Label>
        <Input
          id="preferredTime"
          {...register("preferredTime")}
          placeholder="e.g. Weekday mornings, Thursday afternoon, any time"
        />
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
          <a href="/privacy-policy" className="text-teal-700 underline underline-offset-2">Privacy Policy</a>.
        </label>
      </div>
      {errors.consent && <p className="text-xs text-red-600 -mt-4" role="alert">{errors.consent.message}</p>}

      <Honeypot />
      <TurnstileWidget />

      <Button type="submit" size="lg" disabled={status === "loading"} className="w-full sm:w-auto">
        {status === "loading" ? (
          <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</>
        ) : (
          "Book My Consultation"
        )}
      </Button>
    </form>
  );
}
