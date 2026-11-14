/* eslint-disable */
import { NextRequest, NextResponse } from "next/server";
import { getPayload } from "payload";
import configPromise from "@payload-config";
import projectList from "../../../../../scripts/projects.json";

// Source of truth: scripts/projects.json. Existing slugs are skipped, never overwritten.
export async function POST(req: NextRequest) {
  // Admin-only: authenticated Payload session (cookie or bearer) with role "admin".
  const authPayload = await getPayload({ config: configPromise });
  const { user } = await authPayload.auth({ headers: req.headers });
  if (user?.role !== "admin") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const payload = await getPayload({ config: configPromise });

    const results: { title: string; action: string; id?: string; error?: string }[] = [];

    for (const project of projectList as { title: string; slug: string }[]) {
      try {
        // Check if slug already exists
        const existing = await payload.find({
          collection: "projects",
          where: { slug: { equals: project.slug } },
          limit: 1,
        });

        if (existing.totalDocs > 0) {
          results.push({ title: project.title, action: "skipped (already exists)", id: String(existing.docs[0]?.id ?? "") });
          continue;
        }

        const created = await payload.create({
          collection: "projects",
          data: project as any,
        });

        results.push({ title: project.title, action: "created", id: String(created.id) });
      } catch (err: any) {
        results.push({ title: project.title, action: "error", error: err?.message ?? String(err) });
      }
    }

    const created = results.filter(r => r.action === "created").length;
    const skipped = results.filter(r => r.action === "skipped (already exists)").length;
    const errors  = results.filter(r => r.action === "error").length;

    return NextResponse.json({
      message: `Seed complete — ${created} created, ${skipped} skipped, ${errors} errors`,
      results,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message ?? String(err) }, { status: 500 });
  }
}
