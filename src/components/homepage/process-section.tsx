import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Heading } from "@/components/ui/heading";
import { FeatureCard } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";

const steps = [
  { n: "01", title: "Discover", description: "We learn about your business, goals, users and constraints before writing a line of code." },
  { n: "02", title: "Define", description: "We document requirements, technical decisions and delivery scope so everyone is aligned." },
  { n: "03", title: "Design", description: "UI/UX designs, prototypes and design systems that match your brand and user expectations." },
  { n: "04", title: "Develop", description: "We build in maintainable phases with continuous testing and regular progress updates." },
  { n: "05", title: "Test", description: "Automated and manual tests across devices, browsers and user journeys before release." },
  { n: "06", title: "Deploy", description: "Zero-downtime deployments with health checks and a documented rollback plan." },
  { n: "07", title: "Support", description: "Documentation, training and ongoing support to help you operate and evolve your platform." },
];

export function ProcessSection() {
  return (
    <Section tone="deep" labelledBy="process-heading">
      <div className="container">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <Eyebrow>Our Process</Eyebrow>
          <Heading id="process-heading" className="mt-5 mb-5">How We Deliver Your Project</Heading>
          <p className="text-base leading-relaxed text-white/50 md:text-lg">
            A structured delivery process that keeps you informed and in control at every stage.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal key={step.n} delay={(i % 4) * 0.06} className={i === 6 ? "sm:col-span-2 lg:col-span-2" : undefined}>
              <FeatureCard className="relative h-full overflow-hidden">
                <span
                  className="pointer-events-none absolute -right-2 -top-4 font-mono text-8xl font-black leading-none text-white/[0.03] select-none"
                  aria-hidden="true"
                >
                  {step.n}
                </span>
                <div className="relative mb-4 flex items-center gap-3">
                  <span className="inline-flex size-9 items-center justify-center rounded-tile border border-teal-500/30 bg-teal-500/15 font-mono text-[13px] font-bold text-teal-300">
                    {step.n}
                  </span>
                </div>
                <h3 className="relative mb-2 text-base font-bold text-white">{step.title}</h3>
                <p className="relative text-sm leading-relaxed text-white/55">{step.description}</p>
              </FeatureCard>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
