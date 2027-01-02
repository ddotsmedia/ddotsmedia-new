import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getSiteSettings } from "@/lib/site-settings";
import {
  getLiveServiceBySlug,
  getLiveServices,
  getServiceCaseStudies,
  getServiceFaqs,
} from "@/lib/services";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Heading } from "@/components/ui/heading";
import { FeatureCard } from "@/components/ui/card";
import { LogoWall } from "@/components/ui/logo-wall";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { CtaBand } from "@/components/ui/cta-band";
import { Faq } from "@/components/ui/faq";
import { Reveal } from "@/components/ui/reveal";
import { ProcessSection } from "@/components/homepage/process-section";
import { pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { publicSummary } from "@/lib/work-cards";
import { SERVICE_KEYWORDS, SERVICE_TITLES } from "@/lib/service-keywords";
import { withDefaultFaqs } from "@/lib/service-faqs";

// Pages are static where possible; new CMS publishes appear within 5 minutes.
export const revalidate = 300;
export const dynamicParams = true;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const services = await getLiveServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = await getLiveServiceBySlug(slug);
  if (!service) return { title: "Service not found" };
  const title = SERVICE_TITLES[service.slug] ?? `${service.title} Company in UAE`;
  const description = service.seo?.description || service.shortDescription;
  const name = service.title.toLowerCase();
  return pageMeta({
    // A custom SEO title is already complete; don't append the brand suffix to it.
    title: service.seo?.title || title,
    absoluteTitle: Boolean(service.seo?.title),
    description,
    path: `/services/${service.slug}`,
    keywords: [...(SERVICE_KEYWORDS[service.slug] ?? []), `${name} UAE`, `${name} Abu Dhabi`, `${name} Dubai`],
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = await getLiveServiceBySlug(slug);
  if (!service) notFound();
  // Old CMS default pointed at a route that never existed.
  // Brand CTA wording is "Get a quote" (docs/brand-voice.md); custom CMS labels still win.
  const ctaLabel = !service.ctaLabel || /^get a quote$/i.test(service.ctaLabel.trim()) ? "Get a quote" : service.ctaLabel;
  const ctaHref = !service.ctaHref || service.ctaHref === "/get-a-quote" ? "/request-a-quote" : service.ctaHref;

  const [settings, cmsFaqs, caseStudies] = await Promise.all([
    getSiteSettings(),
    getServiceFaqs(service.id),
    getServiceCaseStudies(service.id),
  ]);

  const faqs = withDefaultFaqs(service.slug, cmsFaqs);
  const whatsapp = settings?.contact?.whatsapp?.replace(/\D/g, "") || "";
  const url = `${siteConfig.url}/services/${service.slug}`;
  const problems = service.problems ?? [];
  const features = service.features ?? [];
  const deliverables = service.deliverables ?? [];
  const techStack = (service.techStack ?? []).map((t) => t.name);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.shortDescription,
      url,
      serviceType: service.title,
      provider: { "@type": "Organization", name: siteConfig.fullName, url: siteConfig.url },
      areaServed: ["Abu Dhabi", "Dubai", "Sharjah", "United Arab Emirates"].map((name) => ({ "@type": "Place", name })),
      ...(SERVICE_KEYWORDS[service.slug] ? { keywords: SERVICE_KEYWORDS[service.slug].join(", ") } : {}),
    },
    ...(faqs.length
      ? [{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
        }]
      : []),
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.url}/services` },
        { "@type": "ListItem", position: 3, name: service.title, item: url },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* Hero */}
      <section aria-labelledby="service-heading" className="hero-glow relative overflow-hidden pt-32 pb-20 text-white md:pb-28">
        <div className="container relative">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: service.title },
            ]}
          />
          {/* CSS fade (not the JS Reveal): the heading is the page's LCP and must paint before hydration. */}
          <div className="hero-fade">
            <Eyebrow className="mt-8 mb-6">{service.group ? `${service.group} services` : "Services"}</Eyebrow>
            <Heading as="h1" id="service-heading" size="display" className="mb-6 max-w-3xl">
              {service.title} in UAE
            </Heading>
            <p className="mb-10 max-w-[55ch] text-lg leading-relaxed text-white/65">{service.shortDescription}</p>
            <div className="flex flex-wrap gap-4">
              <Link
                href={ctaHref}
                className="inline-flex items-center gap-2 rounded-tile bg-teal-600 px-7 py-3.5 text-sm font-bold text-white transition-colors duration-base ease-soft hover:bg-teal-500"
              >
                {ctaLabel} <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              {whatsapp && (
                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-tile border border-white/20 px-7 py-3.5 text-sm font-semibold text-white/85 transition-colors duration-base ease-soft hover:border-white/40 hover:text-white"
                >
                  <MessageCircle className="size-4" aria-hidden="true" /> Chat on WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Problems we solve */}
      {problems.length > 0 && (
        <Section tone="deep" labelledBy="problems-heading">
          <div className="container">
            <div className="mb-14 max-w-2xl">
              <Eyebrow className="mb-5">Problems we solve</Eyebrow>
              <Heading id="problems-heading">Common challenges we address</Heading>
            </div>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {problems.map((p, i) => (
                <Reveal key={p.title} delay={(i % 3) * 0.06}>
                  <FeatureCard className="h-full">
                    <h3 className="mb-2 text-base font-bold text-white">{p.title}</h3>
                    {p.description && <p className="text-sm leading-relaxed text-white/55">{p.description}</p>}
                  </FeatureCard>
                </Reveal>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* What we build */}
      {(features.length > 0 || deliverables.length > 0) && (
        <Section tone="ink" labelledBy="build-heading">
          <div className="container">
            <div className="mb-14 max-w-2xl">
              <Eyebrow className="mb-5">What we build</Eyebrow>
              <Heading id="build-heading">What we deliver for {lowerTitle(service.title)}</Heading>
            </div>
            {deliverables.length > 0 && (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {deliverables.map((d, i) => (
                  <Reveal key={d.title} delay={(i % 3) * 0.06}>
                    <FeatureCard className="h-full">
                      <h3 className="mb-2 text-base font-bold text-white">{d.title}</h3>
                      {d.description && <p className="text-sm leading-relaxed text-white/55">{d.description}</p>}
                    </FeatureCard>
                  </Reveal>
                ))}
              </div>
            )}
            {features.length > 0 && (
              <ul className="mt-10 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {features.map((f) => (
                  <li key={f.feature} className="flex items-center gap-3 text-sm text-white/70">
                    <span className="size-1.5 shrink-0 rounded-full bg-teal-400" aria-hidden="true" />
                    {f.feature}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Section>
      )}

      {/* Process — shared with the homepage */}
      <ProcessSection />

      {/* Tech stack */}
      {techStack.length > 0 && (
        <Section tone="ink" labelledBy="stack-heading">
          <div className="container">
            <div className="mb-10 max-w-2xl">
              <Eyebrow className="mb-5">Tech stack</Eyebrow>
              <Heading id="stack-heading">Tools we use for {lowerTitle(service.title)}</Heading>
            </div>
            <LogoWall items={techStack} className="sm:grid-cols-3 lg:grid-cols-4" />
          </div>
        </Section>
      )}

      {/* Related case studies */}
      {caseStudies.length > 0 && (
        <Section tone="deep" labelledBy="cases-heading">
          <div className="container">
            <div className="mb-14 max-w-2xl">
              <Eyebrow className="mb-5">Case studies</Eyebrow>
              <Heading id="cases-heading">Related work</Heading>
            </div>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {caseStudies.map((c) => (
                <FeatureCard key={c.id} className="h-full">
                  <h3 className="mb-2 text-base font-bold text-white">{c.title}</h3>
                  {publicSummary(c.summary) && <p className="text-sm leading-relaxed text-white/55">{publicSummary(c.summary)}</p>}
                </FeatureCard>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* FAQ */}
      {faqs.length > 0 && (
        <Section tone="ink" labelledBy="faq-heading">
          <div className="container max-w-3xl">
            <div className="mb-10">
              <Eyebrow className="mb-5">FAQ</Eyebrow>
              <Heading id="faq-heading">Frequently asked questions</Heading>
            </div>
            <Faq items={faqs.map((f) => ({ question: f.question, answer: f.answer }))} />
          </div>
        </Section>
      )}

      {/* Closing CTA */}
      <Section tone="ink">
        <div className="container">
          <CtaBand
            eyebrow="Start Today"
            labelledBy="service-cta-heading"
            title={<>Talk to us about {lowerTitle(service.title)}</>}
            body="Tell us about your project and we will discuss the right approach for your business in the UAE."
            primary={{ href: ctaHref, label: ctaLabel }}
            secondary={{ href: whatsapp ? `https://wa.me/${whatsapp}` : "https://wa.me/971558984588", label: "Chat on WhatsApp" }}
          />
        </div>
      </Section>
    </>
  );
}

// Lower-case a title for mid-sentence use, keeping acronyms (SEO, ERP, UI/UX).
function lowerTitle(t: string) {
  return t.split(" ").map((w) => (/[A-Z]{2,}/.test(w) ? w : w.toLowerCase())).join(" ");
}
