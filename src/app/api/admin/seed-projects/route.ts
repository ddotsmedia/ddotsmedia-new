/* eslint-disable */
import { NextRequest, NextResponse } from "next/server";
import { getPayload } from "payload";
import configPromise from "@payload-config";

const SEED_PROJECTS = [
  {
    title: "Ddotsmedia Jobs",
    slug: "ddotsmedia-jobs",
    category: "job-portal",
    status: "live",
    featured: true,
    projectEmoji: "💼",
    accentColor: "#17A094",
    screenshotPath: "/images/preview-jobs.jpg",
    summary: "A full-featured job listing and recruitment platform serving the Kerala and UAE job markets, connecting employers with top talent.",
    liveUrl: "https://ddotsmediajobs.com",
    highlights: [
      { text: "Job listings portal" },
      { text: "Employer dashboard" },
      { text: "Resume management" },
      { text: "SMS alerts" },
    ],
    technologies: [
      { name: "Next.js", role: "frontend" },
      { name: "Node.js", role: "backend" },
      { name: "PostgreSQL", role: "database" },
      { name: "Redis", role: "backend" },
    ],
  },
  {
    title: "AyurConnect",
    slug: "ayurconnect",
    category: "healthcare",
    status: "live",
    featured: true,
    projectEmoji: "🌿",
    accentColor: "#16a34a",
    screenshotPath: "/images/preview-ayurconnect.jpg",
    summary: "A digital wellness platform for the Ayurveda sector — connecting practitioners, clinics and patients across the region.",
    liveUrl: "https://ayurconnect.com",
    highlights: [
      { text: "Doctor profiles" },
      { text: "Appointment booking" },
      { text: "Teleconsultation" },
      { text: "Health articles" },
    ],
    technologies: [
      { name: "Next.js", role: "frontend" },
      { name: "Node.js", role: "backend" },
      { name: "MongoDB", role: "database" },
      { name: "AWS S3", role: "devops" },
    ],
  },
  {
    title: "Synergy Typing",
    slug: "synergy-typing",
    category: "education",
    status: "live",
    featured: true,
    projectEmoji: "⌨️",
    accentColor: "#6366f1",
    screenshotPath: "/images/preview-synergy.jpg",
    summary: "An online typing education and practice platform with gamified lessons, real-time WPM tracking and performance certificates.",
    liveUrl: "https://synergytyping.com",
    highlights: [
      { text: "Real-time WPM tracker" },
      { text: "Gamified lessons" },
      { text: "Certificates" },
      { text: "Leaderboard" },
    ],
    technologies: [
      { name: "React", role: "frontend" },
      { name: "Node.js", role: "backend" },
      { name: "WebSockets", role: "backend" },
      { name: "Chart.js", role: "frontend" },
    ],
  },
  {
    title: "Little Smarties Nursery",
    slug: "lsn-nursery",
    category: "education",
    status: "live",
    featured: true,
    projectEmoji: "🎨",
    accentColor: "#ea580c",
    screenshotPath: "/images/preview-bayrotna.jpg",
    summary: "A modern nursery school website for a UAE childcare centre — facility showcase, parent portal, admissions, and admin CMS.",
    liveUrl: "https://bayrotna.ae",
    highlights: [
      { text: "Parent portal" },
      { text: "Admissions flow" },
      { text: "Photo gallery" },
      { text: "Event calendar" },
    ],
    technologies: [
      { name: "Next.js", role: "frontend" },
      { name: "Payload CMS", role: "cms" },
      { name: "PostgreSQL", role: "database" },
      { name: "Cloudinary", role: "devops" },
    ],
  },
  {
    title: "Abu Dhabi Malayalees",
    slug: "abu-dhabi-malayalees",
    category: "community",
    status: "live",
    featured: true,
    projectEmoji: "🤝",
    accentColor: "#2563eb",
    screenshotPath: "/images/preview-abudhabimalayalees.jpg",
    summary: "A thriving community platform for the Abu Dhabi Malayalam-speaking community — events, classifieds, groups and networking.",
    liveUrl: "https://abudhabimalayalees.com",
    highlights: [
      { text: "Community groups" },
      { text: "Event listings" },
      { text: "Classifieds" },
      { text: "Member profiles" },
    ],
    technologies: [
      { name: "Next.js", role: "frontend" },
      { name: "Node.js", role: "backend" },
      { name: "PostgreSQL", role: "database" },
      { name: "Firebase", role: "backend" },
    ],
  },
  {
    title: "Gayathi CRM",
    slug: "gayathi-crm",
    category: "whatsapp-crm",
    status: "live",
    featured: true,
    projectEmoji: "💬",
    accentColor: "#059669",
    screenshotPath: "/images/preview-gayathi.jpg",
    summary: "An enterprise-grade WhatsApp CRM built for broadcast marketing — multi-group management, automation and analytics.",
    liveUrl: "https://gayathi.ae",
    highlights: [
      { text: "Multi-group management" },
      { text: "Broadcast automation" },
      { text: "Contact segmentation" },
      { text: "Analytics" },
    ],
    technologies: [
      { name: "React", role: "frontend" },
      { name: "Node.js", role: "backend" },
      { name: "Redis", role: "database" },
      { name: "WhatsApp API", role: "backend" },
    ],
  },
];

export async function POST(req: NextRequest) {
  // Seed is disabled unless SEED_SECRET is set; secret travels in a header, never the URL
  const secret = process.env.SEED_SECRET;
  if (!secret) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (req.headers.get("x-seed-secret") !== secret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const payload = await getPayload({ config: configPromise });

    const results: { title: string; action: string; id?: string; error?: string }[] = [];

    for (const project of SEED_PROJECTS) {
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
