import React from "react";
import { Badge } from "@/components/ui/badge";

const techGroups = [
  {
    category: "Frontend",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "React Native"],
  },
  {
    category: "Backend",
    technologies: ["Node.js", "Python", "PostgreSQL", "MongoDB", "Redis"],
  },
  {
    category: "CMS & Commerce",
    technologies: ["Payload CMS", "WordPress", "WooCommerce", "PrestaShop", "Shopify"],
  },
  {
    category: "Cloud & DevOps",
    technologies: ["Docker", "GitHub Actions", "Nginx", "Linux VPS", "Cloudflare"],
  },
  {
    category: "Integrations",
    technologies: ["WhatsApp API", "Resend / SMTP", "GA4", "Sentry", "Stripe"],
  },
];

export function TechnologySection() {
  return (
    <section className="section bg-slate-50" aria-labelledby="tech-heading">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Badge className="mb-4">Technology</Badge>
          <h2 id="tech-heading" className="text-heading-2 font-bold text-slate-900 mb-4">
            Tools We Use to Build Your Solution
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            We select stable, proven technologies appropriate for your project&apos;s scale and longevity—not the newest framework for its own sake.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {techGroups.map(({ category, technologies }) => (
            <div key={category} className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">{category}</h3>
              <ul className="space-y-2">
                {technologies.map((tech) => (
                  <li key={tech} className="text-sm font-medium text-slate-700 flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-teal-400" aria-hidden="true" />
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
