import type { Metadata } from "next";
import Link from "next/link";
import { getPayload } from "payload";
import configPromise from "@payload-config";

export const metadata: Metadata = {
  title: "Portfolio — Ddotsmedia Projects & Case Studies",
  description: "Explore software development projects, digital platforms and IT solutions delivered by Ddotsmedia Technologies LLC.",
};

// Derive light bg + dark text from an accent hex
function accentPalette(hex: string): { bgAccent: string; textAccent: string } {
  // Strip #
  const h = hex.replace("#", "");
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  // Very light bg: mix with white at 90%
  const bgR = Math.round(r * 0.12 + 255 * 0.88);
  const bgG = Math.round(g * 0.12 + 255 * 0.88);
  const bgB = Math.round(b * 0.12 + 255 * 0.88);
  const bg = `rgb(${bgR},${bgG},${bgB})`;
  // Darker text: darken the accent by 20%
  const tR = Math.round(r * 0.72);
  const tG = Math.round(g * 0.72);
  const tB = Math.round(b * 0.72);
  const text = `rgb(${tR},${tG},${tB})`;
  return { bgAccent: bg, textAccent: text };
}

const CATEGORY_LABELS: Record<string, string> = {
  "web-application": "Web App",
  "mobile-app": "Mobile App",
  "ecommerce": "E-Commerce",
  "job-portal": "Job Portal",
  "healthcare": "Healthcare Platform",
  "education": "Education",
  "community": "Community Platform",
  "corporate-website": "Corporate Website",
  "internal-product": "Internal Product",
  "saas": "SaaS Platform",
  "whatsapp-crm": "WhatsApp CRM",
  "dashboard": "Dashboard",
  "api-backend": "API / Backend",
};

const STATUS_STYLES: Record<string, { bg: string; color: string; label: string }> = {
  live:        { bg: "#dcfce7", color: "#15803d", label: "Live" },
  completed:   { bg: "#eff6ff", color: "#1d4ed8", label: "Completed" },
  "in-progress": { bg: "#fff7ed", color: "#c2410c", label: "In Progress" },
  internal:    { bg: "#f5f3ff", color: "#7c3aed", label: "Internal" },
  prototype:   { bg: "#fef9c3", color: "#854d0e", label: "Prototype" },
  archived:    { bg: "#f8fafc", color: "#64748b", label: "Archived" },
};

const stats = [
  { value: "30+", label: "Live Platforms" },
  { value: "120K+", label: "End Users" },
  { value: "8+", label: "Years Experience" },
  { value: "UAE & India", label: "Markets Served" },
];

/* eslint-disable @typescript-eslint/no-explicit-any */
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
      {/* Screenshot */}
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
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: "40px",
          background: `linear-gradient(to top, ${accent}22, transparent)`,
        }} />
      </div>
    </div>
  );
}

export default async function PortfolioPage() {
  let projects: any[] = [];
  let fetchError = false;

  try {
    const payload = await getPayload({ config: configPromise });
    const result = await payload.find({
      collection: "projects",
      sort: "-updatedAt",
      limit: 50,
      depth: 1,
    });
    // Filter out archived in JS to avoid complex `or` query issues
    projects = result.docs.filter((p: any) => p.status !== "archived" || p.featured);
  } catch (err) {
    console.error("[portfolio] Failed to load projects from CMS:", err);
    // Don't show error if collection simply has no data yet
    fetchError = false;
    projects = [];
  }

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
          {fetchError && (
            <div style={{
              background: "#fef2f2", border: "1px solid #fecaca",
              borderRadius: "10px", padding: "14px 20px",
              marginBottom: "48px", fontSize: "13px", color: "#991b1b",
            }}>
              <strong>Notice:</strong> Could not load projects from the database. Please check the admin panel.
            </div>
          )}

          {!fetchError && projects.length === 0 && (
            <div style={{
              background: "#fffbeb", border: "1px solid #fde68a",
              borderRadius: "10px", padding: "14px 20px",
              marginBottom: "48px", fontSize: "13px", color: "#92400e",
            }}>
              <strong>No projects yet.</strong> Add projects in the{" "}
              <Link href="/admin/collections/projects" style={{ color: "#b45309", textDecoration: "underline" }}>
                admin panel
              </Link>{" "}
              and they will appear here automatically.
            </div>
          )}

          {projects.length > 0 && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "28px" }}>
              {projects.map((p) => {
                const accent = p.accentColor || "#17A094";
                const { bgAccent, textAccent } = accentPalette(accent);
                const categoryLabel = CATEGORY_LABELS[p.category] ?? p.category ?? "Project";
                const statusStyle = STATUS_STYLES[p.status] ?? STATUS_STYLES["live"];
                const emoji = p.projectEmoji || "🚀";
                // Screenshot: prefer uploaded previewImage, then screenshotPath fallback
                const screenshot: string =
                  (p.previewImage as any)?.url ||
                  p.screenshotPath ||
                  "/images/preview-placeholder.jpg";
                const highlights: string[] = (p.highlights ?? []).map((h: any) =>
                  typeof h === "string" ? h : h.text
                );
                const technologies: string[] = (p.technologies ?? []).map((t: any) =>
                  typeof t === "string" ? t : t.name
                );

                return (
                  <div key={p.id} className="portfolio-card" style={{
                    background: "#ffffff", borderRadius: "16px", overflow: "hidden",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.06), 0 4px 24px rgba(0,0,0,0.04)",
                    border: "1px solid rgba(0,0,0,0.06)",
                    display: "flex", flexDirection: "column",
                  }}>
                    <ProjectPreview screenshot={screenshot} title={p.title} accent={accent} />

                    <div style={{ padding: "20px 24px", flex: 1, display: "flex", flexDirection: "column" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
                        <span style={{
                          background: bgAccent, color: textAccent,
                          fontSize: "11px", fontWeight: 600, padding: "3px 10px",
                          borderRadius: "999px",
                        }}>
                          {categoryLabel}
                        </span>
                        <span style={{
                          background: statusStyle.bg, color: statusStyle.color,
                          fontSize: "11px", fontWeight: 700, padding: "3px 10px",
                          borderRadius: "999px",
                        }}>
                          ● {statusStyle.label}
                        </span>
                      </div>

                      <h2 style={{ fontSize: "1.15rem", fontWeight: 700, color: "#0f172a", marginBottom: "8px" }}>
                        {emoji} {p.title}
                      </h2>

                      <p style={{ fontSize: "0.85rem", color: "#64748b", lineHeight: 1.65, marginBottom: "16px", flex: 1 }}>
                        {p.summary}
                      </p>

                      {highlights.length > 0 && (
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "16px" }}>
                          {highlights.slice(0, 4).map((h) => (
                            <span key={h} style={{
                              background: bgAccent, color: textAccent,
                              fontSize: "11px", fontWeight: 600,
                              padding: "3px 9px", borderRadius: "5px",
                            }}>
                              ✓ {h}
                            </span>
                          ))}
                        </div>
                      )}

                      {technologies.length > 0 && (
                        <div style={{ borderTop: "1px solid #f1f5f9", paddingTop: "14px", display: "flex", flexWrap: "wrap", gap: "5px", alignItems: "center" }}>
                          <span style={{ fontSize: "11px", color: "#94a3b8", marginRight: "2px" }}>Stack:</span>
                          {technologies.slice(0, 5).map((tech) => (
                            <span key={tech} style={{ fontSize: "11px", fontWeight: 500, padding: "2px 7px", borderRadius: "4px", background: "#f1f5f9", color: "#475569" }}>
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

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
