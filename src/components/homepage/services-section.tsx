import Link from "next/link";
import { ArrowRight, Code2, Server, TrendingUp } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Heading } from "@/components/ui/heading";
import { FeatureCard } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import { getLiveServices } from "@/lib/services";

// Same three groups as the Services page (CMS field `group`), so the homepage and /services always agree.
const divisions = [
  {
    group: "build" as const,
    icon: Code2,
    badge: "Build",
    title: "Software & Digital Product Development",
    description: "Websites, web and mobile apps, SaaS platforms, ERP systems, custom software and UI/UX design built to your requirements.",
    extra: [] as string[],
    tile: "bg-teal-500/15 text-teal-300",
    dot: "bg-teal-300",
  },
  {
    group: "run" as const,
    icon: Server,
    badge: "Run",
    title: "IT Infrastructure & Managed Services",
    description: "Business IT support, computer hardware and networking, CCTV, cloud and DevOps, workflow automation and professional business email.",
    extra: [] as string[],
    tile: "bg-white/10 text-white/80",
    dot: "bg-white/40",
  },
  {
    group: "grow" as const,
    icon: TrendingUp,
    badge: "Grow",
    title: "Digital Growth & Business Services",
    description: "E-commerce, CRM, SEO and social media marketing, plus HR consultancy and recruitment to help your business expand.",
    extra: ["HR & Recruitment"],
    tile: "bg-success/15 text-success",
    dot: "bg-success",
  },
];

/** Short labels for the compact two-column lists; other services fall back to their CMS title. */
const SHORT: Record<string, string> = {
  "web-development": "Web Development",
  "mobile-app-development": "Mobile Apps",
  "custom-software": "Custom Software",
  "saas-development": "SaaS Products",
  "erp-development": "ERP Systems",
  "ui-ux-design": "UI/UX Design",
  "computer-hardware-networking": "Hardware & Networking",
  "cctv-installation": "CCTV Installation",
  "professional-business-email": "Business Email",
  "it-support-maintenance": "IT Support & AMC",
  "cloud-devops": "Cloud & DevOps",
  "ai-automation": "AI Automation",
  "ecommerce-development": "E-commerce",
  "crm-development": "CRM Systems",
  "seo-services": "SEO Services",
  "social-media-marketing": "Social Media Marketing",
};

export async function ServicesSection() {
  const live = await getLiveServices();
  return (
    <Section tone="deep" labelledBy="services-heading">
      <div className="container">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <Eyebrow>Our Services</Eyebrow>
          <Heading id="services-heading" className="mt-5 mb-5">
            Three Divisions. <span className="text-gradient">One Technology Partner.</span>
          </Heading>
          <p className="text-base leading-relaxed text-white/50 md:text-lg">
            We cover the full spectrum of technology needs for UAE businesses—from building your digital products to keeping your IT running and growing your online presence.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {divisions.map(({ group, icon: Icon, badge, title, description, extra, tile, dot }, i) => {
            const services = live.filter((svc) => (svc.group ?? "build") === group);
            return (
            <Reveal key={title} delay={i * 0.08} className="h-full">
              <FeatureCard className="flex h-full flex-col p-7">
                <span className={cn("mb-5 inline-flex size-11 items-center justify-center rounded-tile", tile)}>
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="mb-2 text-xs font-bold uppercase tracking-[0.1em] text-white/50">{badge}</div>
                <h3 className="mb-4 text-lg font-bold leading-snug text-white">{title}</h3>
                <p className="mb-6 text-sm leading-relaxed text-white/55">{description}</p>

                <ul className="mb-8 grid flex-1 grid-cols-2 gap-x-3 gap-y-2.5">
                  {services.map((svc) => (
                    <li key={svc.slug} className="flex items-center gap-2 text-[13px] font-medium text-white/60">
                      <span className={cn("size-1.5 shrink-0 rounded-full", dot)} aria-hidden="true" />
                      <Link href={`/services/${svc.slug}`} className="py-1 transition-colors duration-fast ease-soft hover:text-teal-300">
                        {SHORT[svc.slug] ?? svc.title}
                      </Link>
                    </li>
                  ))}
                  {extra.map((label) => (
                    <li key={label} className="flex items-center gap-2 text-[13px] font-medium text-white/60">
                      <span className={cn("size-1.5 shrink-0 rounded-full", dot)} aria-hidden="true" />
                      {label}
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/services#${group}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-300 transition-colors duration-fast ease-soft hover:text-white"
                >
                  Explore services <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </FeatureCard>
            </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
