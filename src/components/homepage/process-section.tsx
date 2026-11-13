import React from "react";

const steps = [
  { n: "01", title: "Discover", description: "We learn about your business, goals, users and constraints before writing a line of code.", color: "#17A094" },
  { n: "02", title: "Define",   description: "We document requirements, technical decisions and delivery scope so everyone is aligned.", color: "#1ebdb0" },
  { n: "03", title: "Design",   description: "UI/UX designs, prototypes and design systems that match your brand and user expectations.", color: "#34d4c7" },
  { n: "04", title: "Develop",  description: "We build in maintainable phases with continuous testing and regular progress updates.", color: "#17A094" },
  { n: "05", title: "Test",     description: "Automated and manual tests across devices, browsers and user journeys before release.", color: "#1ebdb0" },
  { n: "06", title: "Deploy",   description: "Zero-downtime deployments with health checks and a documented rollback plan.", color: "#34d4c7" },
  { n: "07", title: "Support",  description: "Documentation, training and ongoing support to help you operate and evolve your platform.", color: "#17A094" },
];

export function ProcessSection() {
  return (
    <section className="section" style={{ background: "#0a0f1e" }} aria-labelledby="process-heading">
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "rgba(23,160,148,0.12)", border: "1px solid rgba(23,160,148,0.3)", borderRadius: 99, padding: "5px 14px", fontSize: 12, fontWeight: 700, color: "#34d4c7", letterSpacing: "0.06em", textTransform: "uppercase" as const, marginBottom: 20 }}>
            Our Process
          </div>
          <h2 id="process-heading" className="font-bold text-white mb-5"
            style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", letterSpacing: "-0.01em" }}>
            How We Deliver Your Project
          </h2>
          <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 17, lineHeight: 1.75 }}>
            A structured delivery process that keeps you informed and in control at every stage.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step, i) => (
            <div key={step.n}
              style={{
                borderRadius: 14,
                border: "1px solid rgba(255,255,255,0.07)",
                background: "rgba(255,255,255,0.03)",
                padding: "24px",
                position: "relative" as const,
                overflow: "hidden",
                transition: "border-color 0.2s, background 0.2s",
                /* Extra wide cell for step 7 on the last row */
                ...(i === 6 ? { gridColumn: "span 2" } as React.CSSProperties : {}),
              }}
              className="group hover:border-teal-800 hover:bg-teal-950/20"
            >
              {/* Faint large step number watermark */}
              <div style={{
                position: "absolute", right: -10, top: -16,
                fontSize: 96, fontWeight: 900, color: "rgba(255,255,255,0.025)",
                lineHeight: 1, userSelect: "none",
                fontFamily: "monospace",
              }} aria-hidden="true">
                {step.n}
              </div>

              {/* Accent dot + step number */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: `${step.color}20`, border: `1px solid ${step.color}40`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 13, fontWeight: 800, color: step.color, fontFamily: "monospace" }}>{step.n}</span>
                </div>
                {i < steps.length - 1 && (
                  <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${step.color}30, transparent)` }} aria-hidden="true" />
                )}
              </div>

              <h3 style={{ fontSize: 16, fontWeight: 700, color: "#fff", marginBottom: 8 }}>{step.title}</h3>
              <p style={{ fontSize: 13.5, color: "rgba(255,255,255,0.4)", lineHeight: 1.7 }}>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
