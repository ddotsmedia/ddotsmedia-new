import React from "react";
import Link from "next/link";
import { ArrowRight, MessageSquare } from "lucide-react";

export function CtaSection() {
  return (
    <section
      style={{ background: "#041f1d", position: "relative", overflow: "hidden" }}
      className="section"
      aria-labelledby="cta-heading"
    >
      {/* Radial glow */}
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 800, height: 400, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(23,160,148,0.2) 0%, transparent 70%)", pointerEvents: "none" }} aria-hidden="true" />

      {/* Grid texture */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)`, backgroundSize: "60px 60px", pointerEvents: "none" }} aria-hidden="true" />

      <div className="container relative z-10">
        <div style={{ maxWidth: 680, margin: "0 auto", textAlign: "center" as const }}>

          {/* Badge */}
          <div style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "rgba(23,160,148,0.12)", border: "1px solid rgba(23,160,148,0.3)", borderRadius: 99, padding: "5px 14px", fontSize: 12, fontWeight: 700, color: "#34d4c7", letterSpacing: "0.06em", textTransform: "uppercase" as const, marginBottom: 28 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#34d4c7" }} aria-hidden="true" />
            Start Today
          </div>

          <h2 id="cta-heading" className="font-bold text-white mb-6"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)", letterSpacing: "-0.02em", lineHeight: 1.1 }}>
            Ready to Build{" "}
            <span style={{ background: "linear-gradient(90deg, #34d4c7, #6de5db)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Something Great?
            </span>
          </h2>

          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.55)", lineHeight: 1.75, marginBottom: 44, maxWidth: "50ch", margin: "0 auto 44px" }}>
            Tell us about your project and we&apos;ll discuss the right approach. No jargon, no sales pressure—just an honest conversation about what technology can do for your business.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap" as const, justifyContent: "center", gap: 14 }}>
            <Link href="/request-a-quote"
              style={{
                display: "inline-flex", alignItems: "center", gap: 9,
                background: "#17A094", color: "#fff", fontWeight: 700,
                padding: "16px 32px", borderRadius: 11, fontSize: 15,
                boxShadow: "0 0 40px rgba(23,160,148,0.5)",
                textDecoration: "none",
              }}>
              Request a Quote <ArrowRight size={16} />
            </Link>
            <Link href="/book-a-consultation"
              style={{
                display: "inline-flex", alignItems: "center", gap: 9,
                color: "rgba(255,255,255,0.75)", fontWeight: 600,
                padding: "16px 32px", borderRadius: 11, fontSize: 15,
                border: "1px solid rgba(255,255,255,0.18)",
                textDecoration: "none",
              }}>
              <MessageSquare size={16} /> Book a Free Consultation
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
