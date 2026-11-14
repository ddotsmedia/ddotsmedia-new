import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getApprovedProjects } from "@/lib/work";
import { getLiveServiceBySlug, getLiveServices } from "@/lib/services";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Heading } from "@/components/ui/heading";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ProjectGrid } from "@/components/work/project-grid";
import { pageMeta } from "@/lib/seo";

export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const services = await getLiveServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = await getLiveServiceBySlug(slug);
  if (!service) return { title: "Service not found" };
  return pageMeta({
    title: `${service.title} Case Studies`,
    description: `Ddotsmedia case studies for ${service.title.toLowerCase()} in the UAE.`,
    path: `/work/service/${slug}`,
    keywords: [`${service.title.toLowerCase()} portfolio UAE`],
  });
}

export default async function ServiceWorkPage({ params }: Props) {
  const { slug } = await params;
  const service = await getLiveServiceBySlug(slug);
  if (!service) notFound();
  const projects = await getApprovedProjects({ serviceId: service.id });

  return (
    <>
      <section aria-labelledby="service-work-heading" className="hero-glow relative overflow-hidden pt-32 pb-16 text-white md:pb-20">
        <div className="container">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Work", href: "/work" }, { label: service.title }]} />
          <Eyebrow className="mt-8 mb-6">Service</Eyebrow>
          <Heading as="h1" id="service-work-heading" size="display" className="mb-6 max-w-3xl">{service.title} work</Heading>
        </div>
      </section>
      <Section tone="ink">
        <div className="container">
          {projects.length === 0 ? (
            <p className="text-white/55">No published case studies for this service yet.</p>
          ) : (
            <ProjectGrid projects={projects} />
          )}
        </div>
      </Section>
    </>
  );
}
