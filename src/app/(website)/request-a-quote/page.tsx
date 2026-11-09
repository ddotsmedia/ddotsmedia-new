import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { QuoteForm } from "@/components/forms/quote-form";

export const metadata: Metadata = {
  title: "Request a Quote — Ddotsmedia Technologies",
  description: "Tell us about your project and receive a detailed proposal from our team.",
};

export default function RequestQuotePage() {
  return (
    <>
      <section className="pt-24 pb-16 bg-navy-950 text-white">
        <div className="container max-w-3xl">
          <Badge className="mb-4 bg-blue-500/20 text-blue-300 border-blue-500/30">Get a Quote</Badge>
          <h1 className="text-heading-1 font-bold text-white mb-5">Request a Proposal</h1>
          <p className="text-white/70 text-xl leading-relaxed">
            Share your project requirements and we&apos;ll prepare a tailored proposal — usually within two working days.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container max-w-3xl">
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
