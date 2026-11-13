import React from "react";

const techGroups = [
  {
    category: "Frontend",
    color: "#3b82f6",
    bg: "rgba(59,130,246,0.1)",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "React Native"],
  },
  {
    category: "Backend",
    color: "#8b5cf6",
    bg: "rgba(139,92,246,0.1)",
    technologies: ["Node.js", "Python", "PostgreSQL", "MongoDB", "Redis"],
  },
  {
    category: "CMS & Commerce",
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.1)",
    technologies: ["Payload CMS", "WordPress", "WooCommerce", "PrestaShop", "Shopify"],
  },
  {
    category: "Cloud & DevOps",
    color: "#10b981",
    bg: "rgba(16,185,129,0.1)",
    technologies: ["Docker", "GitHub Actions", "Nginx", "Linux VPS", "Cloudflare"],
  },
  {
    category: "Integrations",
    color: "#f43f5e",
    bg: "rgba(244,63,94,0.1)",
    technologies: ["WhatsApp API", "Resend / SMTP", "GA4", "Sentry", "Stripe"],
  },
];

export function TechnologySection() {
  return (
    <section className="section" style={{ background: "#020617" }} aria-labelledby="tech-heading">
      <div className="container">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end mb-16">
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "rgba(23,160,148,0.12)", border: "1px solid rgba(23,160,148,0.3)", borderRadius: 99, padding: "5px 14px", fontSize: 12, fontWeight: 700, color: "#34d4c7", letterSpacing: "0.06em", textTransform: "uppercase" as const, marginBottom: 20 }}>
              Technology
            </div>
            <h2 id="tech-heading" className="font-bold text-white mb-5"
              style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", letterSpacing: "-0.01em" }}>
              Built with the Right Tools{" "}
              <span style={{ background: "linear-gradient(90deg, #34d4c7, #6de5db)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                for Your Scale
              </span>
            </h2>
          </div>
          <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 16, lineHeight: 1.75 }}>
            We select stable, proven technologies appropriate for your project&apos;s scale and longevity—not the newest framework for its own sake.
          </p>
        </div>

        {/* Tech groups */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {techGroups.map(({ category, color, bg, technologies }) => (
            <div key={category}
              style={{
                borderRadius: 14,
                border: "1px solid rgba(255,255,255,0.07)",
                background: "rgba(255,255,255,0.03)",
                padding: "20px",
                transition: "border-color 0.2s",
              }}
              className="group hover:border-white/20"
            >
              {/* Category label */}
              <div style={{ display: "inline-flex", alignItems: "center", gap: 7, background: bg, border: `1px solid ${color}40`, borderRadius: 8, padding: "5px 10px", marginBottom: 16 }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: color }} aria-hidden="true" />
                <span style={{ fontSize: 11, fontWeight: 700, color, letterSpacing: "0.06em", textTransform: "uppercase" as const }}>{category}</span>
              </div>

              {/* Tech tags */}
              <div style={{ display: "flex", flexDirection: "column" as const, gap: 7 }}>
                {technologies.map(tech => (
                  <div key={tech} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 500, color: "rgba(255,255,255,0.65)", padding: "6px 10px", borderRadius: 7, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}>
                    <div style={{ width: 5, height: 5, borderRadius: "50%", background: color, opacity: 0.7, flexShrink: 0 }} aria-hidden="true" />
                    {tech}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
