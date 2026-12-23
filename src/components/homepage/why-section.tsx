import { FileText, Layers, LifeBuoy, MapPin, MessageCircle, ServerCog, type LucideIcon } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Heading } from "@/components/ui/heading";
import { FeatureCard } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const reasons: { icon: LucideIcon; title: string; body: string; wide?: boolean }[] = [
  {
    icon: ServerCog,
    title: "We run what we build",
    body: "We build and run our own live platforms, so the hosting, updates and support we offer you are things we do every day for ourselves.",
    wide: true,
  },
  {
    icon: FileText,
    title: "A written quote first",
    body: "Scope, timeline and price in writing, so you know exactly what you're getting.",
  },
  {
    icon: Layers,
    title: "Built in stages",
    body: "Regular progress updates, so you can see the work take shape.",
  },
  {
    icon: LifeBuoy,
    title: "Support after launch",
    body: "We show your team how to use it and stay available afterwards.",
  },
  {
    icon: MessageCircle,
    title: "Easy to reach",
    body: "Call, email or chat on WhatsApp, whichever suits you.",
  },
  {
    icon: MapPin,
    title: "Based in Abu Dhabi",
    body: "A UAE company working with businesses in Abu Dhabi, Dubai and across the Emirates. We can also set up the IT around your software.",
    wide: true,
  },
];

/** Why clients pick us: six plain reasons in a bento grid. Every line restates something the site already says. */
export function WhySection() {
  return (
    <Section tone="ink" labelledBy="why-heading">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_50%_60%_at_80%_0%,rgb(23_160_148/0.16),transparent_70%)]"
        aria-hidden="true"
      />
      <div className="container relative">
        <div className="mb-12 max-w-2xl">
          <Eyebrow className="mb-4">Why Ddotsmedia</Eyebrow>
          <Heading id="why-heading" className="mb-4">
            What working with us is like
          </Heading>
          <p className="text-base leading-relaxed text-white/60 md:text-lg">
            Plain answers, a written quote and a team that stays around after launch.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, title, body, wide }, i) => (
            <Reveal key={title} delay={(i % 4) * 0.06} className={cn("h-full", wide && "lg:col-span-2")}>
              <FeatureCard className="h-full p-7">
                <span className="mb-5 flex size-11 items-center justify-center rounded-tile bg-teal-500/15 text-teal-300">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mb-2 text-lg font-bold text-white">{title}</h3>
                <p className="text-base leading-relaxed text-white/60">{body}</p>
              </FeatureCard>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
