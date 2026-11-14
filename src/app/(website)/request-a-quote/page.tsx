import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { ProjectBriefForm } from "@/components/forms/project-brief-form";
import { getLiveServices } from "@/lib/services";

export const metadata: Metadata = {
  title: "Request a Quote — Ddotsmedia Technologies",
  description: "Tell us about your project and receive a detailed proposal from our team.",
  alternates: { canonical: "/request-a-quote" },
};

export const revalidate = 300;

export default async function RequestQuotePage({ searchParams }: { searchParams: Promise<{ service?: string; budget?: string }> }) {
  const services = await getLiveServices();
  const { service, budget } = await searchParams;
  return (
    <>
      <section className="pt-24 pb-16 bg-teal-950 text-white">
        <div className="container max-w-3xl">
          <Badge className="mb-4 bg-teal-600/20 text-teal-300 border-teal-600/30">Get a Quote</Badge>
          <h1 className="text-heading-1 font-bold text-white mb-5">Request a Proposal</h1>
          <p className="text-white/70 text-xl leading-relaxed">
            Four quick steps. Share your goals and we&apos;ll prepare a tailored proposal, usually within two working days.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container max-w-3xl">
          <ProjectBriefForm services={services.map((s) => ({ title: s.title }))} initial={{ serviceType: service, budget }} />
        </div>
      </section>
    </>
  );
}
