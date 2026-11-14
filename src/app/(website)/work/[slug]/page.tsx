import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getApprovedProjectBySlug, getApprovedProjects, type MediaDoc } from "@/lib/work";
import { siteConfig } from "@/config/site";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Heading } from "@/components/ui/heading";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { DeviceMockup } from "@/components/ui/device-mockup";
import { CtaBand } from "@/components/ui/cta-band";
import { ProjectBlocks } from "@/components/work/project-blocks";

export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const projects = await getApprovedProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getApprovedProjectBySlug(slug);
  if (!project) return { title: "Case study not found" };
  const description = project.summary || `${project.title} — case study by Ddotsmedia Technologies.`;
  return {
    title: `${project.title} — Case Study | Ddotsmedia`,
    description,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = await getApprovedProjectBySlug(slug);
  if (!project) notFound();

  const preview = project.previewImage as MediaDoc | null | undefined;
  const previewUrl = preview && typeof preview === "object" && preview.url ? preview.url : null;
  const techs = project.technologies ?? [];
  const services = (project.relatedServices ?? []).filter(
    (s): s is { id: number | string; slug: string; title: string } => typeof s === "object" && s !== null
  );
  const industries = (project.industries ?? []).filter(
    (i): i is { id: number | string; name: string; slug: string } => typeof i === "object" && i !== null && "slug" in i
  );

  return (
    <>
      <section aria-labelledby="project-heading" className="hero-glow relative overflow-hidden pt-32 pb-20 text-white md:pb-28">
        <div className="container">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Work", href: "/work" }, { label: project.title }]} />
          <div className="mt-8 grid items-center gap-14 lg:grid-cols-2">
            <div>
              <Eyebrow className="mb-6">
                {project.kind === "own-product" ? "Own product" : "Client project"}
                {project.completedYear ? ` · ${project.completedYear}` : ""}
              </Eyebrow>
              <Heading as="h1" id="project-heading" size="display" className="mb-6">{project.title}</Heading>
              {project.summary && <p className="mb-8 max-w-[52ch] text-lg leading-relaxed text-white/65">{project.summary}</p>}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-tile border border-white/20 px-6 py-3 text-sm font-semibold text-white/85 transition-colors duration-base ease-soft hover:border-white/40 hover:text-white"
                >
                  Visit live site <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              )}
            </div>
            {previewUrl && (
              <DeviceMockup variant="browser" title={project.liveUrl || project.title} screenshot={{ src: previewUrl, alt: `${project.title} screenshot` }} />
            )}
          </div>

          {(services.length > 0 || industries.length > 0) && (
            <ul className="mt-10 flex flex-wrap gap-2" aria-label="Related services and industries">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="rounded-tile border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-xs font-semibold text-teal-300">{s.title}</Link>
                </li>
              ))}
              {industries.map((i) => (
                <li key={i.slug}>
                  <Link href={`/work/industry/${i.slug}`} className="rounded-tile border border-white/15 px-3 py-1 text-xs font-semibold text-white/70">{i.name}</Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {project.layout && project.layout.length > 0 && <ProjectBlocks blocks={project.layout} />}

      {techs.length > 0 && (
        <Section tone="deep" labelledBy="stack-heading">
          <div className="container">
            <Eyebrow className="mb-5">Tech stack</Eyebrow>
            <h2 id="stack-heading" className="sr-only">Technologies used</h2>
            <ul className="flex flex-wrap gap-2">
              {techs.map((t) => (
                <li key={t.name} className="rounded-tile border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-sm text-white/75">{t.name}</li>
              ))}
            </ul>
          </div>
        </Section>
      )}

      <Section tone="ink">
        <div className="container">
          <CtaBand
            eyebrow="Start Today"
            labelledBy="project-cta-heading"
            title={<>Have a similar <span className="text-gradient">project?</span></>}
            body={`Tell us what you need and we will discuss how ${siteConfig.name} can approach it.`}
            primary={{ href: "/request-a-quote", label: "Request a Quote" }}
            secondary={{ href: "/work", label: "All work" }}
          />
        </div>
      </Section>
    </>
  );
}
