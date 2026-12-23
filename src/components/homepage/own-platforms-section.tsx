import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { ProjectCard } from "@/components/work/project-card";
import { getApprovedProjects } from "@/lib/work";
import { toCardData } from "@/lib/work-cards";

/** Up to three of our own live platforms that have a screenshot. Hidden when there are none. */
export async function OwnPlatformsSection() {
  const projects = await getApprovedProjects().catch(() => []);
  const cards = projects
    .filter((p) => p.kind === "own-product")
    .map(toCardData)
    .filter((card) => card.desktopShot)
    .slice(0, 3);
  if (cards.length === 0) return null;

  return (
    <Section tone="deep" labelledBy="own-platforms-heading">
      <div className="container">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow className="mb-4">Built and run by us</Eyebrow>
            <Heading id="own-platforms-heading" className="mb-4">
              Our own platforms
            </Heading>
            <p className="text-base leading-relaxed text-white/60 md:text-lg">
              Live platforms we built and operate ourselves. Open any of them and see how they run.
            </p>
          </div>
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-300 transition-colors duration-fast ease-soft hover:text-white"
          >
            See all work <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, i) => (
            <Reveal key={card.slug} delay={i * 0.08} className="h-full">
              <ProjectCard project={card} />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
