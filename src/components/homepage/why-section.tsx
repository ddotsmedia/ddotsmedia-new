import { CheckCircle2, Users, Zap, Shield, HeadphonesIcon, Code2 } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Heading } from "@/components/ui/heading";
import { FeatureCard } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const differentiators = [
  {
    icon: Code2,
    title: "Clean, Maintainable Code",
    description: "Modern, well-documented architectures your team can maintain, extend and hand over without technical debt nightmares.",
    tile: "bg-teal-500/15 text-teal-300",
  },
  {
    icon: Zap,
    title: "Practical Delivery",
    description: "We focus on shipping working software that solves real problems—not elaborate processes that delay your results.",
    tile: "bg-accent-yellow/15 text-accent-yellow",
  },
  {
    icon: Users,
    title: "Direct Communication",
    description: "You talk directly with the people building your product. No account managers or layers of miscommunication.",
    tile: "bg-white/10 text-white/80",
  },
  {
    icon: Shield,
    title: "Security by Default",
    description: "Security controls, access management and data protection are built in from the start, not added as an afterthought.",
    tile: "bg-success/15 text-success",
  },
  {
    icon: HeadphonesIcon,
    title: "Ongoing Support",
    description: "We stay engaged after launch—with documentation, training, monitoring and iterative improvements when you need them.",
    tile: "bg-teal-500/15 text-teal-300",
  },
  {
    icon: CheckCircle2,
    title: "UAE Business Context",
    description: "Based in the UAE, we understand local business culture, regulations, bilingual content needs and the regional tech landscape.",
    tile: "bg-accent-yellow/15 text-accent-yellow",
  },
];

export function WhySection() {
  return (
    <Section tone="ink" labelledBy="why-heading">
      <div className="container grid items-start gap-16 lg:grid-cols-5">
        <div className="lg:sticky lg:top-28 lg:col-span-2">
          <Eyebrow className="mb-6">Why Ddotsmedia</Eyebrow>
          <Heading id="why-heading" className="mb-6">
            A Technology Partner, <span className="text-gradient">Not Just a Vendor</span>
          </Heading>
          <p className="mb-5 text-base leading-relaxed text-white/55">
            We work with UAE businesses that need a reliable technology partner—one that communicates clearly, delivers working software and sticks around when challenges arise.
          </p>
          <p className="text-sm leading-relaxed text-white/45">
            Our approach is to understand your business goals first, then recommend the right technology—not the most expensive or most fashionable solution.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-3">
          {differentiators.map(({ icon: Icon, title, description, tile }, i) => (
            <Reveal key={title} delay={(i % 2) * 0.08}>
              <FeatureCard className="h-full">
                <span className={cn("mb-4 inline-flex size-10 items-center justify-center rounded-tile", tile)}>
                  <Icon className="size-[18px]" aria-hidden="true" />
                </span>
                <h3 className="mb-2 text-base font-bold text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-white/55">{description}</p>
              </FeatureCard>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
