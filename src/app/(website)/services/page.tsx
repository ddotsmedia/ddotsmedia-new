import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Services — Software Development, IT & Digital Marketing UAE",
  description: "Ddotsmedia Technologies offers software development, IT infrastructure, digital marketing and HR consultancy services for UAE businesses.",
};

const serviceGroups = [
  {
    division: "Software & Digital Product Development",
    services: [
      { title: "Web Application Development", href: "/services/web-app-development", desc: "Custom web apps, portals and platforms built with modern technology stacks." },
      { title: "Mobile App Development", href: "/services/mobile-app-development", desc: "iOS and Android apps using React Native and native development approaches." },
      { title: "ERP & CRM Development", href: "/services/erp-crm", desc: "Custom enterprise resource planning and customer relationship management systems." },
      { title: "SaaS Product Development", href: "/services/saas-development", desc: "Multi-tenant software-as-a-service products from concept to production." },
      { title: "UI/UX Design", href: "/services/ui-ux-design", desc: "User research, interface design, prototyping and design systems." },
      { title: "Cloud & DevOps", href: "/services/cloud-devops", desc: "Cloud infrastructure, CI/CD pipelines, containerisation and DevOps practices." },
    ],
  },
  {
    division: "IT Infrastructure & Managed Services",
    services: [
      { title: "Business IT Support", href: "/services/it-support", desc: "Responsive IT maintenance, troubleshooting and support for UAE businesses." },
      { title: "Networking & Security", href: "/services/networking", desc: "Network installation, configuration, monitoring and security hardening." },
      { title: "CCTV & Surveillance", href: "/services/cctv", desc: "CCTV system design, installation and management for offices and commercial premises." },
      { title: "Cloud Infrastructure", href: "/services/cloud-infrastructure", desc: "VPS, cloud server setup, management and cost optimisation." },
      { title: "Professional Business Email", href: "/services/business-email", desc: "Business email configuration, hosting and migration for UAE companies." },
    ],
  },
  {
    division: "Digital Growth & Business Services",
    services: [
      { title: "Search Engine Optimisation", href: "/services/seo", desc: "Technical and content SEO to improve your visibility in UAE and international search results." },
      { title: "Digital Marketing", href: "/services/digital-marketing", desc: "Paid and organic digital marketing strategies to reach your target audience." },
      { title: "HR Consultancy", href: "/services/hr-recruitment", desc: "HR advisory and recruitment services helping UAE businesses find and retain talent." },
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="pt-24 pb-16 bg-navy-950 text-white">
        <div className="container">
          <Badge className="mb-4 bg-blue-500/20 text-blue-300 border-blue-500/30">Services</Badge>
          <h1 className="text-heading-1 font-bold text-white mb-5 max-w-3xl">
            What We Deliver
          </h1>
          <p className="text-white/70 text-xl max-w-2xl leading-relaxed">
            Technology services across software development, IT infrastructure and digital growth—tailored for UAE businesses.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container space-y-16">
          {serviceGroups.map(({ division, services }) => (
            <div key={division}>
              <h2 className="text-heading-3 font-bold text-slate-900 mb-8 pb-4 border-b border-slate-100">
                {division}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {services.map((svc) => (
                  <Link
                    key={svc.href}
                    href={svc.href}
                    className="group p-6 rounded-xl border border-slate-200 hover:border-blue-200 hover:shadow-card bg-white transition-all"
                  >
                    <h3 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors mb-2">
                      {svc.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed mb-3">{svc.desc}</p>
                    <span className="text-xs font-semibold text-blue-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                      Learn more <ArrowRight className="h-3 w-3" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section bg-slate-50 border-t border-slate-200">
        <div className="container text-center max-w-xl mx-auto">
          <h2 className="text-heading-3 font-bold text-slate-900 mb-4">Not Sure What You Need?</h2>
          <p className="text-slate-500 mb-6">We&apos;re happy to discuss your situation and recommend the right approach—with no obligation.</p>
          <Button asChild><Link href="/book-a-consultation">Book a Free Consultation <ArrowRight className="h-4 w-4" /></Link></Button>
        </div>
      </section>
    </>
  );
}
