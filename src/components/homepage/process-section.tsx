import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";

const steps = [
  { title: "We talk it through", body: "A call, WhatsApp chat or meeting about what you need, who will use it and your timeline." },
  { title: "You get a written scope and quote", body: "What we will build, what it costs and when it will be ready, agreed before work starts." },
  { title: "We design and build it", body: "In stages, with regular progress updates so you can see it take shape." },
  { title: "Launch and support", body: "We put it live, show your team how to use it and stay available for support afterwards." },
];

/** How a project runs: four plain steps, no jargon. */
export function ProcessSection() {
  return (
    <Section tone="ink" labelledBy="process-heading">
      <div className="container">
        <Heading id="process-heading" className="mb-10 max-w-2xl">
          How a project works
        </Heading>
        <ol className="grid gap-x-10 gap-y-8 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 0.08}>
                <div className="mb-3 font-mono text-sm text-teal-300">{i + 1}</div>
                <h3 className="mb-2 text-base font-bold text-white">{step.title}</h3>
                <p className="text-sm leading-relaxed text-white/60">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
