import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getPayload } from "payload";
import config from "@payload-config";
import { sendLeadNotificationEmail } from "@/lib/email";

const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email().max(200),
  phone: z.string().max(50).optional(),
  message: z.string().min(10).max(2000),
  consent: z.literal(true),
});

// In-memory rate limiter — replace with Redis/Upstash in production
const rateLimit = new Map<string, { count: number; reset: number }>();
const RATE_LIMIT = 5;
const WINDOW_MS = 15 * 60 * 1000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = rateLimit.get(ip);
  if (!record || now > record.reset) {
    rateLimit.set(ip, { count: 1, reset: now + WINDOW_MS });
    return true;
  }
  if (record.count >= RATE_LIMIT) return false;
  record.count++;
  return true;
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const result = contactSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { error: "Validation failed", details: result.error.flatten() },
      { status: 422 }
    );
  }

  const { name, email, phone, message } = result.data;

  try {
    const payload = await getPayload({ config });

    await payload.create({
      collection: "leads",
      data: {
        name,
        email,
        phone: phone ?? "",
        message,
        formType: "contact",
        status: "new",
        source: "website-contact",
        consent: true,
        ipAddress: ip,
      },
    });

    // Fire-and-forget email notification (configure SMTP in .env.local to enable)
    void sendLeadNotificationEmail({ type: "contact", name, email, message });

    console.info("[lead/contact] New enquiry saved", { source: "contact-form", timestamp: new Date().toISOString() });

    return NextResponse.json({ success: true, message: "Enquiry received" }, { status: 201 });
  } catch (error) {
    console.error("[lead/contact] Failed to save lead:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Failed to process enquiry" }, { status: 500 });
  }
}
