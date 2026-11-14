import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { ContactForm } from "@/components/forms/contact-form";
import { getSiteSettings } from "@/lib/site-settings";
import { pageMeta } from "@/lib/seo";

// Contact details are CMS-managed; refresh every 5 minutes.
export const revalidate = 300;

export const metadata: Metadata = pageMeta({
  title: "Contact Us — Web & App Development in UAE",
  description:
    "Contact Ddotsmedia Technologies in the UAE about a website, mobile app or software project. We reply within one business day.",
  path: "/contact",
  keywords: ["contact web developer UAE", "hire app developer Abu Dhabi", "software company contact Dubai"],
});

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const contact = settings?.contact;
  const address = [contact?.addressLine1, contact?.addressLine2, contact?.city, contact?.country]
    .filter(Boolean)
    .join(", ");
  return (
    <>
      <section className="pt-36 pb-16 bg-teal-950 text-white">
        <div className="container">
          <Badge className="mb-4 bg-teal-600/20 text-teal-300 border-teal-600/30">Contact</Badge>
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
                  {contact?.phone && <p><span className="font-medium">Phone:</span> {contact.phone}</p>}
                  {contact?.whatsapp && <p><span className="font-medium">WhatsApp:</span> {contact.whatsapp}</p>}
                  {address && <p><span className="font-medium">Address:</span> {address}</p>}
                  {contact?.officeEmirate && <p><span className="font-medium">Office:</span> {contact.officeEmirate}, UAE</p>}
                  {settings?.company?.tradeLicenceNo && <p><span className="font-medium">Trade licence:</span> {settings.company.tradeLicenceNo}</p>}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="font-semibold text-slate-900 mb-3">Quick Links</h3>
                <ul className="space-y-1 text-sm">
                  {[
                    { label: "Request a Quote", href: "/request-a-quote" },
                    { label: "Book a Consultation", href: "/book-a-consultation" },
                  ].map((l) => (
                    <li key={l.href}>
                      <a href={l.href} className="inline-block py-1.5 text-teal-700 underline-offset-2 hover:underline">{l.label}</a>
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
