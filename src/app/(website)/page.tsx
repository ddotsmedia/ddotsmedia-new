import { Hero } from "@/components/homepage/hero";
import { ServicesSection } from "@/components/homepage/services-section";
import { FeaturedWork } from "@/components/work/featured-work";
import { WhySection } from "@/components/homepage/why-section";
import { ProcessSection } from "@/components/homepage/process-section";
import { TechnologySection } from "@/components/homepage/technology-section";
import { CtaSection } from "@/components/homepage/cta-section";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

// CI builds without a database; refresh the CMS-driven homepage (projects) regularly.
export const revalidate = 60;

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
      <FeaturedWork />
      <ServicesSection />
      <WhySection />
      <ProcessSection />
      <TechnologySection />
      <CtaSection />
    </>
  );
}
