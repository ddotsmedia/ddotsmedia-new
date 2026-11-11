import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio — Ddotsmedia Projects & Case Studies",
  description: "Explore software development projects, digital platforms and IT solutions delivered by Ddotsmedia Technologies LLC.",
};

const projects = [
  {
    id: "ddotsmedia-jobs",
    title: "Ddotsmedia Jobs",
    category: "Job Portal",
    emoji: "💼",
    accent: "#17A094",
    bgAccent: "#e6f7f5",
    textAccent: "#0d6b62",
    description: "A full-featured job listing and recruitment platform serving the Kerala and UAE job markets, connecting employers with top talent.",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Redis"],
    highlights: ["10,000+ job listings", "Employer dashboard", "Resume parsing", "SMS alerts"],
    status: "Live",
    screenshot: "/images/preview-jobs.jpg",
    preview: {
      bg: "#f0fdf9",
      header: "#17A094",
      bars: ["#17A094", "#0d9488", "#5eead4"],
      type: "jobs",
    },
  },
  {
    id: "ayurconnect",
    title: "AyurConnect",
    category: "Healthcare Platform",
    emoji: "🌿",
    accent: "#16a34a",
    bgAccent: "#f0f9e8",
    textAccent: "#15803d",
    description: "A digital wellness platform for the Ayurveda sector — connecting practitioners, clinics and patients across the region.",
    technologies: ["Next.js", "Node.js", "MongoDB", "AWS S3"],
    highlights: ["Doctor profiles", "Appointment booking", "Teleconsultation", "Health articles"],
    status: "Live",
    screenshot: "/images/preview-ayurconnect.jpg",
    preview: {
      bg: "#f0fdf4",
      header: "#16a34a",
      bars: ["#16a34a", "#4ade80", "#86efac"],
      type: "healthcare",
    },
  },
  {
    id: "synergy-typing",
    title: "Synergy Typing",
    category: "EdTech Software",
    emoji: "⌨️",
    accent: "#6366f1",
    bgAccent: "#ede9fe",
    textAccent: "#4f46e5",
    description: "An online typing education and practice platform with gamified lessons, real-time WPM tracking and performance certificates.",
    technologies: ["React", "Node.js", "WebSockets", "Chart.js"],
    highlights: ["Real-time WPM tracker", "Gamified lessons", "Certificates", "Leaderboard"],
    status: "Live",
    screenshot: "/images/preview-synergy.jpg",
    preview: {
      bg: "#f5f3ff",
      header: "#6366f1",
      bars: ["#6366f1", "#818cf8", "#a5b4fc"],
      type: "typing",
    },
  },
  {
    id: "lsn-nursery",
    title: "Little Smarties Nursery",
    category: "Education",
    emoji: "🎨",
    accent: "#ea580c",
    bgAccent: "#fef3ec",
    textAccent: "#c2410c",
    description: "A modern nursery school website for a UAE childcare centre — facility showcase, parent portal, admissions, and admin CMS.",
    technologies: ["Next.js", "Payload CMS", "PostgreSQL", "Cloudinary"],
    highlights: ["Parent portal", "Admissions flow", "Photo gallery", "Event calendar"],
    status: "Live",
    screenshot: "/images/preview-bayrotna.jpg",
    preview: {
      bg: "#fff7ed",
      header: "#ea580c",
      bars: ["#ea580c", "#fb923c", "#fdba74"],
      type: "nursery",
    },
  },
  {
    id: "abu-dhabi-malayalees",
    title: "Abu Dhabi Malayalees",
    category: "Community Platform",
    emoji: "🤝",
    accent: "#2563eb",
    bgAccent: "#eff6ff",
    textAccent: "#1d4ed8",
    description: "A thriving community platform for the Abu Dhabi Malayalam-speaking community — events, classifieds, groups and networking.",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Firebase"],
    highlights: ["Community groups", "Event listings", "Classifieds", "120K+ members"],
    status: "Live",
    screenshot: "/images/preview-abudhabimalayalees.jpg",
    preview: {
      bg: "#eff6ff",
      header: "#2563eb",
      bars: ["#2563eb", "#60a5fa", "#93c5fd"],
      type: "community",
    },
  },
  {
    id: "gayathi",
    title: "Gayathi CRM",
    category: "WhatsApp CRM",
    emoji: "💬",
    accent: "#059669",
    bgAccent: "#ecfdf5",
    textAccent: "#047857",
    description: "An enterprise-grade WhatsApp CRM built for broadcast marketing — managing 73+ groups and 120K+ contacts with automation.",
    technologies: ["React", "Node.js", "Redis", "WhatsApp API"],
    highlights: ["73+ WA groups", "Broadcast automation", "Contact segmentation", "Analytics"],
    status: "Live",
    screenshot: "/images/preview-ddotshop.jpg",
    preview: {
      bg: "#f0fdf4",
      header: "#25D366",
      bars: ["#25D366", "#059669", "#6ee7b7"],
      type: "crm",
    },
  },
];

