/* eslint-disable */
import { NextRequest, NextResponse } from "next/server";
import { getPayload } from "payload";
import configPromise from "@payload-config";

const SEED_JOBS = [
  {
    title: "Full Stack Developer",
    slug: "full-stack-developer",
    department: "Engineering",
    type: "full-time",
    location: "UAE (Remote-friendly)",
    status: "open",
    featured: true,
  },
  {
    title: "Digital Marketing Specialist",
    slug: "digital-marketing-specialist",
    department: "Marketing",
    type: "full-time",
    location: "UAE",
    status: "open",
    featured: false,
  },
  {
    title: "IT Support Engineer",
    slug: "it-support-engineer",
    department: "IT Support",
    type: "full-time",
    location: "UAE",
    status: "open",
    featured: false,
  },
];

export async function POST(req: NextRequest) {
  // Admin-only: authenticated Payload session (cookie or bearer) with role "admin".
  const authPayload = await getPayload({ config: configPromise });
  const { user } = await authPayload.auth({ headers: req.headers });
  if (user?.role !== "admin") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const payload = await getPayload({ config: configPromise });
  const results: any[] = [];

  for (const job of SEED_JOBS) {
    try {
      const existing = await payload.find({ collection: "job-listings", where: { slug: { equals: job.slug } }, limit: 1 });
      if (existing.totalDocs > 0) { results.push({ title: job.title, action: "skipped" }); continue; }
      const created = await payload.create({ collection: "job-listings", data: job as any });
      results.push({ title: job.title, action: "created", id: created.id });
    } catch (err: any) {
      results.push({ title: job.title, action: "error", error: err?.message });
    }
  }

  const c = results.filter(r => r.action === "created").length;
  const s = results.filter(r => r.action === "skipped").length;
  return NextResponse.json({ message: `Jobs seed: ${c} created, ${s} skipped`, results });
}
