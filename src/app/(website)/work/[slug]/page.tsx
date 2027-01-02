import type { Metadata } from "next";
import { shotUrl } from "@/lib/showcase-shot";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getApprovedProjectBySlug, getApprovedProjects, type Project } from "@/lib/work";
import { toCardData, publicSummary } from "@/lib/work-cards";
import { mediaUrl, optimizedUrl } from "@/components/work/media";
import { siteConfig } from "@/config/site";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Heading } from "@/components/ui/heading";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { CtaBand } from "@/components/ui/cta-band";
import { ProjectBlocks } from "@/components/work/project-blocks";
import { DeviceStage } from "@/components/work/device-stage";
import { ProjectNav } from "@/components/work/project-nav";
import { pageMeta } from "@/lib/seo";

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
  const description = publicSummary(project.summary) || `${project.title} — case study by Ddotsmedia Technologies.`;
  const cover = mediaUrl(project.poster as never) ?? mediaUrl(project.previewImage as never);
  return pageMeta({
    title: `${project.title} — Case Study`,
    description,
    path: `/work/${project.slug}`,
    keywords: [`${project.title} website`, "web development case study UAE", "website portfolio Abu Dhabi"],
    image: cover ? { url: cover, width: 1440, height: 900, alt: `${project.title} website` } : null,
  });
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-xs font-bold uppercase tracking-[0.08em] text-white/60">{label}</dt>
      <dd className="mt-1 text-sm text-white/80">{children}</dd>
    </div>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = await getApprovedProjectBySlug(slug);
  if (!project) notFound();

  const all = await getApprovedProjects();
  const idx = all.findIndex((p) => p.slug === project.slug);
  const neighbour = (p: Project | undefined) => (p ? { slug: p.slug, title: p.title } : null);
  const prev = idx > 0 ? neighbour(all[idx - 1]) : null;
  const next = idx >= 0 && idx < all.length - 1 ? neighbour(all[idx + 1]) : null;

  const card = toCardData(project);
  const summary = publicSummary(project.summary);
  const services = (project.relatedServices ?? []).filter(
    (s): s is { id: number | string; slug: string; title: string } => typeof s === "object" && s !== null
  );
  const industries = (project.industries ?? []).filter(
    (i): i is { id: number | string; name: string; slug: string } => typeof i === "object" && i !== null && "slug" in i
  );
  const hasStack = card.technologies.length > 0;

  return (
    <>
      <section aria-labelledby="project-heading" className="hero-glow relative overflow-hidden pt-32 pb-20 text-white md:pb-28">
        <div className="container">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Work", href: "/work" }, { label: project.title }]} />
          <div className="mt-8 grid items-start gap-14 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <Eyebrow className="mb-6">
                {project.kind === "own-product" ? "Own product" : "Client project"}
                {project.completedYear ? ` · ${project.completedYear}` : ""}
              </Eyebrow>
              <Heading as="h1" id="project-heading" size="display" className="mb-6">{project.title}</Heading>
              {summary && <p className="mb-8 max-w-[52ch] text-lg leading-relaxed text-white/65">{summary}</p>}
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
            <DeviceStage
              desktopSrc={optimizedUrl(shotUrl(project, "desktop") ?? mediaUrl(project.poster as never) ?? mediaUrl(project.previewImage as never), 1080)}
              mobileSrc={optimizedUrl(shotUrl(project, "mobile"), 384)}
              alt={`${project.title} website screenshot`}
              title={project.liveUrl ?? project.title}
              priority
            />
          </div>
        </div>
      </section>

      <Section tone="deep" className="!py-16">
        <div className="container grid gap-12 lg:grid-cols-[1fr_280px]">
          <div className="min-w-0">
            {project.layout && project.layout.length > 0 ? (
              <ProjectBlocks blocks={project.layout} />
            ) : null}
          </div>
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <dl className="space-y-5 rounded-panel border border-white/10 bg-elevated/50 p-6">
              {industries.length > 0 && <Fact label="Industry">{industries.map((i) => i.name).join(", ")}</Fact>}
              {services.length > 0 && (
                <Fact label="Services">
                  <ul className="space-y-1">
                    {services.map((s) => (
                      <li key={s.slug}><Link href={`/services/${s.slug}`} className="text-teal-300 hover:text-white">{s.title}</Link></li>
                    ))}
                  </ul>
                </Fact>
              )}
              {hasStack && (
                <Fact label="Stack">
                  <ul className="flex flex-wrap gap-1.5">
                    {card.technologies.map((t) => (
                      <li key={t} className="rounded-tile border border-white/10 px-2 py-0.5 font-mono text-xs text-white/70">{t}</li>
                    ))}
                  </ul>
                </Fact>
              )}
              {project.completedYear && <Fact label="Year">{project.completedYear}</Fact>}
              {project.liveUrl && (
                <Fact label="Live site">
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="break-all text-teal-300 hover:text-white">{project.liveUrl.replace(/^https?:\/\//, "")}</a>
                </Fact>
              )}
            </dl>
          </aside>
        </div>
      </Section>

      {(services.length > 0 || industries.length > 0) && (
        <div className="container pb-4">
          <ul className="flex flex-wrap gap-2" aria-label="Related services and industries">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="rounded-tile border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-xs font-semibold text-teal-300">{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <ProjectNav prev={prev} next={next} />

      <Section tone="ink">
        <div className="container">
          <CtaBand
            eyebrow="Start Today"
            labelledBy="project-cta-heading"
            title={<>Have a similar project?</>}
            body={`Tell us what you need and we will discuss how ${siteConfig.name} can approach it.`}
            primary={{ href: "/request-a-quote", label: "Get a quote" }}
            secondary={{ href: "/work", label: "All work" }}
          />
        </div>
      </Section>
    </>
  );
}
