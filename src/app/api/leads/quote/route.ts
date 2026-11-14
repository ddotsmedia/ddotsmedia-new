import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getPayload } from "payload";
import config from "@payload-config";
import { sendLeadNotificationEmail, sendVisitorAutoReply } from "@/lib/email";
import { consumeRateLimit, clientIp } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";
import { getSiteSettings } from "@/lib/site-settings";
import { BUDGET_OPTIONS, GOAL_OPTIONS, TIMELINE_OPTIONS } from "@/lib/project-brief";

const schema = z.object({
  // Step 1
  serviceType: z.string().min(1).max(100),
  // Step 2
  goals: z.array(z.enum(GOAL_OPTIONS)).min(1).max(GOAL_OPTIONS.length),
  // Step 3
  budget: z.enum(BUDGET_OPTIONS),
  timeline: z.enum(TIMELINE_OPTIONS),
  // Step 4
  name: z.string().min(2).max(100),
  email: z.string().email().max(200),
  phone: z.string().max(30).optional(),
  company: z.string().max(100).optional(),
  notes: z.string().max(3000).optional(),
  consent: z.literal(true),
  // Anti-abuse & attribution
  turnstileToken: z.string().max(2048).optional(),
  website: z.string().max(200).optional(), // honeypot — must stay empty
  utmSource: z.string().max(100).optional(),
  utmMedium: z.string().max(100).optional(),
  utmCampaign: z.string().max(100).optional(),
  landingPage: z.string().max(500).optional(),
});

export async function POST(req: NextRequest) {
  const ip = clientIp(req.headers);

  if (!(await consumeRateLimit(`quote:${ip}`))) {
    return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const result = schema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: "Validation failed", issues: result.error.issues }, { status: 422 });
  }
  const data = result.data;

  // Honeypot: pretend success so bots learn nothing, but store and send nothing.
  if (data.website) return NextResponse.json({ success: true }, { status: 201 });

  if (!(await verifyTurnstile(data.turnstileToken, ip))) {
    return NextResponse.json({ error: "Human verification failed. Please try again." }, { status: 403 });
  }

  try {
    const payload = await getPayload({ config });
    const message = [
      `Goals: ${data.goals.join(", ")}`,
      `Timeline: ${data.timeline}`,
      data.notes ? `\n${data.notes}` : "",
    ].join("\n");

    await payload.create({
      collection: "leads",
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone ?? "",
        company: data.company ?? "",
        formType: "project-enquiry",
        serviceInterest: data.serviceType,
        message,
        budget: data.budget,
        timeline: data.timeline,
        status: "new",
        source: "website-quote",
        utmSource: data.utmSource ?? "",
        utmMedium: data.utmMedium ?? "",
        utmCampaign: data.utmCampaign ?? "",
        landingPage: data.landingPage ?? "",
        consent: true,
        ipAddress: ip,
      },
    });

    const settings = await getSiteSettings();
    const wa = settings?.contact?.whatsapp?.replace(/\D/g, "");
    void sendLeadNotificationEmail({ type: "quote", name: data.name, email: data.email, company: data.company, service: data.serviceType, message });
    void sendVisitorAutoReply({ to: data.email, name: data.name, whatsappUrl: wa ? `https://wa.me/${wa}` : null });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("[leads/quote] Failed to save lead:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Failed to process quote request" }, { status: 500 });
  }
}
