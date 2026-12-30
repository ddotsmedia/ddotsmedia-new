import type { Metadata } from "next";
import { Check, ClipboardList, MessageSquare, UserRound, type LucideIcon } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Heading } from "@/components/ui/heading";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { FeatureCard } from "@/components/ui/card";
import { CtaBand } from "@/components/ui/cta-band";
import { Reveal } from "@/components/ui/reveal";
import { PROCESS_STEPS } from "@/lib/process";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "How we work",
  description:
    "How a project with Ddotsmedia runs: we talk it through, you get a written quote with scope, timeline and price, we design and build in stages, then launch and support.",
  path: "/how-we-work",
  keywords: ["web development process", "software project process UAE", "how to hire a web developer Abu Dhabi"],
});

const fromYou: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: UserRound, title: "One point of contact", body: "Someone on your side who can answer questions and make decisions." },
  { icon: ClipboardList, title: "Your content", body: "Text, photos, logo and any existing accounts or systems we need to work with." },
  { icon: MessageSquare, title: "Feedback at each stage", body: "A look at each stage as it is delivered, so changes are made early." },
];

export default function HowWeWorkPage() {
  return (
    <>
      <section aria-labelledby="process-page-heading" className="hero-glow relative overflow-hidden pt-32 pb-20 text-white md:pb-28">
        <div className="container">
          <div className="mb-8">
            <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "How we work" }]} />
          </div>
          <Eyebrow className="mb-6">Process</Eyebrow>
          <Heading as="h1" id="process-page-heading" size="display" className="mb-6 max-w-3xl">
            How we work
          </Heading>
          <p className="max-w-2xl text-lg leading-relaxed text-white/65">
            Four steps, from the first conversation to support after launch. You know the scope, timeline and price before work starts.
          </p>
        </div>
      </section>

      <Section tone="ink" labelledBy="steps-heading">
        <div className="container">
          <h2 id="steps-heading" className="sr-only">
            The four steps
          </h2>
          <ol className="relative grid gap-8">
            {/* Vertical connector between the step markers */}
            <span className="pointer-events-none absolute bottom-10 left-7 top-10 w-px bg-gradient-to-b from-teal-400/60 via-teal-400/20 to-teal-400/60" aria-hidden="true" />
            {PROCESS_STEPS.map(({ icon: Icon, title, body, outcome, details }, i) => (
              <li key={title} className="relative grid gap-6 pl-20 lg:grid-cols-[1fr_1fr] lg:gap-12">
                <span className="absolute left-0 top-0 flex size-14 items-center justify-center rounded-full border border-teal-400/40 bg-ink text-teal-300 shadow-[0_0_24px_rgb(23_160_148/0.25)]">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <Reveal>
                  <div className="mb-2 font-mono text-sm text-white/40">Step {i + 1}</div>
                  <h3 className="mb-3 text-2xl font-bold text-white">{title}</h3>
                  <p className="max-w-[52ch] text-lg leading-relaxed text-white/65">{body}</p>
                </Reveal>
                <Reveal delay={0.08}>
                  <FeatureCard className="h-full p-7">
                    <div className="mb-4 text-xs font-semibold uppercase tracking-[0.08em] text-white/50">You end up with</div>
                    <p className="mb-5 text-base font-bold text-white">{outcome}</p>
                    <ul role="list" className="grid gap-2.5">
                      {details.map((line) => (
                        <li key={line} className="flex items-start gap-2.5 text-base text-white/65">
                          <Check className="mt-1 size-4 shrink-0 text-teal-300" aria-hidden="true" />
                          {line}
                        </li>
                      ))}
                    </ul>
                  </FeatureCard>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="deep" labelledBy="from-you-heading">
        <div className="container">
          <div className="mb-12 max-w-2xl">
            <Eyebrow className="mb-4">Your side</Eyebrow>
            <Heading id="from-you-heading" className="mb-4">
              What helps a project go well
            </Heading>
            <p className="text-base leading-relaxed text-white/60 md:text-lg">Three things on your side keep the work moving.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {fromYou.map(({ icon: Icon, title, body }, i) => (
              <Reveal key={title} delay={i * 0.06} className="h-full">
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

      <Section tone="ink">
        <div className="container">
          <CtaBand
            eyebrow="Start with step one"
            labelledBy="process-cta-heading"
            title="Have a project in mind?"
            body="Tell us what you need, or call or WhatsApp us."
            primary={{ href: "/request-a-quote", label: "Get a quote" }}
            secondary={{ href: "https://wa.me/971558984588", label: "Chat on WhatsApp" }}
          />
        </div>
      </Section>
    </>
  );
}
