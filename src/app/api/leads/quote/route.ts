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
  serviceType: z.string().min(1).max(100),
  projectDescription: z.string().min(20).max(5000),
  budget: z.string().max(50).optional(),
  timeline: z.string().max(50).optional(),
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
  if (entry.count >= 3) return false;
  entry.count++;
  return true;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 }
    );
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
        formType: "project-enquiry",
        serviceInterest: data.serviceType,
        message: data.projectDescription,
        budget: data.budget ?? "",
        timeline: data.timeline ?? "",
        status: "new",
        source: "website-quote",
        consent: true,
        ipAddress: ip,
      },
    });

    void sendLeadNotificationEmail({ type: "quote", name: data.name, email: data.email, company: data.company, service: data.serviceType });

    console.info("[leads/quote] New quote request saved", { domain: data.email.split("@")[1] });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("[leads/quote] Failed to save lead:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Failed to process quote request" }, { status: 500 });
  }
}
