import React from "react";
import { Badge } from "@/components/ui/badge";

const steps = [
  { n: "01", title: "Discover", description: "We learn about your business, goals, users and constraints before writing a line of code." },
  { n: "02", title: "Define", description: "We document requirements, technical decisions and delivery scope so everyone is aligned." },
  { n: "03", title: "Design", description: "We create UI/UX designs, prototypes and design systems that match your brand and user expectations." },
  { n: "04", title: "Develop", description: "We build in maintainable phases with continuous testing and regular progress updates." },
  { n: "05", title: "Test", description: "We run automated and manual tests across devices, browsers and user journeys before release." },
  { n: "06", title: "Deploy", description: "We release with zero-downtime deployments, health checks and a documented rollback plan." },
  { n: "07", title: "Support", description: "We provide documentation, training and ongoing support to help you operate and evolve your platform." },
];

export function ProcessSection() {
  return (
    <section className="section bg-teal-950 text-white" aria-labelledby="process-heading">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Badge className="mb-4 bg-teal-600/20 text-teal-300 border-teal-600/30">Our Process</Badge>
          <h2 id="process-heading" className="text-heading-2 font-bold text-white mb-4">
            How We Deliver Your Project
          </h2>
          <p className="text-white/60 text-lg leading-relaxed">
            A structured delivery process that keeps you informed and in control at every stage.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/50 via-blue-500/20 to-transparent hidden md:block" aria-hidden="true" />

          <div className="space-y-6">
            {steps.map((step, _i) => (
              <div key={step.n} className="flex gap-6 group">
                <div className="relative flex-shrink-0">
                  <div className="w-16 h-16 rounded-xl bg-teal-800 border border-white/10 flex items-center justify-center group-hover:border-teal-600/50 group-hover:bg-teal-700 transition-all">
                    <span className="text-sm font-bold text-teal-400">{step.n}</span>
                  </div>
                </div>
                <div className="flex-1 pt-3.5">
                  <h3 className="font-semibold text-white text-lg mb-1">{step.title}</h3>
                  <p className="text-white/50 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
