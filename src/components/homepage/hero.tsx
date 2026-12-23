import Link from "next/link";
import { shotUrl } from "@/lib/showcase-shot";
import { ArrowRight, Check, Phone } from "lucide-react";
import { Heading } from "@/components/ui/heading";
import { HeroWords } from "@/components/ui/hero-intro";
import { NetworkGate } from "@/components/hero/network-gate";
import { NetworkInline } from "@/components/hero/network-inline";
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

/** Live projects for the first screen: all approved, featured ones first, up to 6. Never throws. */
async function heroProjects() {
  try {
    const all = await getApprovedProjects();
    // Sort: featured projects lead, then others; take up to 6.
    const list = [
      ...all.filter((p) => p.featured),
      ...all.filter((p) => !p.featured),
    ];
    return list.map((p) => ({
      slug: p.slug,
      title: p.title,
      domain: host(p.liveUrl),
      desktop: optimizedUrl(shotUrl(p, "desktop") ?? mediaUrl(p.poster as never), 828),
      mobile: optimizedUrl(shotUrl(p, "mobile"), 384),
      thumb: mediaSizeUrl(p.poster ?? p.previewImage, "thumbnail"),
    }));
  } catch {
    return [];
  }
}

export async function Hero() {
  const projects = await heroProjects();
  const showcase: HeroShowcaseItem[] = projects.filter((p) => p.desktop);
  const phone = siteConfig.phone;
  const phoneLabel = phone.replace(/^\+971(\d{2})(\d{3})(\d{4})$/, "+971 $1 $2 $3");
  return (
    <section aria-labelledby="hero-heading" className="hero-glow relative overflow-hidden pt-32 pb-16 text-white md:pt-40 md:pb-24">
      {/* Static poster is the LCP visual; the interactive 3D layer mounts over it only on capable desktops. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/hero-network-poster.svg"
        alt=""
        width={1600}
        height={900}
        fetchPriority="high"
        decoding="async"
        className="hero-drift absolute inset-0 size-full object-cover opacity-45 lg:opacity-60"
      />
      {/* R3F sets an inline position:relative on its canvas wrapper, so the layer is pinned here. */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <NetworkInline />
        <NetworkGate />
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.03)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.03)_1px,transparent_1px)] bg-[length:72px_72px]"
        aria-hidden="true"
      />
      <div className="container relative grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16 2xl:grid-cols-[1.1fr_1fr]">
        <div className="min-w-0">
          <p className="hero-fade mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-sm font-medium text-white/75">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-teal-400 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-teal-400" />
            </span>
            Ddotsmedia · Abu Dhabi, UAE
          </p>

          <Heading as="h1" id="hero-heading" size="display" className="mb-6 max-w-[20ch]">
            <HeroWords segments={[{ text: "We build software for UAE businesses —" }, { text: "and run our own platforms to prove it.", accent: true }]} />
          </Heading>
          <div className="hero-fade hero-fade-d2">

          <p className="mb-4 max-w-[48ch] text-base leading-relaxed text-white/75 sm:text-lg">
            We design and build websites, mobile apps, online stores and business software, and set up the IT around them: networks, CCTV and business email.
          </p>
          <p className="mb-8 max-w-[48ch] text-sm leading-relaxed text-white/55 lg:mb-10">
            Built and run by us: DdotsMediaJobs, AyurConnect and Askvyo.
          </p>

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

          <ul role="list" className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm font-medium text-white/70">
            {["A written quote first", "Built in stages", "Support after launch"].map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <Check className="size-4 text-teal-300" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          {showcase.length === 0 && (
            <HeroProjectStrip items={projects.filter((p) => p.thumb).map(({ slug, title, thumb }) => ({ slug, title, thumb }))} />
          )}
          </div>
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
