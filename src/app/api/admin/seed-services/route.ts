/* eslint-disable */
import { NextRequest, NextResponse } from "next/server";
import { getPayload } from "payload";
import configPromise from "@payload-config";

const SEED_SERVICES = [
  // ── Software Development ───────────────────────────────────────────────────
  { title: "Web Application Development", slug: "web-app-development", category: "software-development", order: 1, status: "active", featured: true, shortDescription: "Custom web apps, portals and platforms built with modern technology stacks." },
  { title: "Mobile App Development",      slug: "mobile-app-development", category: "software-development", order: 2, status: "active", featured: true, shortDescription: "iOS and Android apps using React Native and native development approaches." },
  { title: "ERP & CRM Development",       slug: "erp-crm",               category: "software-development", order: 3, status: "active", shortDescription: "Custom enterprise resource planning and customer relationship management systems." },
  { title: "SaaS Product Development",    slug: "saas-development",       category: "software-development", order: 4, status: "active", shortDescription: "Multi-tenant software-as-a-service products from concept to production." },
  { title: "UI/UX Design",                slug: "ui-ux-design",           category: "software-development", order: 5, status: "active", shortDescription: "User research, interface design, prototyping and design systems." },
  { title: "Cloud & DevOps",              slug: "cloud-devops",           category: "software-development", order: 6, status: "active", shortDescription: "Cloud infrastructure, CI/CD pipelines, containerisation and DevOps practices." },
  // ── IT Support ────────────────────────────────────────────────────────────
  { title: "Business IT Support",         slug: "it-support",             category: "it-support",           order: 1, status: "active", featured: true, shortDescription: "Responsive IT maintenance, troubleshooting and support for UAE businesses." },
  { title: "Networking & Security",       slug: "networking",             category: "it-support",           order: 2, status: "active", shortDescription: "Network installation, configuration, monitoring and security hardening." },
  { title: "CCTV & Surveillance",         slug: "cctv",                   category: "it-support",           order: 3, status: "active", shortDescription: "CCTV system design, installation and management for offices and commercial premises." },
  { title: "Cloud Infrastructure",        slug: "cloud-infrastructure",   category: "it-support",           order: 4, status: "active", shortDescription: "VPS, cloud server setup, management and cost optimisation." },
  { title: "Professional Business Email", slug: "business-email",         category: "it-support",           order: 5, status: "active", shortDescription: "Business email configuration, hosting and migration for UAE companies." },
  // ── Digital Growth ────────────────────────────────────────────────────────
  { title: "Search Engine Optimisation",  slug: "seo",                    category: "digital-marketing",    order: 1, status: "active", featured: true, shortDescription: "Technical and content SEO to improve your visibility in UAE and international search results." },
  { title: "Digital Marketing",           slug: "digital-marketing",      category: "digital-marketing",    order: 2, status: "active", shortDescription: "Paid and organic digital marketing strategies to reach your target audience." },
  { title: "HR Consultancy",              slug: "hr-recruitment",         category: "hr-recruitment",       order: 1, status: "active", shortDescription: "HR advisory and recruitment services helping UAE businesses find and retain talent." },
];

export async function POST(req: NextRequest) {
  // Seed is disabled unless SEED_SECRET is set; secret travels in a header, never the URL
  const secret = process.env.SEED_SECRET;
  if (!secret) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (req.headers.get("x-seed-secret") !== secret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = await getPayload({ config: configPromise });
  const results: any[] = [];

  for (const svc of SEED_SERVICES) {
    try {
      const existing = await payload.find({ collection: "services", where: { slug: { equals: svc.slug } }, limit: 1 });
      if (existing.totalDocs > 0) { results.push({ title: svc.title, action: "skipped" }); continue; }
      const created = await payload.create({ collection: "services", data: svc as any });
      results.push({ title: svc.title, action: "created", id: created.id });
    } catch (err: any) {
      results.push({ title: svc.title, action: "error", error: err?.message });
    }
  }

  const c = results.filter(r => r.action === "created").length;
  const s = results.filter(r => r.action === "skipped").length;
  return NextResponse.json({ message: `Services seed: ${c} created, ${s} skipped`, results });
}
