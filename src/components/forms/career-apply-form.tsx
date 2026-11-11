"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Send, Loader2 } from "lucide-react";

type FormState = "idle" | "submitting" | "success" | "error";

export function CareerApplyForm({ position, department }: { position: string; department?: string }) {
  const [state, setState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("submitting");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = {
      fullName: (form.elements.namedItem("fullName") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value || undefined,
      position,
      department: department ?? "general",
      coverLetter: (form.elements.namedItem("coverLetter") as HTMLTextAreaElement).value || undefined,
      linkedinUrl: (form.elements.namedItem("linkedinUrl") as HTMLInputElement).value || undefined,
      portfolioUrl: (form.elements.namedItem("portfolioUrl") as HTMLInputElement).value || undefined,
      consent: true as const,
    };

    try {
      const res = await fetch("/api/careers/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        throw new Error((json as { error?: string }).error ?? "Submission failed");
      }

      setState("success");
    } catch (err) {
      setState("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (state === "success") {
    return (
      <div className="rounded-xl bg-teal-50 border border-teal-200 p-8 text-center">
        <div className="text-4xl mb-3">✅</div>
        <h3 className="text-lg font-bold text-slate-900 mb-2">Application Received!</h3>
        <p className="text-slate-500 text-sm leading-relaxed">
          Thank you for applying for <strong>{position}</strong>. We review all applications carefully
          and will be in touch if your profile is a match.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="fullName">
            Full name <span className="text-red-500">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            minLength={2}
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="email">
            Email address <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500"
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="phone">
          Phone number (optional)
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500"
          placeholder="+971 50 000 0000"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="coverLetter">
          Cover letter / message
        </label>
        <textarea
          id="coverLetter"
          name="coverLetter"
          rows={5}
          maxLength={3000}
          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 resize-none"
          placeholder="Tell us why you're interested in this role and what makes you a great fit..."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="linkedinUrl">
            LinkedIn URL (optional)
          </label>
          <input
            id="linkedinUrl"
            name="linkedinUrl"
            type="url"
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500"
            placeholder="https://linkedin.com/in/yourname"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="portfolioUrl">
            Portfolio / GitHub (optional)
          </label>
          <input
            id="portfolioUrl"
            name="portfolioUrl"
            type="url"
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500"
            placeholder="https://github.com/yourname"
          />
        </div>
      </div>

      <p className="text-xs text-slate-400 leading-relaxed">
        By submitting this form you consent to Ddotsmedia Technologies LLC processing your personal data for recruitment purposes in accordance with UAE data protection regulations. Your information will be kept securely and not shared with third parties without your consent.
      </p>

      {state === "error" && (
        <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">
          {errorMsg || "Something went wrong. Please try again or email careers@ddotsmedia.com."}
        </div>
      )}

      <Button type="submit" disabled={state === "submitting"} className="w-full md:w-auto">
        {state === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Submitting…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" /> Submit Application
          </>
        )}
      </Button>
    </form>
  );
}