const stats = [
  { value: "30+", label: "Live Platforms" },
  { value: "120K+", label: "End Users" },
  { value: "8+", label: "Years Experience" },
  { value: "UAE & India", label: "Markets Served" },
];

function ProjectPreview({ screenshot, title, accent }: { screenshot: string; title: string; accent: string }) {
  return (
    <div style={{
      background: "#1e293b",
      borderRadius: "12px 12px 0 0",
      overflow: "hidden",
      height: "200px",
      position: "relative",
    }}>
      {/* Browser chrome */}
      <div style={{
        background: "#1e293b",
        height: "28px",
        display: "flex",
        alignItems: "center",
        padding: "0 10px",
        gap: "5px",
        flexShrink: 0,
      }}>
        <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#ef4444", display: "block" }} />
        <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#f59e0b", display: "block" }} />
        <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#22c55e", display: "block" }} />
        <div style={{
          marginLeft: "8px", flex: 1, height: "14px",
          background: "#334155", borderRadius: "3px",
          maxWidth: "180px",
        }} />
      </div>
      {/* Real screenshot */}
      <div style={{ position: "relative", height: "172px", overflow: "hidden" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
          src={screenshot}
          alt={`${title} screenshot`}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top center",
            display: "block",
          }}
        />
        {/* Subtle accent overlay at bottom */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: "40px",
          background: `linear-gradient(to top, ${accent}22, transparent)`,
        }} />
      </div>
    </div>
  );
}

