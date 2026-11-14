import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getPayload } from "payload";
import config from "@payload-config";
import { sendLeadNotificationEmail } from "@/lib/email";
import { consumeRateLimit, clientIp } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";

const schema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().max(30).optional(),
  company: z.string().max(100).optional(),
  topic: z.string().min(1).max(100),
  message: z.string().min(10).max(2000),
  preferredTime: z.string().max(100).optional(),
  consent: z.literal(true),
  turnstileToken: z.string().max(2048).optional(),
  website: z.string().max(200).optional(), // honeypot
});

export async function POST(req: NextRequest) {
  const ip = clientIp(req.headers);

  if (!(await consumeRateLimit(`consultation:${ip}`))) {
    return NextResponse.json({ error: "Too many requests." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const result = schema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: result.error.issues },
      { status: 422 }
    );
  }

  if (result.data.website) return NextResponse.json({ success: true }, { status: 201 });
  if (!(await verifyTurnstile(result.data.turnstileToken, ip))) {
    return NextResponse.json({ error: "Human verification failed. Please try again." }, { status: 403 });
  }

  const data = result.data;

  try {
    const payload = await getPayload({ config });

    await payload.create({
      collection: "leads",
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone ?? "",
        company: data.company ?? "",
        formType: "consultation",
        serviceInterest: data.topic,
        message: `${data.message}${data.preferredTime ? `\n\nPreferred time: ${data.preferredTime}` : ""}`,
        status: "new",
        source: "website-consultation",
        consent: true,
        ipAddress: ip,
      },
    });

    void sendLeadNotificationEmail({ type: "consultation", name: data.name, email: data.email, company: data.company, service: data.topic });

    console.info("[leads/consultation] New consultation request saved", { domain: data.email.split("@")[1] });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("[leads/consultation] Failed to save lead:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Failed to process request" }, { status: 500 });
  }
}
