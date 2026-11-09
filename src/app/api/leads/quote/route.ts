import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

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

// In-memory rate limit: 3 quote requests per IP per 15 min window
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
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";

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

  // TODO: Persist to Payload CMS Leads collection
  // const payload = await getPayload({ config: payloadConfig });
  // await payload.create({
  //   collection: "leads",
  //   data: {
  //     name: data.name,
  //     email: data.email,
  //     phone: data.phone,
  //     company: data.company,
  //     formType: "quote",
  //     serviceInterest: data.serviceType,
  //     message: data.projectDescription,
  //     budget: data.budget,
  //     timeline: data.timeline,
  //     consent: data.consent,
  //     ipAddress: ip,
  //   },
  // });

  // TODO: Send notification email via Resend
  // const resend = new Resend(process.env.RESEND_API_KEY);
  // await resend.emails.send({ ... });

  console.info("[leads/quote] New quote request from", data.email.split("@")[1]);

  return NextResponse.json({ success: true }, { status: 201 });
}
