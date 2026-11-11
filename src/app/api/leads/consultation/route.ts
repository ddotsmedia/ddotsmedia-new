import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getPayload } from "payload";
import config from "@payload-config";
import { sendLeadNotificationEmail } from "@/lib/email";

const schema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().max(30).optional(),
  company: z.string().max(100).optional(),
  topic: z.string().min(1).max(100),
  message: z.string().min(10).max(2000),
  preferredTime: z.string().max(100).optional(),
  consent: z.literal(true),
});

const ipMap = new Map<string, { count: number; reset: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = ipMap.get(ip);
  if (!entry || now > entry.reset) {
    ipMap.set(ip, { count: 1, reset: now + 15 * 60 * 1000 });
    return true;
  }
  if (entry.count >= 5) return false;
  entry.count++;
  return true;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";

  if (!checkRateLimit(ip)) {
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
