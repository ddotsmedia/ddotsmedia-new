import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getLiveServices, type ServiceDoc, type ServiceGroup } from "@/lib/services";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Heading } from "@/components/ui/heading";
import { FeatureCard } from "@/components/ui/card";
import { CtaBand } from "@/components/ui/cta-band";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "IT & Software Development Services in UAE",
  description:
    "Website development, mobile apps, e-commerce, ERP & CRM, SaaS, AI automation, cloud and UI/UX design services for businesses in Abu Dhabi, Dubai and across the UAE.",
  path: "/services",
  keywords: ["IT services UAE", "software development services Dubai", "web development services Abu Dhabi", "SaaS development UAE", "AI automation UAE", "UI UX design Dubai", "cloud services UAE"],
});

// CMS-driven: render per request. A build-time copy (CI has no database) would show empty "coming soon"
// content to the first visitor after each deploy.
export const dynamic = "force-dynamic";

const GROUPS: { key: ServiceGroup; title: string; blurb: string }[] = [
  { key: "build", title: "Software & Digital Product Development", blurb: "Websites, apps, platforms and business systems we design and build." },
  { key: "run", title: "IT Infrastructure & Managed Services", blurb: "IT support, networks, CCTV, cloud and automation that keep your business running." },
  { key: "grow", title: "Digital Growth & Business Services", blurb: "E-commerce, CRM, SEO and social media that help your business grow." },
];

export default async function ServicesPage() {
  const services = await getLiveServices();

  // Services without a group are listed under Build so they are never hidden.
  const byGroup = (key: ServiceGroup) =>
    services.filter((s: ServiceDoc) => (s.group ?? "build") === key);

  return (
    <>
      <section aria-labelledby="services-hub-heading" className="hero-glow relative overflow-hidden pt-32 pb-20 text-white md:pb-28">
        <div className="container">
          <Eyebrow className="mb-6">Services</Eyebrow>
          <Heading as="h1" id="services-hub-heading" size="display" className="mb-6 max-w-3xl">
            Our services
          </Heading>
          <p className="max-w-2xl text-lg leading-relaxed text-white/65">
            Custom websites, apps and business software, with the hosting, IT and support to keep them running.
          </p>
        </div>
      </section>

      <Section tone="ink" labelledBy="services-grid-heading">
        <div className="container">
          <h2 id="services-grid-heading" className="sr-only">All services</h2>

          {services.length === 0 ? (
            <div className="rounded-panel border border-white/10 bg-elevated/50 px-6 py-16 text-center">
              <h3 className="mb-3 text-xl font-bold text-white">Services coming soon</h3>
              <p className="text-white/55">Our full service catalogue will be published here shortly.</p>
            </div>
          ) : (
            <div className="grid gap-14">
              {GROUPS.map((group) => {
                const items = byGroup(group.key);
                if (items.length === 0) return null;
                return (
                  <div key={group.key} id={group.key} className="scroll-mt-32">
                    <div className="mb-8 max-w-2xl">
                      <Heading as="h3" size="card" className="mb-2 text-teal-300">{group.title}</Heading>
                      <p className="text-white/55">{group.blurb}</p>
                    </div>
                    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                      {items.map((svc, i) => (
                        <div key={svc.slug} className="hero-fade" /* CSS fade: these cards are the phone LCP, so no JS wait */ style={{ animationDelay: `${(i % 3) * 60}ms` }}>
                          <Link href={`/services/${svc.slug}`} className="group block h-full">
                            <FeatureCard className="flex h-full flex-col">
                              <div className="mb-2 flex items-start justify-between gap-3">
                                <h4 className="font-bold text-white">{svc.title}</h4>
                                {svc.status === "coming-soon" && (
                                  <span className="shrink-0 rounded-tile border border-accent-yellow/30 bg-accent-yellow/10 px-2 py-0.5 text-xs font-bold uppercase tracking-[0.06em] text-accent-yellow">
                                    Soon
                                  </span>
                                )}
                              </div>
                              <p className="mb-5 text-sm leading-relaxed text-white/55">{svc.shortDescription}</p>
                              <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-teal-300 transition-colors duration-fast ease-soft group-hover:text-white">
                                Learn more <ArrowRight className="size-4" aria-hidden="true" />
                              </span>
                            </FeatureCard>
                          </Link>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </Section>

      <Section tone="ink">
        <div className="container">
          <CtaBand
            eyebrow="Not sure yet?"
            labelledBy="services-cta-heading"
            title={<>Not sure what you need?</>}
            body="We are happy to discuss your situation and recommend the right approach, with no obligation."
            primary={{ href: "/request-a-quote", label: "Get a quote" }}
            secondary={{ href: "https://wa.me/971558984588", label: "Chat on WhatsApp" }}
          />
        </div>
      </Section>
    </>
  );
}
