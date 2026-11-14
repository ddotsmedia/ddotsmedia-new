import { getApprovedProjects } from "@/lib/work";
import { publicSummary, toCardData } from "@/lib/work-cards";
import { mediaUrl, optimizedUrl } from "@/components/work/media";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Heading } from "@/components/ui/heading";
import { ShowcaseCarousel, type ShowcaseItem } from "@/components/work/showcase-carousel";

/** Homepage showcase. Renders nothing when there are no approved featured projects. */
export async function FeaturedWork() {
  const projects = await getApprovedProjects({ featuredOnly: true });
  if (projects.length === 0) return null;

  const items: ShowcaseItem[] = projects.map((p) => ({
    slug: p.slug,
    title: p.title,
    summary: publicSummary(p.summary),
    industry: toCardData(p).industry ?? null,
    desktopSrc: optimizedUrl(mediaUrl(p.desktopShot as never), 1080),
    mobileSrc: optimizedUrl(mediaUrl(p.mobileShot as never), 384),
  }));

  return (
    <Section tone="ink" labelledBy="featured-work-heading">
      <div className="container">
        <div className="mb-14 max-w-2xl">
          <Eyebrow className="mb-5">Selected work</Eyebrow>
          <Heading id="featured-work-heading">Platforms we have built and run</Heading>
        </div>
        <ShowcaseCarousel items={items} />
      </div>
    </Section>
  );
}
