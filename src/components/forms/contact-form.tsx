"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CheckCircle2, Loader2 } from "lucide-react";
import { TurnstileWidget, Honeypot, antiBotFields } from "@/components/forms/turnstile";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  message: z.string().min(10, "Please provide more detail (at least 10 characters)"),
  consent: z.literal(true, { error: "You must accept to continue" }),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactFormData) => {
    setStatus("submitting");
    try {
      const res = await fetch("/api/leads/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, ...antiBotFields() }),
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
        <CheckCircle2 className="h-10 w-10 text-emerald-500 mx-auto mb-3" />
        <h3 className="font-semibold text-slate-900 mb-2">Message Received</h3>
        <p className="text-slate-600">Thank you for reaching out. We&apos;ll respond within one business day.</p>
        <Button variant="ghost" className="mt-4" onClick={() => setStatus("idle")}>Send another message</Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="name" required>Full Name</Label>
          <Input id="name" placeholder="Your name" {...register("name")} error={errors.name?.message} />
          {errors.name && <p className="text-xs text-red-500" role="alert">{errors.name.message}</p>}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email" required>Email Address</Label>
          <Input id="email" type="email" placeholder="you@company.com" {...register("email")} error={errors.email?.message} />
          {errors.email && <p className="text-xs text-red-500" role="alert">{errors.email.message}</p>}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="phone">Phone (optional)</Label>
        <Input id="phone" type="tel" placeholder="+971 XX XXX XXXX" {...register("phone")} />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="message" required>Message</Label>
        <Textarea
          id="message"
          placeholder="Tell us about your project, question or how we can help..."
          rows={5}
          {...register("message")}
          error={errors.message?.message}
        />
        {errors.message && <p className="text-xs text-red-500" role="alert">{errors.message.message}</p>}
      </div>

      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id="consent"
          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
          {...register("consent")}
        />
        <Label htmlFor="consent" className="text-sm font-normal text-slate-600 leading-relaxed">
          I agree that Ddotsmedia Technologies LLC may contact me in relation to this enquiry. See our{" "}
          <a href="/privacy-policy" className="text-teal-700 underline underline-offset-2">Privacy Policy</a>.
        </Label>
      </div>
      {errors.consent && <p className="text-xs text-red-500" role="alert">{errors.consent.message}</p>}

      {status === "error" && (
        <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700" role="alert">
          Sorry, your message could not be sent. Please try again or email us directly.
        </div>
      )}

      <Honeypot />
      <TurnstileWidget />

      <Button type="submit" disabled={status === "submitting"} size="lg" className="w-full sm:w-auto">
        {status === "submitting" ? (
          <><Loader2 className="h-4 w-4 animate-spin" /> Sending...</>
        ) : (
          "Send Message"
        )}
      </Button>
    </form>
  );
}
