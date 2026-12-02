import { getApprovedProjects } from "@/lib/work";
import { shotUrl } from "@/lib/showcase-shot";
import { publicSummary, toCardData } from "@/lib/work-cards";
import { optimizedUrl } from "@/components/work/media";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { ShowcaseCarousel, type ShowcaseItem } from "@/components/work/showcase-carousel";

/** Homepage showcase — shows all client-approved projects, screenshot-first, capped at 10 slides. */
export async function FeaturedWork() {
  const projects = await getApprovedProjects();
  if (projects.length === 0) return null;

  const items: ShowcaseItem[] = projects.map((p) => ({
    slug: p.slug,
    title: p.title,
    summary: publicSummary(p.summary),
    industry: toCardData(p).industry ?? null,
    desktopSrc: optimizedUrl(shotUrl(p, "desktop"), 1080),
    mobileSrc: optimizedUrl(shotUrl(p, "mobile"), 384),
  }));

  // Projects with a screenshot lead; drop projects with no image at all; cap at 10 slides.
  items.sort((a, b) => Number(!a.desktopSrc) - Number(!b.desktopSrc));
  const slides = items.filter((it) => it.desktopSrc !== null).slice(0, 10);

  if (slides.length === 0) return null;

  return (
    <Section tone="ink" labelledBy="featured-work-heading">
      <div className="container">
        <div className="mb-14 max-w-2xl">
          <Heading id="featured-work-heading">Our work</Heading>
        </div>
        <ShowcaseCarousel items={slides} />
      </div>
    </Section>
  );
}
