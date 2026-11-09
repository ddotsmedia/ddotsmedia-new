import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Portfolio — Ddotsmedia Projects & Case Studies",
  description: "Explore software development projects, digital platforms and IT solutions delivered by Ddotsmedia Technologies LLC.",
};

// Candidate projects — require company verification before publishing
const candidateProjects = [
  {
    id: "ddotsmedia-jobs",
    title: "Ddotsmedia Jobs",
    category: "Job Portal / Recruitment Platform",
    status: "Live",
    statusColor: "emerald",
    description: "A job listing and recruitment platform serving Kerala and UAE job markets.",
    technologies: ["Next.js", "Node.js", "PostgreSQL"],
    note: "Pending company verification of URL, features and approved screenshots.",
  },
  {
    id: "ayurconnect",
    title: "AyurConnect",
    category: "Healthcare / Wellness Platform",
    status: "Live",
    statusColor: "emerald",
    description: "A digital platform for the Ayurveda and wellness sector connecting practitioners and patients.",
    technologies: ["Next.js", "Node.js", "MongoDB"],
    note: "Pending company verification of Ddotsmedia role, live status and screenshots.",
  },
  {
    id: "synergy-typing",
    title: "Synergy Typing",
    category: "Education Software",
    status: "Live",
    statusColor: "emerald",
    description: "An online typing education and practice platform.",
    technologies: ["React", "Node.js"],
    note: "Pending confirmation of product identity, domain and delivered scope.",
  },
  {
    id: "lsn-nursery",
    title: "Little Smarties Nursery",
    category: "Education / Childcare",
    status: "Live",
    statusColor: "emerald",
    description: "A website for a UAE nursery school with admin, facility information and parent-facing features.",
    technologies: ["Next.js", "Payload CMS"],
    note: "Pending confirmation of brand, domain and approved screenshots.",
  },
  {
    id: "abu-dhabi-malayalees",
    title: "Abu Dhabi Malayalees",
    category: "Community Platform",
    status: "Live",
    statusColor: "emerald",
    description: "A community platform for the Abu Dhabi Malayalam-speaking community.",
    technologies: ["Next.js", "Node.js"],
    note: "Pending project role confirmation and what can be publicly represented.",
  },
];

export default function PortfolioPage() {
  return (
    <>
      <section className="pt-24 pb-16 bg-navy-950 text-white">
        <div className="container">
          <Badge className="mb-4 bg-blue-500/20 text-blue-300 border-blue-500/30">Portfolio</Badge>
          <h1 className="text-heading-1 font-bold text-white mb-5 max-w-3xl">
            Projects & Case Studies
          </h1>
          <p className="text-white/70 text-xl max-w-xl leading-relaxed">
            Software products, digital platforms and IT solutions we have designed, built and delivered.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          {/* Dev notice */}
          <div className="mb-8 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            <strong>Content Approval Pending:</strong> These are candidate portfolio entries based on discussed projects. Each entry requires company verification of attribution, live status, screenshots and permission to publish. This notice is removed once verification is complete.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {candidateProjects.map((project) => (
              <div key={project.id} className="rounded-xl border border-slate-200 bg-white p-6 hover:border-blue-200 hover:shadow-card transition-all">
                <div className="flex items-start justify-between mb-3">
                  <Badge variant="secondary">{project.category}</Badge>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full bg-${project.statusColor}-50 text-${project.statusColor}-700`}>
                    {project.status}
                  </span>
                </div>
                <h2 className="font-semibold text-slate-900 text-lg mb-2">{project.title}</h2>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="text-xs px-2 py-1 rounded bg-slate-100 text-slate-600">{tech}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