export default function PortfolioPage() {
  return (
    <>
      {/* Hero */}
      <section style={{
        background: "linear-gradient(135deg, #0d3330 0%, #17A094 50%, #0d3330 100%)",
        paddingTop: "7rem", paddingBottom: "5rem",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: "-80px", right: "-80px", width: "400px", height: "400px", borderRadius: "50%", background: "rgba(255,255,255,0.04)" }} />
        <div style={{ position: "absolute", bottom: "-60px", left: "10%", width: "300px", height: "300px", borderRadius: "50%", background: "rgba(245,196,42,0.08)" }} />

        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(255,255,255,0.1)", backdropFilter: "blur(8px)",
            border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: "999px", padding: "6px 16px",
            color: "#a7f3d0", fontSize: "13px", fontWeight: 600, marginBottom: "24px",
          }}>
            <span>✦</span> Portfolio
          </div>

          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, color: "#ffffff", lineHeight: 1.1, marginBottom: "20px", maxWidth: "600px" }}>
            Work We&apos;re <span style={{ color: "#F5C42A" }}>Proud</span> Of
          </h1>

          <p style={{ color: "rgba(255,255,255,0.72)", fontSize: "1.1rem", maxWidth: "480px", lineHeight: 1.7, marginBottom: "48px" }}>
            Digital platforms, job portals, community networks and enterprise tools — built and deployed across UAE and India.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "32px" }}>
            {stats.map((s) => (
              <div key={s.label}>
                <div style={{ fontSize: "1.75rem", fontWeight: 800, color: "#F5C42A" }}>{s.value}</div>
                <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.55)", marginTop: "2px" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Grid */}
      <section style={{ background: "#f8fafc", padding: "80px 0" }}>
        <div className="container">
          <div style={{
            background: "#fffbeb", border: "1px solid #fde68a",
            borderRadius: "10px", padding: "14px 20px",
            marginBottom: "48px", fontSize: "13px", color: "#92400e",
          }}>
            <strong>Content Approval Pending:</strong> Project details require final company verification of attribution, live status and published screenshots before this page goes live.
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "28px" }}>
            {projects.map((p) => (
              <div key={p.id} className="portfolio-card" style={{
                background: "#ffffff", borderRadius: "16px", overflow: "hidden",
                boxShadow: "0 1px 4px rgba(0,0,0,0.06), 0 4px 24px rgba(0,0,0,0.04)",
                border: "1px solid rgba(0,0,0,0.06)",
                display: "flex", flexDirection: "column",
              }}>
                {/* Real screenshot preview */}
                <ProjectPreview screenshot={p.screenshot} title={p.title} accent={p.accent} />

                {/* Card body */}
                <div style={{ padding: "20px 24px", flex: 1, display: "flex", flexDirection: "column" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
                    <span style={{
                      background: p.bgAccent, color: p.textAccent,
                      fontSize: "11px", fontWeight: 600, padding: "3px 10px",
                      borderRadius: "999px",
                    }}>
                      {p.category}
                    </span>
                    <span style={{
                      background: "#dcfce7", color: "#15803d",
                      fontSize: "11px", fontWeight: 700, padding: "3px 10px",
                      borderRadius: "999px",
                    }}>
                      ● {p.status}
                    </span>
                  </div>

                  <h2 style={{ fontSize: "1.15rem", fontWeight: 700, color: "#0f172a", marginBottom: "8px" }}>
                    {p.emoji} {p.title}
                  </h2>

                  <p style={{ fontSize: "0.85rem", color: "#64748b", lineHeight: 1.65, marginBottom: "16px", flex: 1 }}>
                    {p.description}
                  </p>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "16px" }}>
                    {p.highlights.map((h) => (
                      <span key={h} style={{
                        background: p.bgAccent, color: p.textAccent,
                        fontSize: "11px", fontWeight: 600,
                        padding: "3px 9px", borderRadius: "5px",
                      }}>
                        ✓ {h}
                      </span>
                    ))}
                  </div>

                  <div style={{ borderTop: "1px solid #f1f5f9", paddingTop: "14px", display: "flex", flexWrap: "wrap", gap: "5px", alignItems: "center" }}>
                    <span style={{ fontSize: "11px", color: "#94a3b8", marginRight: "2px" }}>Stack:</span>
                    {p.technologies.map((tech) => (
                      <span key={tech} style={{ fontSize: "11px", fontWeight: 500, padding: "2px 7px", borderRadius: "4px", background: "#f1f5f9", color: "#475569" }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div style={{
            marginTop: "72px", textAlign: "center",
            padding: "56px 32px",
            background: "linear-gradient(135deg, #0d3330, #17A094)",
            borderRadius: "24px", position: "relative", overflow: "hidden",
          }}>
            <div style={{ position: "absolute", top: "-40px", right: "-40px", width: "200px", height: "200px", borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
            <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)", fontWeight: 800, color: "#fff", marginBottom: "12px" }}>
              Have a project in mind?
            </h2>
            <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "1rem", marginBottom: "32px" }}>
              Let&apos;s talk about what we can build together.
            </p>
            <a href="/contact" style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              background: "#F5C42A", color: "#0d3330",
              fontWeight: 700, fontSize: "15px",
              padding: "14px 32px", borderRadius: "999px", textDecoration: "none",
            }}>
              Start a Conversation →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
