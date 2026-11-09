import React from "react";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Users, Zap, Shield, HeadphonesIcon, Code2 } from "lucide-react";

const differentiators = [
  {
    icon: Code2,
    title: "Clean, Maintainable Code",
    description:
      "We build with modern, well-documented architectures that your team can maintain, extend and hand over without technical debt nightmares.",
  },
  {
    icon: Zap,
    title: "Practical Delivery",
    description:
      "We focus on shipping working software that solves real problems—not elaborate processes that delay your results.",
  },
  {
    icon: Users,
    title: "Direct Communication",
    description:
      "You talk directly with the people building your product. No account managers or layers of miscommunication.",
  },
  {
    icon: Shield,
    title: "Security by Default",
    description:
      "Security controls, access management and data protection are built in from the start, not added as an afterthought.",
  },
  {
    icon: HeadphonesIcon,
    title: "Ongoing Support",
    description:
      "We stay engaged after launch—with documentation, training, monitoring and iterative improvements when you need them.",
  },
  {
    icon: CheckCircle2,
    title: "UAE Business Context",
    description:
      "Based in the UAE, we understand local business culture, regulations, bilingual content needs and the regional technology landscape.",
  },
];

export function WhySection() {
  return (
    <section className="section bg-white" aria-labelledby="why-heading">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: text */}
          <div className="lg:sticky lg:top-24">
            <Badge className="mb-4">Why Ddotsmedia</Badge>
            <h2 id="why-heading" className="text-heading-2 font-bold text-slate-900 mb-5">
              A Technology Partner, Not Just a Vendor
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed mb-6">
              We work with UAE businesses that need a reliable technology partner—one that communicates clearly, delivers working software and sticks around when challenges arise.
            </p>
            <p className="text-slate-500 leading-relaxed">
              Our approach is to understand your business goals first, then recommend the right technology—not the most expensive or most fashionable solution.
            </p>
          </div>

          {/* Right: differentiators */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {differentiators.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex gap-4 p-5 rounded-xl border border-slate-100 bg-slate-50 hover:border-blue-100 hover:bg-blue-50/30 transition-colors">
                <div className="p-2 rounded-lg bg-white border border-slate-200 text-blue-600 shrink-0 self-start shadow-sm">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1 text-sm">{title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
