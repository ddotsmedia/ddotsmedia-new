import React from "react";
import { CheckCircle2, Users, Zap, Shield, HeadphonesIcon, Code2 } from "lucide-react";

const differentiators = [
  {
    icon: Code2,
    title: "Clean, Maintainable Code",
    description: "Modern, well-documented architectures your team can maintain, extend and hand over without technical debt nightmares.",
    color: "#3b82f6",
  },
  {
    icon: Zap,
    title: "Practical Delivery",
    description: "We focus on shipping working software that solves real problems—not elaborate processes that delay your results.",
    color: "#f59e0b",
  },
  {
    icon: Users,
    title: "Direct Communication",
    description: "You talk directly with the people building your product. No account managers or layers of miscommunication.",
    color: "#8b5cf6",
  },
  {
    icon: Shield,
    title: "Security by Default",
    description: "Security controls, access management and data protection are built in from the start, not added as an afterthought.",
    color: "#10b981",
  },
  {
    icon: HeadphonesIcon,
    title: "Ongoing Support",
    description: "We stay engaged after launch—with documentation, training, monitoring and iterative improvements when you need them.",
    color: "#17A094",
  },
  {
    icon: CheckCircle2,
    title: "UAE Business Context",
    description: "Based in the UAE, we understand local business culture, regulations, bilingual content needs and the regional tech landscape.",
    color: "#f43f5e",
  },
];

export function WhySection() {
  return (
    <section className="section" style={{ background: "#060b18" }} aria-labelledby="why-heading">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">

          {/* Left — sticky heading */}
          <div className="lg:col-span-2 lg:sticky" style={{ top: 96 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "rgba(23,160,148,0.12)", border: "1px solid rgba(23,160,148,0.3)", borderRadius: 99, padding: "5px 14px", fontSize: 12, fontWeight: 700, color: "#34d4c7", letterSpacing: "0.06em", textTransform: "uppercase" as const, marginBottom: 24 }}>
              Why Ddotsmedia
            </div>
            <h2 id="why-heading" className="font-bold text-white mb-6"
              style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", letterSpacing: "-0.01em" }}>
              A Technology Partner,{" "}
              <span style={{ background: "linear-gradient(90deg, #34d4c7, #6de5db)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Not Just a Vendor
              </span>
            </h2>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 16, lineHeight: 1.8, marginBottom: 20 }}>
              We work with UAE businesses that need a reliable technology partner—one that communicates clearly, delivers working software and sticks around when challenges arise.
            </p>
            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 14.5, lineHeight: 1.8 }}>
              Our approach is to understand your business goals first, then recommend the right technology—not the most expensive or most fashionable solution.
            </p>
          </div>

          {/* Right — differentiators */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {differentiators.map(({ icon: Icon, title, description, color }) => (
              <div key={title}
                style={{
                  borderRadius: 14,
                  border: "1px solid rgba(255,255,255,0.07)",
                  background: "rgba(255,255,255,0.03)",
                  padding: "22px",
                  transition: "border-color 0.2s, background 0.2s",
                }}
                className="group hover:border-white/15 hover:bg-white/[0.04]"
              >
                <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 10, background: `${color}18`, border: `1px solid ${color}30`, marginBottom: 14 }}>
                  <Icon size={18} style={{ color }} />
                </div>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: "#fff", marginBottom: 8 }}>{title}</h3>
                <p style={{ fontSize: 13.5, color: "rgba(255,255,255,0.4)", lineHeight: 1.75 }}>{description}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
