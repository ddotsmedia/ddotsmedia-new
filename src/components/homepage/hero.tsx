import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Heading } from "@/components/ui/heading";
import { HeroShowcase, HeroProjectStrip, type HeroShowcaseItem } from "@/components/hero/hero-showcase";
import { getApprovedProjects } from "@/lib/work";
import { siteConfig } from "@/config/site";
import { mediaUrl, mediaSizeUrl, optimizedUrl } from "@/components/work/media";

const host = (u?: string | null) => {
  try {
    return u ? new URL(u).hostname.replace(/^www\./, "") : null;
  } catch {
    return null;
  }
};

/** Live projects for the first screen: featured first, else any public project. Never throws. */
async function heroProjects() {
  try {
    const featured = await getApprovedProjects({ featuredOnly: true });
    const list = (featured.length ? featured : await getApprovedProjects()).slice(0, 6);
    return list.map((p) => ({
      slug: p.slug,
      title: p.title,
      domain: host(p.liveUrl),
      desktop: optimizedUrl(mediaUrl(p.desktopShot as never) ?? mediaUrl(p.poster as never), 828),
      mobile: optimizedUrl(mediaUrl(p.mobileShot as never), 384),
      thumb: mediaSizeUrl(p.poster ?? p.previewImage, "thumbnail"),
    }));
  } catch {
    return [];
  }
}

export async function Hero() {
  const projects = await heroProjects();
  const showcase: HeroShowcaseItem[] = projects.filter((p) => p.desktop);
  const names = projects.slice(0, 3).map((p) => p.title);
  const phone = siteConfig.phone;
  const phoneLabel = phone.replace(/^\+971(\d{2})(\d{3})(\d{4})$/, "+971 $1 $2 $3");
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden bg-ink pt-32 pb-16 text-white md:pt-40 md:pb-24">
      <div className="container relative grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16 2xl:grid-cols-[1.1fr_1fr]">
        <div className="min-w-0 hero-fade">
          <p className="mb-5 text-sm font-medium text-white/60">Ddotsmedia Technologies LLC · UAE</p>

          <Heading as="h1" id="hero-heading" size="display" className="mb-6 max-w-[16ch]">
            Websites, apps and IT for UAE businesses
          </Heading>

          <p className="mb-4 max-w-[48ch] text-base leading-relaxed text-white/75 sm:text-lg">
            We design and build websites, mobile apps, online stores and business software, and set up the IT around them: networks, CCTV and business email.
          </p>
          {names.length > 0 && (
            <p className="mb-8 max-w-[48ch] text-sm leading-relaxed text-white/55 lg:mb-10">
              Live projects include {names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}` : names[0]}.
            </p>
          )}

          <div className="mb-6 grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 sm:flex sm:flex-wrap">
            <Link
              href="/request-a-quote"
              className="inline-flex items-center justify-center gap-2 rounded-tile bg-teal-600 px-6 py-3.5 text-sm font-bold text-white transition-colors duration-base ease-soft hover:bg-teal-700"
            >
              Get a quote <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center justify-center gap-2 rounded-tile border border-white/20 px-6 py-3.5 text-sm font-semibold text-white/85 transition-colors duration-base ease-soft hover:border-white/40 hover:text-white"
            >
              See our work
            </Link>
          </div>

          {phone && (
            <p className="text-sm text-white/60">
              Prefer to talk?{" "}
              <a href={`tel:${phone}`} className="inline-flex items-center gap-1.5 py-1 font-semibold text-white underline-offset-4 hover:underline">
                <Phone className="size-3.5" aria-hidden="true" />
                {phoneLabel}
              </a>
            </p>
          )}

          {showcase.length === 0 && (
            <HeroProjectStrip items={projects.filter((p) => p.thumb).map(({ slug, title, thumb }) => ({ slug, title, thumb }))} />
          )}
        </div>

        {showcase.length > 0 && (
          <div className="hero-fade hero-fade-d1 min-w-0">
            <HeroShowcase items={showcase} />
          </div>
        )}
      </div>
    </section>
  );
}
