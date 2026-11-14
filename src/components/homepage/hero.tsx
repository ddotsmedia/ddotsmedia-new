import Link from "next/link";
import { ArrowRight, ChevronRight, CheckCircle2, Zap, Shield } from "lucide-react";
import { DeviceMockup } from "@/components/ui/device-mockup";
import { NetworkGate } from "@/components/hero/network-gate";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Heading } from "@/components/ui/heading";
import { HeroWords } from "@/components/ui/hero-intro";
import { HeroShowcase, HeroProjectStrip, type HeroShowcaseItem } from "@/components/hero/hero-showcase";
import { getApprovedProjects } from "@/lib/work";
import { mediaUrl, mediaSizeUrl, optimizedUrl } from "@/components/work/media";

const trust = [
  { icon: CheckCircle2, label: "UAE-Based Team" },
  { icon: Zap, label: "Full Stack Delivery" },
  { icon: Shield, label: "Security by Default" },
];

const stack = ["Next.js", "Docker CI/CD", "Payload CMS"];

const pipeline = [
  { text: "$ git push origin main", tone: "text-white/50" },
  { text: "→ Running test suite…", tone: "text-teal-300" },
  { text: "✓ Tests passed", tone: "text-success" },
  { text: "→ Building Docker image…", tone: "text-teal-300" },
  { text: "✓ Image built", tone: "text-success" },
  { text: "→ Deploying to production…", tone: "text-teal-300" },
  { text: "✓ Deployed", tone: "font-bold text-accent-yellow" },
];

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
  return (
    <section
      aria-labelledby="hero-heading"
      className="hero-glow relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 text-white md:pt-28 md:pb-28"
    >
      {/* Static poster is the LCP visual; the interactive 3D layer mounts over it only on capable desktops. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/hero-network-poster.svg"
        alt=""
        width={1600}
        height={900}
        fetchPriority="high"
        decoding="async"
        className="hero-drift absolute inset-0 size-full object-cover opacity-25 lg:opacity-60"
      />
      {/* R3F sets an inline position:relative on its canvas wrapper, so the layer is pinned here. */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <NetworkGate />
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.03)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.03)_1px,transparent_1px)] bg-[length:72px_72px]"
        aria-hidden="true"
      />

      <div className="container relative grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16 2xl:grid-cols-[1.15fr_1fr]">
        {/* Copy */}
        <div className="min-w-0">
          <div className="hero-fade">
            <Eyebrow className="mb-6 lg:mb-8">
              <span className="size-1.5 animate-pulse rounded-full bg-teal-400" aria-hidden="true" />
              UAE-Based Technology Partner
            </Eyebrow>
          </div>

          <Heading as="h1" id="hero-heading" size="display" className="mb-6">
            <HeroWords
              segments={[
                { text: "We Build Technology" },
                { text: "That Moves", accent: true },
                { text: "Businesses Forward" },
              ]}
            />
          </Heading>

          <div className="hero-fade hero-fade-d2">
            <p className="mb-8 max-w-[36ch] text-base leading-relaxed text-white/70 sm:text-lg lg:mb-10">
              Websites, mobile apps, e-commerce and custom software for businesses in Abu Dhabi, Dubai and across the UAE.
            </p>

            <div className="mb-8 grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 sm:flex sm:flex-wrap sm:gap-4 lg:mb-12">
              <Link
                href="/request-a-quote"
                className="inline-flex items-center justify-center gap-2 rounded-tile bg-teal-600 px-4 py-3.5 sm:px-7 text-sm font-bold text-white shadow-[0_0_32px_rgb(23_160_148/0.5)] transition-colors duration-base ease-soft hover:bg-teal-500"
              >
                Start a Project <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center justify-center gap-2 rounded-tile border border-white/20 px-4 py-3.5 sm:px-7 text-sm font-semibold text-white/85 transition-colors duration-base ease-soft hover:border-white/40 hover:text-white"
              >
                View Our Work <ChevronRight className="size-4" aria-hidden="true" />
              </Link>
            </div>

            <ul className="grid grid-cols-3 gap-2 border-t border-white/10 pt-5 sm:flex sm:flex-wrap sm:gap-x-6 sm:gap-y-3 sm:pt-6">
              {trust.map(({ icon: Icon, label }) => (
                <li key={label} className="flex flex-col items-center gap-1.5 text-center text-xs font-medium text-white/55 sm:flex-row sm:gap-2 sm:text-left sm:text-sm sm:text-white/50">
                  <Icon className="size-3.5 text-teal-300" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>

            {showcase.length === 0 && (
              <HeroProjectStrip items={projects.filter((p) => p.thumb).map(({ slug, title, thumb }) => ({ slug, title, thumb }))} />
            )}
          </div>
        </div>

        {/* Visual — in normal flow so nothing overlaps the copy or the chips */}
        <div className={showcase.length > 0 ? "hero-fade hero-fade-d1 min-w-0" : "hero-fade hero-fade-d1 hidden lg:block"}>
          {showcase.length > 0 ? (
            <HeroShowcase items={showcase} />
          ) : (
          <DeviceMockup title="CI / CD Pipeline">
            <div className="flex flex-col gap-1 rounded-tile bg-black/30 p-4 font-mono text-[13px] leading-[1.9]">
              {pipeline.map((line) => (
                <div key={line.text} className={line.tone}>
                  {line.text}
                </div>
              ))}
            </div>

            <ul className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-5" aria-label="Core stack">
              {stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-tile border border-teal-500/30 bg-teal-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-teal-300"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </DeviceMockup>
          )}
        </div>
      </div>
    </section>
  );
}
