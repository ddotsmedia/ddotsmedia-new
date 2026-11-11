import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getPayload } from "payload";
import config from "@payload-config";

const schema = z.object({
  fullName: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().max(30).optional(),
  position: z.string().min(2).max(100),
  department: z.string().max(50).optional(),
  coverLetter: z.string().max(3000).optional(),
  linkedinUrl: z.string().url().optional().or(z.literal("")),
  portfolioUrl: z.string().url().optional().or(z.literal("")),
  consent: z.literal(true),
});

const ipMap = new Map<string, { count: number; reset: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = ipMap.get(ip);
  if (!entry || now > entry.reset) {
    ipMap.set(ip, { count: 1, reset: now + 60 * 60 * 1000 }); // 1 application per hour per IP
    return true;
  }
  if (entry.count >= 2) return false;
  entry.count++;
  return true;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";

  if (!checkRateLimit(ip)) {
    return NextResponse.json({ error: "Too many applications from this IP." }, { status: 429 });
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
      collection: "career-applications",
      data: {
        fullName: data.fullName,
        email: data.email,
        phone: data.phone ?? "",
        position: data.position,
        department: data.department ?? "general",
        coverLetter: data.coverLetter ?? "",
        linkedinUrl: data.linkedinUrl ?? "",
        portfolioUrl: data.portfolioUrl ?? "",
        status: "new",
        source: "website",
        consentGiven: true,
        ipAddress: ip,
      },
    });

    console.info("[careers/apply] New application saved", { position: data.position });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("[careers/apply] Failed to save application:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Failed to submit application" }, { status: 500 });
  }
}
