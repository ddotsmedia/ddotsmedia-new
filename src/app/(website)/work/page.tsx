import type { Metadata } from "next";
import { preload } from "react-dom";
import { getApprovedProjects, getIndustries } from "@/lib/work";
import { getLiveServices } from "@/lib/services";
import { toCardData } from "@/lib/work-cards";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Heading } from "@/components/ui/heading";
import { FeatureCard } from "@/components/ui/card";
import { ProjectCard } from "@/components/work/project-card";
import { FilterChips } from "@/components/work/filter-chips";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import { optimizedSrcSet } from "@/components/work/media";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = pageMeta({
  title: "Portfolio — Websites & Apps We Have Built",
  description:
    "Live websites, web platforms and apps designed and built by Ddotsmedia — job portals, healthcare, community and business platforms for the UAE and Kerala.",
  path: "/work",
  keywords: ["web development portfolio UAE", "website design portfolio Abu Dhabi", "case studies software company UAE"],
});

// CMS-driven: render per request. A build-time copy (CI has no database) would show empty "coming soon"
// content to the first visitor after each deploy.
export const dynamic = "force-dynamic";

export default async function WorkPage() {
  const [projects, industries, services] = await Promise.all([getApprovedProjects(), getIndustries(), getLiveServices()]);
  // Projects whose preview is still being captured go last, so the page never opens on an empty tile.
  const all = projects.map(toCardData);
  const hasPreview = (c: (typeof all)[number]) => Boolean(c.desktopShot ?? c.poster ?? c.previewImage);
  const cards = [...all.filter(hasPreview), ...all.filter((c) => !hasPreview(c))];
  // The first tile's screenshot is the largest element on the page: ask the browser for it before the rest of the HTML arrives.
  const lead = cards[0]?.desktopShot;
  if (lead) {
    preload(lead, { as: "image", fetchPriority: "high", imageSrcSet: optimizedSrcSet(lead), imageSizes: "(max-width: 767px) 92vw, (max-width: 1279px) 60vw, 760px" });
  }

  const filters = [
    { href: "/work", label: "All" },
    ...industries.map((i) => ({ href: `/work/industry/${i.slug}`, label: i.name })),
    // Only services that have at least one published project (empty filter pages aren't useful).
    ...services
      .filter((s) => projects.some((p) => ((p.relatedServices ?? []) as unknown[]).some((r) => (typeof r === "object" && r !== null ? (r as { id: unknown }).id : r) === s.id)))
      .map((s) => ({ href: `/work/service/${s.slug}`, label: s.title })),
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Websites, apps and platforms built by Ddotsmedia",
          itemListElement: cards.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.title, url: `${SITE_URL}/work/${c.slug}` })),
        }}
      />
      <section aria-labelledby="work-heading" className="hero-glow relative overflow-hidden pt-28 pb-6 text-white md:pb-8">
        <div className="container">
          <Eyebrow className="mb-6">Work</Eyebrow>
          <Heading as="h1" id="work-heading" size="display" className="mb-6 max-w-3xl">
            Our work
          </Heading>
          <p className="max-w-2xl text-lg leading-relaxed text-white/65">
            Platforms, portals and internal tools we have designed and built. Case studies are published with client approval.
          </p>
        </div>
      </section>

      <Section tone="ink" labelledBy="work-grid-heading" className="!pt-6 md:!pt-8">
        <div className="container">
          <h2 id="work-grid-heading" className="sr-only">Case studies</h2>

          {filters.length > 1 && (
            <nav aria-label="Filter case studies" className="mb-12">
              <FilterChips items={filters} label="Filter case studies" />
            </nav>
          )}

          {projects.length === 0 ? (
            <FeatureCard spotlight={false} className="px-6 py-16 text-center">
              <h3 className="mb-3 text-xl font-bold text-white">Selected work — coming soon</h3>
              <p className="text-white/55">Case studies will be published here shortly.</p>
            </FeatureCard>
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {cards.map((p, i) =>
                // First row is visible on load. The first tile (the largest element) paints at once with no fade; the second fades in by CSS; later rows reveal on scroll.
                i < 2 ? (
                  <div key={p.slug} className={cn(i === 0 ? "md:col-span-2" : "hero-fade")} style={{ animationDelay: `${i * 60}ms` }}>
                    <div className="h-full">
                      <ProjectCard project={p} wide={i === 0} />
                    </div>
                  </div>
                ) : (
                  <Reveal key={p.slug} delay={(i % 3) * 0.06}>
                    <div className="h-full">
                      <ProjectCard project={p} wide={false} />
                    </div>
                  </Reveal>
                ),
              )}
            </div>
          )}
        </div>
      </Section>
    </>
  );
}
