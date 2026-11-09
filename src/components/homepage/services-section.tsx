import React from "react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Code2, Server, TrendingUp } from "lucide-react";

const divisions = [
  {
    icon: Code2,
    badge: "Primary",
    badgeVariant: "default" as const,
    title: "Software & Digital Product Development",
    description:
      "Custom web and mobile applications, SaaS platforms, ERP/CRM systems, UI/UX design, and cloud/DevOps solutions built to your exact requirements.",
    services: ["Web Applications", "Mobile Apps", "SaaS Products", "ERP & CRM", "UI/UX Design", "Cloud & DevOps"],
    href: "/services/software-development",
    color: "blue",
  },
  {
    icon: Server,
    badge: "Infrastructure",
    badgeVariant: "secondary" as const,
    title: "IT Infrastructure & Managed Services",
    description:
      "Reliable business IT support, computer maintenance, networking, CCTV systems, cloud infrastructure, domains and professional business email.",
    services: ["IT Support", "Networking", "CCTV Systems", "Cloud Infrastructure", "Business Email", "Computer Maintenance"],
    href: "/services/it-infrastructure",
    color: "slate",
  },
  {
    icon: TrendingUp,
    badge: "Growth",
    badgeVariant: "success" as const,
    title: "Digital Growth & Business Services",
    description:
      "SEO, digital marketing, business growth strategies, HR consultancy and recruitment solutions to help your business expand and attract talent.",
    services: ["SEO & Marketing", "Business Growth", "HR Consultancy", "Recruitment", "Social Media", "Analytics"],
    href: "/services/digital-marketing",
    color: "emerald",
  },
];

export function ServicesSection() {
  return (
    <section className="section bg-slate-50" aria-labelledby="services-heading">
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Badge className="mb-4">Our Services</Badge>
          <h2 id="services-heading" className="text-heading-2 font-bold text-slate-900 mb-4">
            Three Business Divisions, One Technology Partner
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            We cover the full spectrum of technology needs for UAE businesses—from building your digital products to keeping your IT running and growing your online presence.
          </p>
        </div>

        {/* Division cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {divisions.map(({ icon: Icon, badge, badgeVariant, title, description, services, href }) => (
            <Card key={title} className="flex flex-col h-full group">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <div className="p-2.5 rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-100 transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                  <Badge variant={badgeVariant}>{badge}</Badge>
                </div>
                <CardTitle className="text-lg">{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="grid grid-cols-2 gap-1.5 mb-6">
                  {services.map((s) => (
                    <li key={s} className="flex items-center gap-1.5 text-sm text-slate-600">
                      <span className="w-1 h-1 rounded-full bg-blue-400 shrink-0" aria-hidden="true" />
                      {s}
                    </li>
                  ))}
                </ul>
                <Link
                  href={href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors group/link"
                >
                  Explore services
                  <ArrowRight className="h-3.5 w-3.5 group-hover/link:translate-x-0.5 transition-transform" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
