import type { Metadata } from "next";
import Link from "next/link";
import { getApprovedProjects, getIndustries } from "@/lib/work";
import { getLiveServices } from "@/lib/services";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Heading } from "@/components/ui/heading";
import { ProjectGrid } from "@/components/work/project-grid";

export const metadata: Metadata = {
  title: "Work — Case Studies & Projects | Ddotsmedia",
  description: "Client projects and own products delivered by Ddotsmedia Technologies in the UAE.",
  alternates: { canonical: "/work" },
};

export const revalidate = 300;

const chip = "rounded-tile border border-white/15 px-3 py-1.5 text-sm font-medium text-white/70 transition-colors duration-fast ease-soft hover:border-teal-400/50 hover:text-white";

export default async function WorkPage() {
  const [projects, industries, services] = await Promise.all([getApprovedProjects(), getIndustries(), getLiveServices()]);

  return (
    <>
      <section aria-labelledby="work-heading" className="hero-glow relative overflow-hidden pt-32 pb-16 text-white md:pb-20">
        <div className="container">
          <Eyebrow className="mb-6">Work</Eyebrow>
          <Heading as="h1" id="work-heading" size="display" className="mb-6 max-w-3xl">
            Selected <span className="text-gradient">work</span>
          </Heading>
          <p className="max-w-2xl text-lg leading-relaxed text-white/65">
            Platforms, portals and internal tools we have designed and built. Case studies are published with client approval.
          </p>
        </div>
      </section>

      <Section tone="ink" labelledBy="work-grid-heading">
        <div className="container">
          <h2 id="work-grid-heading" className="sr-only">Case studies</h2>

          {(industries.length > 0 || services.length > 0) && (
            <nav aria-label="Filter case studies" className="mb-12 flex flex-col gap-5">
              {industries.length > 0 && (
                <ul className="flex flex-wrap gap-2" aria-label="By industry">
                  {industries.map((i) => (
                    <li key={i.slug}><Link href={`/work/industry/${i.slug}`} className={chip}>{i.name}</Link></li>
                  ))}
                </ul>
              )}
              {services.length > 0 && (
                <ul className="flex flex-wrap gap-2" aria-label="By service">
                  {services.map((s) => (
                    <li key={s.slug}><Link href={`/work/service/${s.slug}`} className={chip}>{s.title}</Link></li>
                  ))}
                </ul>
              )}
            </nav>
          )}

          {projects.length === 0 ? (
            <div className="rounded-panel border border-white/10 bg-elevated/50 px-6 py-16 text-center">
              <h3 className="mb-3 text-xl font-bold text-white">Selected work — coming soon</h3>
              <p className="text-white/55">Case studies will be published here shortly.</p>
            </div>
          ) : (
            <ProjectGrid projects={projects} />
          )}
        </div>
      </Section>
    </>
  );
}
