import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { ContactForm } from "@/components/forms/contact-form";

export const metadata: Metadata = {
  title: "Contact Ddotsmedia — Get in Touch",
  description: "Contact Ddotsmedia Technologies for software development, IT support, digital marketing and HR services in the UAE.",
};

export default function ContactPage() {
  return (
    <>
      <section className="pt-24 pb-16 bg-navy-950 text-white">
        <div className="container">
          <Badge className="mb-4 bg-blue-500/20 text-blue-300 border-blue-500/30">Contact</Badge>
          <h1 className="text-heading-1 font-bold text-white mb-5 max-w-2xl">
            Let&apos;s Start a Conversation
          </h1>
          <p className="text-white/70 text-xl max-w-xl leading-relaxed">
            Tell us about your project or business challenge. We&apos;ll respond within one business day.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
              <ContactForm />
            </div>
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="font-semibold text-slate-900 mb-4">Other Ways to Reach Us</h2>
                <div className="space-y-3 text-slate-600">
                  <p><span className="font-medium">Email:</span> info@ddotsmedia.com</p>
                  <p><span className="font-medium">Location:</span> United Arab Emirates</p>
                </div>
                <p className="mt-4 text-sm text-slate-400 italic">
                  Specific address, phone and WhatsApp details are managed in Site Settings and confirmed by the company before publishing.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="font-semibold text-slate-900 mb-3">Quick Links</h3>
                <ul className="space-y-2 text-sm">
                  {[
                    { label: "Request a Quote", href: "/request-a-quote" },
                    { label: "Book a Consultation", href: "/book-a-consultation" },
                    { label: "IT Support Enquiry", href: "/it-support" },
                  ].map((l) => (
                    <li key={l.href}>
                      <a href={l.href} className="text-blue-600 hover:text-blue-700 hover:underline">{l.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
