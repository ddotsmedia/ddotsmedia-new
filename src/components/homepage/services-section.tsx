import Link from "next/link";
import { ArrowRight, Code2, Server, TrendingUp } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Heading } from "@/components/ui/heading";
import { FeatureCard } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import { getLiveServices } from "@/lib/services";

const divisions = [
  {
    icon: Code2,
    badge: "Core",
    title: "Software & Digital Product Development",
    description:
      "Custom web and mobile applications, SaaS platforms, ERP/CRM systems, UI/UX design, and cloud/DevOps solutions built to your exact requirements.",
    services: [["Web Development", "web-development"], ["Mobile Apps", "mobile-app-development"], ["E-commerce", "ecommerce-development"], ["ERP & CRM", "erp-development"], ["SaaS Products", "saas-development"], ["UI/UX Design", "ui-ux-design"]],
    tile: "bg-teal-500/15 text-teal-300",
    dot: "bg-teal-300",
  },
  {
    icon: Server,
    badge: "Infrastructure",
    title: "IT Infrastructure & Managed Services",
    description:
      "Reliable business IT support, computer maintenance, networking, CCTV systems, cloud infrastructure, domains and professional business email.",
    services: [["Hardware & Networking", "computer-hardware-networking"], ["CCTV Installation", "cctv-installation"], ["Business Email", "professional-business-email"], ["IT Support & AMC", "it-support-maintenance"], ["Cloud & DevOps", "cloud-devops"], ["AI Automation", "ai-automation"]],
    tile: "bg-white/10 text-white/80",
    dot: "bg-white/40",
  },
  {
    icon: TrendingUp,
    badge: "Growth",
    title: "Digital Growth & Business Services",
    description:
      "SEO, digital marketing, business growth strategies, HR consultancy and recruitment solutions to help your business expand and attract talent.",
    services: [["SEO Services", "seo-services"], ["Social Media Marketing", "social-media-marketing"], ["CRM Systems", "crm-development"], ["Custom Software", "custom-software"], ["HR & Recruitment", ""]],
    tile: "bg-success/15 text-success",
    dot: "bg-success",
  },
];

export async function ServicesSection() {
  // Link a service only when its page is live, so no link ever leads to a 404.
  const live = new Set((await getLiveServices()).map((s) => s.slug));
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
          {divisions.map(({ icon: Icon, badge, title, description, services, tile, dot }, i) => (
            <Reveal key={title} delay={i * 0.08} className="h-full">
              <FeatureCard className="flex h-full flex-col p-7">
                <span className={cn("mb-5 inline-flex size-11 items-center justify-center rounded-tile", tile)}>
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-white/50">{badge}</div>
                <h3 className="mb-4 text-lg font-bold leading-snug text-white">{title}</h3>
                <p className="mb-6 text-sm leading-relaxed text-white/55">{description}</p>

                <ul className="mb-8 grid flex-1 grid-cols-2 gap-x-3 gap-y-2.5">
                  {services.map(([label, slug]) => (
                    <li key={label} className="flex items-center gap-2 text-[13px] font-medium text-white/60">
                      <span className={cn("size-1.5 shrink-0 rounded-full", dot)} aria-hidden="true" />
                      {slug && live.has(slug) ? (
                        <Link href={`/services/${slug}`} className="transition-colors duration-fast ease-soft hover:text-teal-300">
                          {label}
                        </Link>
                      ) : (
                        label
                      )}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-300 transition-colors duration-fast ease-soft hover:text-white"
                >
                  Explore services <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </FeatureCard>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
