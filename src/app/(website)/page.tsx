import { Hero } from "@/components/homepage/hero";
import { ServicesSection } from "@/components/homepage/services-section";
import { FeaturedWork } from "@/components/work/featured-work";
import { WhySection } from "@/components/homepage/why-section";
import { ProcessSection } from "@/components/homepage/process-section";
import { TechnologySection } from "@/components/homepage/technology-section";
import { CtaSection } from "@/components/homepage/cta-section";
import type { Metadata } from "next";

// CI builds without a database; refresh the CMS-driven homepage (projects) regularly.
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Ddotsmedia Technologies — Software Development & IT Solutions UAE",
  description:
    "UAE-based technology partner offering software development, web and mobile apps, IT infrastructure, digital marketing and HR consultancy for businesses in the UAE.",
};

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
