import React from "react";
import Link from "next/link";
import { ArrowRight, Code2, Server, TrendingUp } from "lucide-react";

const divisions = [
  {
    icon: Code2,
    badge: "Core",
    title: "Software & Digital Product Development",
    description:
      "Custom web and mobile applications, SaaS platforms, ERP/CRM systems, UI/UX design, and cloud/DevOps solutions built to your exact requirements.",
    services: ["Web Applications", "Mobile Apps", "SaaS Products", "ERP & CRM", "UI/UX Design", "Cloud & DevOps"],
    href: "/services/software-development",
    gradient: "linear-gradient(135deg, #17A094 0%, #0d4e48 100%)",
    glow: "rgba(23,160,148,0.25)",
    accent: "#6de5db",
  },
  {
    icon: Server,
    badge: "Infrastructure",
    title: "IT Infrastructure & Managed Services",
    description:
      "Reliable business IT support, computer maintenance, networking, CCTV systems, cloud infrastructure, domains and professional business email.",
    services: ["IT Support", "Networking", "CCTV Systems", "Cloud Infrastructure", "Business Email", "Computer Maintenance"],
    href: "/services/it-infrastructure",
    gradient: "linear-gradient(135deg, #1e293b 0%, #334155 100%)",
    glow: "rgba(100,116,139,0.2)",
    accent: "#94a3b8",
  },
  {
    icon: TrendingUp,
    badge: "Growth",
    title: "Digital Growth & Business Services",
    description:
      "SEO, digital marketing, business growth strategies, HR consultancy and recruitment solutions to help your business expand and attract talent.",
    services: ["SEO & Marketing", "Business Growth", "HR Consultancy", "Recruitment", "Social Media", "Analytics"],
    href: "/services/digital-marketing",
    gradient: "linear-gradient(135deg, #064e3b 0%, #065f46 100%)",
    glow: "rgba(16,185,129,0.2)",
    accent: "#6ee7b7",
  },
];

export function ServicesSection() {
  return (
    <section className="section bg-slate-950" aria-labelledby="services-heading">
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "rgba(23,160,148,0.12)", border: "1px solid rgba(23,160,148,0.3)", borderRadius: 99, padding: "5px 14px", fontSize: 12, fontWeight: 700, color: "#34d4c7", letterSpacing: "0.06em", textTransform: "uppercase" as const, marginBottom: 20 }}>
            Our Services
          </div>
          <h2 id="services-heading" className="font-bold text-white mb-5"
            style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", letterSpacing: "-0.01em" }}>
            Three Divisions.{" "}
            <span style={{ background: "linear-gradient(90deg, #34d4c7, #6de5db)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              One Technology Partner.
            </span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 17, lineHeight: 1.75 }}>
            We cover the full spectrum of technology needs for UAE businesses—from building your digital products to keeping your IT running and growing your online presence.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {divisions.map(({ icon: Icon, badge, title, description, services, href, gradient, glow, accent }) => (
            <div key={title}
              style={{
                borderRadius: 16,
                overflow: "hidden",
                border: "1px solid rgba(255,255,255,0.08)",
                background: "#0f172a",
                display: "flex", flexDirection: "column" as const,
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              className="group hover:scale-[1.01]"
            >
              {/* Gradient header band */}
              <div style={{ background: gradient, padding: "28px 24px 24px", position: "relative" as const }}>
                <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 80% 50%, ${glow} 0%, transparent 70%)` }} aria-hidden="true" />
                <div style={{ position: "relative", zIndex: 1 }}>
                  <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 44, height: 44, borderRadius: 12, background: "rgba(255,255,255,0.15)", marginBottom: 14 }}>
                    <Icon size={22} color="#fff" />
                  </div>
                  <div style={{ fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.6)", letterSpacing: "0.1em", textTransform: "uppercase" as const, marginBottom: 6 }}>{badge}</div>
                  <h3 style={{ fontSize: 17, fontWeight: 700, color: "#fff", lineHeight: 1.3 }}>{title}</h3>
                </div>
              </div>

              {/* Body */}
              <div style={{ padding: "22px 24px", flex: 1, display: "flex", flexDirection: "column" as const }}>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", lineHeight: 1.75, marginBottom: 20 }}>{description}</p>

                <ul style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "7px 10px", marginBottom: 24, flex: 1 }}>
                  {services.map(s => (
                    <li key={s} style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12.5, fontWeight: 500, color: "rgba(255,255,255,0.55)" }}>
                      <span style={{ width: 5, height: 5, borderRadius: "50%", background: accent, flexShrink: 0 }} aria-hidden="true" />
                      {s}
                    </li>
                  ))}
                </ul>

                <Link href={href} style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 700, color: accent, textDecoration: "none" }}>
                  Explore services <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `.section.bg-slate-950 { background-color: #020617; }` }} />
    </section>
  );
}
