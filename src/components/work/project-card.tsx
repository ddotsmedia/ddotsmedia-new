"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Globe } from "lucide-react";
import { FeatureCard } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { optimizedSrcSet } from "@/components/work/media";

export interface ProjectCardData {
  slug: string;
  title: string;
  summary?: string | null;
  kind?: string | null;
  completedYear?: number | null;
  industry?: string | null;
  technologies: string[];
  poster?: string | null;
  previewImage?: string | null;
  desktopShot?: string | null;
  mobileShot?: string | null;
  liveUrl?: string | null;
  videoWebm?: string | null;
  videoMp4?: string | null;
  favicon?: string | null;
}

const host = (u?: string | null) => {
  try {
    return u ? new URL(u).hostname.replace(/^www\./, "") : null;
  } catch {
    return null;
  }
};

/**
 * Showcase tile: browser frame with the full-page desktop screenshot that scrolls top->bottom on hover
 * (or while in view on touch), plus an overlapping phone frame. Fixed preview height so tiles never stretch.
 */
export function ProjectCard({ project, wide = false }: { project: ProjectCardData; wide?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const desktop = project.desktopShot ?? project.poster ?? project.previewImage ?? null;
  const domain = host(project.liveUrl);

  // Touch devices have no hover: run the scroll while the tile is in view.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(hover: hover)").matches) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("is-inview", Boolean(e?.isIntersecting)), { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Link ref={ref} href={`/work/${project.slug}`} className="showcase-card group block h-full rounded-card focus-visible:outline-accent-yellow">
      <FeatureCard className="flex h-full flex-col overflow-hidden p-0 transition-[transform,box-shadow] duration-base ease-soft group-hover:-translate-y-1 group-hover:shadow-[0_24px_60px_-20px_rgb(23_160_148/0.45)]">
        {/* Stage */}
        <div className="showcase-stage relative h-64 overflow-hidden border-b border-white/10 md:h-72">
          {desktop ? (
            <>
              <div className={cn("absolute top-6 left-6 bottom-0 overflow-hidden rounded-t-xl border border-white/15 bg-ink shadow-2xl", project.mobileShot ? "right-16 md:right-20" : "right-6")}>
                <div className="flex h-7 items-center gap-1.5 border-b border-white/10 bg-white/[0.04] px-3">
                  <span className="size-2 rounded-full bg-[#ff5f57]" aria-hidden="true" />
                  <span className="size-2 rounded-full bg-[#febc2e]" aria-hidden="true" />
                  <span className="size-2 rounded-full bg-[#28c840]" aria-hidden="true" />
                  {domain && <span className="ml-2 truncate font-mono text-xs text-white/60">{domain}</span>}
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={desktop} srcSet={optimizedSrcSet(desktop)} sizes="(max-width: 767px) 92vw, (max-width: 1279px) 60vw, 760px" alt={`${project.title} website screenshot`} loading={wide ? "eager" : "lazy"} fetchPriority={wide ? "high" : "auto"} decoding="async" className="showcase-shot h-[calc(100%-1.75rem)] w-full object-cover" />
              </div>
              {project.mobileShot && (
                <div className={cn("absolute bottom-[-10%] right-4 aspect-[9/19] overflow-hidden rounded-[1.1rem] border-[5px] border-[#1d2b29] bg-ink shadow-[0_18px_40px_rgb(0_0_0/0.55)] transition-transform duration-slow ease-soft group-hover:-translate-y-2", wide ? "w-[22%] md:w-[15%]" : "w-[28%]")}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={project.mobileShot} alt="" aria-hidden="true" loading="lazy" fetchPriority="low" decoding="async" className="showcase-shot size-full object-cover" />
                </div>
              )}
            </>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
              {project.favicon && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={project.favicon} alt="" aria-hidden="true" width={40} height={40} loading="lazy" className="size-10 rounded-tile bg-white/10 p-1" />
              )}
              <span className="text-sm font-bold text-white/80">{project.title}</span>
              <span className="text-xs text-white/50">Preview is being prepared</span>
            </div>
          )}
        </div>

        {/* Copy */}
        <div className="flex flex-1 flex-col gap-3 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-[0.08em] text-teal-300">
              {project.industry ?? (project.kind === "own-product" ? "Our product" : "Client project")}
              {project.completedYear ? ` · ${project.completedYear}` : ""}
            </span>
            {domain && (
              <span className="inline-flex items-center gap-1 font-mono text-xs text-white/60">
                <Globe className="size-3" aria-hidden="true" />
                {domain}
              </span>
            )}
          </div>
          <h3 className="text-xl font-bold text-white">{project.title}</h3>
          {project.summary && <p className="line-clamp-3 text-sm leading-relaxed text-white/60">{project.summary}</p>}
          {project.technologies.length > 0 && (
            <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
              {project.technologies.slice(0, 4).map((t) => (
                <li key={t} className="rounded-tile border border-white/10 px-2 py-0.5 font-mono text-xs text-white/60">{t}</li>
              ))}
            </ul>
          )}
          <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-bold text-teal-300 transition-colors duration-fast ease-soft group-hover:text-white">
            View case study <ArrowRight className="size-4 transition-transform duration-base ease-soft group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </div>
      </FeatureCard>
    </Link>
  );
}
