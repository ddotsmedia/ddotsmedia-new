import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { ConsultationForm } from "@/components/forms/consultation-form";

export const metadata: Metadata = {
  title: "Book a Free Consultation — Ddotsmedia Technologies",
  description: "Book a free, no-obligation consultation with our team to discuss your technology or business challenge.",
};

export default function BookConsultationPage() {
  return (
    <>
      <section className="pt-24 pb-16 bg-teal-950 text-white">
        <div className="container max-w-3xl">
          <Badge className="mb-4 bg-cyan-500/20 text-cyan-300 border-cyan-500/30">Free Consultation</Badge>
          <h1 className="text-heading-1 font-bold text-white mb-5">Book a Free Consultation</h1>
          <p className="text-white/70 text-xl leading-relaxed">
            No sales pitch — just a focused conversation about your situation. We&apos;ll ask the right questions and give you honest advice.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container max-w-3xl">
          <ConsultationForm />
        </div>
      </section>
    </>
  );
}
