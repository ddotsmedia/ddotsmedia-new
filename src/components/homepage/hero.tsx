import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronRight, CheckCircle2, Zap, Shield } from "lucide-react";

export function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "linear-gradient(135deg, #041f1d 0%, #083531 40%, #0d4e48 100%)" }}
      aria-labelledby="hero-heading"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: "72px 72px",
        }}
        aria-hidden="true"
      />

      {/* Radial glow */}
      <div className="absolute top-0 left-0 w-[800px] h-[800px] rounded-full opacity-20" style={{ background: "radial-gradient(circle, #17A094 0%, transparent 70%)", transform: "translate(-40%, -40%)" }} aria-hidden="true" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full opacity-10" style={{ background: "radial-gradient(circle, #F5C42A 0%, transparent 70%)", transform: "translate(40%, 40%)" }} aria-hidden="true" />

      <div className="container relative z-10 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* ── Left: Copy ── */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-8"
              style={{ border: "1px solid rgba(23,160,148,0.4)", background: "rgba(23,160,148,0.12)", color: "#6de5db", fontSize: 13, fontWeight: 600 }}>
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" aria-hidden="true" />
              UAE-Based Technology Partner
            </div>

            <h1 id="hero-heading" className="font-bold text-white mb-6"
              style={{ fontSize: "clamp(2.4rem, 5vw, 4rem)", lineHeight: 1.1, letterSpacing: "-0.02em" }}>
              We Build Technology{" "}
              <span style={{
                background: "linear-gradient(90deg, #34d4c7, #6de5db, #17A094)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                That Moves
              </span>
              {" "}Businesses Forward
            </h1>

            <p style={{ fontSize: 18, color: "rgba(255,255,255,0.65)", lineHeight: 1.75, marginBottom: "2.5rem", maxWidth: "36ch" }}>
              Custom software, digital products and IT solutions for ambitious businesses in the UAE and beyond.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-12">
              <Link href="/request-a-quote"
                style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  background: "#17A094", color: "#fff", fontWeight: 700,
                  padding: "14px 28px", borderRadius: 10, fontSize: 15,
                  boxShadow: "0 0 32px rgba(23,160,148,0.5)",
                  textDecoration: "none", transition: "all 0.2s",
                }}>
                Start a Project <ArrowRight size={16} />
              </Link>
              <Link href="/portfolio"
                style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  color: "rgba(255,255,255,0.85)", fontWeight: 600,
                  padding: "14px 28px", borderRadius: 10, fontSize: 15,
                  border: "1px solid rgba(255,255,255,0.2)",
                  textDecoration: "none", transition: "all 0.2s",
                }}>
                View Our Work <ChevronRight size={16} />
              </Link>
            </div>

            {/* Trust signals */}
            <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "16px 24px", paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
              {[
                { icon: CheckCircle2, label: "10+ Years Experience" },
                { icon: Zap, label: "30+ Live Platforms" },
                { icon: Shield, label: "Security by Default" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: 7, color: "rgba(255,255,255,0.5)", fontSize: 13, fontWeight: 500 }}>
                  <Icon size={14} style={{ color: "#34d4c7" }} />
                  {label}
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Visual panel ── */}
          <div className="hidden lg:block relative">
            {/* Main card — deployment pipeline */}
            <div style={{
              borderRadius: 16,
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(255,255,255,0.05)",
              backdropFilter: "blur(16px)",
              padding: "24px",
              boxShadow: "0 24px 64px rgba(0,0,0,0.3)",
            }}>
              {/* Card header */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ef4444" }} />
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#F5C42A" }} />
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#8DC63F" }} />
                </div>
                <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", fontFamily: "monospace" }}>CI / CD Pipeline</span>
              </div>

              {/* Terminal output */}
              <div style={{ background: "rgba(0,0,0,0.3)", borderRadius: 10, padding: "16px", fontFamily: "monospace", fontSize: 12.5, lineHeight: 1.9, marginBottom: 20 }}>
                <div style={{ color: "#94a3b8" }}>$ git push origin main</div>
                <div style={{ color: "#6de5db" }}>→ Running 24 tests...</div>
                <div style={{ color: "#8DC63F" }}>✓ All tests passed (3.2s)</div>
                <div style={{ color: "#6de5db" }}>→ Building Docker image...</div>
                <div style={{ color: "#8DC63F" }}>✓ Build successful (47s)</div>
                <div style={{ color: "#6de5db" }}>→ Deploying to production...</div>
                <div style={{ color: "#F5C42A", fontWeight: 700 }}>✓ Live at ddotsmedia.com</div>
              </div>

              {/* Metric chips */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
                {[
                  { label: "Uptime", value: "99.9%", color: "#8DC63F" },
                  { label: "Build", value: "47s", color: "#34d4c7" },
                  { label: "Score", value: "98 / 100", color: "#F5C42A" },
                ].map(({ label, value, color }) => (
                  <div key={label} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, padding: "10px 12px", textAlign: "center" as const }}>
                    <div style={{ fontSize: 15, fontWeight: 700, color }}>{value}</div>
                    <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", marginTop: 2, fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" as const }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badge — top right */}
            <div style={{
              position: "absolute" as const, top: -20, right: -20,
              borderRadius: 12,
              border: "1px solid rgba(141,198,63,0.3)",
              background: "rgba(141,198,63,0.1)",
              backdropFilter: "blur(12px)",
              padding: "12px 16px",
              boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#8DC63F", animation: "pulse 2s infinite" }} />
                <span style={{ fontSize: 12, fontWeight: 700, color: "#8DC63F" }}>All Systems Live</span>
              </div>
            </div>

            {/* Floating card — bottom left */}
            <div style={{
              position: "absolute" as const, bottom: -24, left: -24,
              borderRadius: 12,
              border: "1px solid rgba(23,160,148,0.3)",
              background: "rgba(4,31,29,0.9)",
              backdropFilter: "blur(12px)",
              padding: "14px 18px",
              boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
              minWidth: 180,
            }}>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" as const, marginBottom: 8 }}>Stack</div>
              <div style={{ display: "flex", flexWrap: "wrap" as const, gap: 5 }}>
                {["Next.js", "TypeScript", "Docker", "Payload"].map(t => (
                  <span key={t} style={{ fontSize: 10, fontWeight: 600, background: "rgba(23,160,148,0.2)", color: "#6de5db", borderRadius: 6, padding: "3px 8px", border: "1px solid rgba(23,160,148,0.3)" }}>{t}</span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
