import type { Metadata } from "next";
import Link from "next/link";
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
  const meta = pageMeta({
    title: `${service.title} Case Studies`,
    description: `Ddotsmedia case studies for ${service.title.toLowerCase()} in the UAE.`,
    path: `/work/service/${slug}`,
    keywords: [`${service.title.toLowerCase()} portfolio UAE`],
  });
  // Empty listings stay out of search results until a project is published for this service.
  const projects = await getApprovedProjects({ serviceId: service.id });
  return projects.length ? meta : { ...meta, robots: { index: false, follow: true } };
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
            <div className="max-w-xl">
              <p className="mb-6 text-white/70">No published case studies for this service yet. See the full service details or browse all our work.</p>
              <div className="flex flex-wrap gap-3">
                <Link href={`/services/${service.slug}`} className="inline-flex min-h-11 items-center rounded-tile bg-teal-600 px-5 text-sm font-semibold text-white hover:bg-teal-700">{service.title} service</Link>
                <Link href="/work" className="inline-flex min-h-11 items-center rounded-tile border border-white/20 px-5 text-sm font-semibold text-white/85 hover:border-white/40">All work</Link>
              </div>
            </div>
          ) : (
            <ProjectGrid projects={projects} />
          )}
        </div>
      </Section>
    </>
  );
}
