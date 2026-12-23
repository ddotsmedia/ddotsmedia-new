import { Hero } from "@/components/homepage/hero";
import { ServicesSection } from "@/components/homepage/services-section";
import { FeaturedWork } from "@/components/work/featured-work";
import { ProcessSection } from "@/components/homepage/process-section";
import { TechnologySection } from "@/components/homepage/technology-section";
import { CtaSection } from "@/components/homepage/cta-section";
import { WhySection } from "@/components/homepage/why-section";
import { FaqSection } from "@/components/homepage/faq-section";
import { CapabilityMarquee } from "@/components/homepage/capability-marquee";
import { StatsSection } from "@/components/homepage/stats-section";
import { OwnPlatformsSection } from "@/components/homepage/own-platforms-section";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

// CMS-driven: render per request. A build-time copy (CI has no database) would show empty "coming soon"
// content to the first visitor after each deploy.
export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMeta({
  title: "Web & Software Development Company in UAE | Ddotsmedia",
  description:
    "Ddotsmedia builds websites, mobile apps, e-commerce stores, ERP & CRM systems and custom software for businesses in Abu Dhabi, Dubai and across the UAE. Get a free quote.",
  path: "/",
  keywords: ["web design company Abu Dhabi", "website design Dubai", "software company Abu Dhabi", "app developers UAE"],
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <CapabilityMarquee />
      <StatsSection />
      <FeaturedWork />
      <ServicesSection />
      <WhySection />
      <OwnPlatformsSection />
      <ProcessSection />
      <TechnologySection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
