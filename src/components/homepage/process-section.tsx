import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { PROCESS_STEPS } from "@/lib/process";

/** How a project runs: four steps drawn as a timeline. */
export function ProcessSection() {
  return (
    <Section tone="ink" labelledBy="process-heading">
      <div className="container">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow className="mb-4">Process</Eyebrow>
            <Heading id="process-heading" className="mb-4">
              How a project works
            </Heading>
            <p className="text-base leading-relaxed text-white/60 md:text-lg">
              Four steps, from the first conversation to support after launch.
            </p>
          </div>
          <Link
            href="/how-we-work"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-300 transition-colors duration-fast ease-soft hover:text-white"
          >
            See how we work <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Connector behind the step markers (desktop only) */}
          <span
            className="pointer-events-none absolute left-7 right-7 top-7 hidden h-px bg-gradient-to-r from-teal-400/60 via-teal-400/25 to-teal-400/60 lg:block"
            aria-hidden="true"
          />
          {PROCESS_STEPS.map(({ icon: Icon, title, body }, i) => (
            <li key={title} className="relative">
              <Reveal delay={i * 0.08}>
                <div className="mb-6 flex items-center gap-4">
                  <span className="relative flex size-14 shrink-0 items-center justify-center rounded-full border border-teal-400/40 bg-ink text-teal-300 shadow-[0_0_24px_rgb(23_160_148/0.25)]">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <span className="relative bg-ink pr-3 font-mono text-sm text-white/40">Step {i + 1}</span>
                </div>
                <h3 className="mb-2 text-lg font-bold text-white">{title}</h3>
                <p className="text-base leading-relaxed text-white/60">{body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
