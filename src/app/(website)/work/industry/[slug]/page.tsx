import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getApprovedProjects, getIndustries, getIndustryBySlug } from "@/lib/work";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Heading } from "@/components/ui/heading";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ProjectGrid } from "@/components/work/project-grid";
import { pageMeta } from "@/lib/seo";

export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const industries = await getIndustries();
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industry = await getIndustryBySlug(slug);
  if (!industry) return { title: "Industry not found" };
  return pageMeta({
    title: `${industry.name} Website & Software Projects`,
    description: industry.description || `Websites and software Ddotsmedia has built for ${industry.name.toLowerCase()} businesses.`,
    path: `/work/industry/${slug}`,
    keywords: [`${industry.name.toLowerCase()} website development UAE`, `${industry.name.toLowerCase()} software UAE`],
  });
}

export default async function IndustryWorkPage({ params }: Props) {
  const { slug } = await params;
  const industry = await getIndustryBySlug(slug);
  if (!industry) notFound();
  const projects = await getApprovedProjects({ industryId: industry.id });

  return (
    <>
      <section aria-labelledby="industry-heading" className="hero-glow relative overflow-hidden pt-32 pb-16 text-white md:pb-20">
        <div className="container">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Work", href: "/work" }, { label: industry.name }]} />
          <Eyebrow className="mt-8 mb-6">Industry</Eyebrow>
          <Heading as="h1" id="industry-heading" size="display" className="mb-6 max-w-3xl">{industry.name}</Heading>
          {industry.description && <p className="max-w-2xl text-lg leading-relaxed text-white/65">{industry.description}</p>}
        </div>
      </section>
      <Section tone="ink">
        <div className="container">
          {projects.length === 0 ? (
            <p className="text-white/55">No published case studies for this industry yet.</p>
          ) : (
            <ProjectGrid projects={projects} />
          )}
        </div>
      </Section>
    </>
  );
}
