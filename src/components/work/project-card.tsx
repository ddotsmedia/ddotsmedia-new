"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FeatureCard } from "@/components/ui/card";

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
  videoWebm?: string | null;
  videoMp4?: string | null;
  favicon?: string | null;
}

/** Project tile: poster image; video plays on hover (desktop) or when in view (mobile). */
export function ProjectCard({ project }: { project: ProjectCardData }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasVideo = Boolean(project.videoWebm || project.videoMp4);
  const poster = project.poster ?? project.previewImage ?? undefined;

  // Mobile: play while in view. Desktop: hover handlers below.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hasVideo) return;
    if (!window.matchMedia("(max-width: 767px)").matches) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) void video.play().catch(() => undefined);
      else video.pause();
    }, { threshold: 0.6 });
    io.observe(video);
    return () => io.disconnect();
  }, [hasVideo]);

  const play = () => {
    if (window.matchMedia("(hover: hover)").matches) void videoRef.current?.play().catch(() => undefined);
  };
  const pause = () => {
    videoRef.current?.pause();
  };

  return (
    <Link
      href={`/work/${project.slug}`}
      className="group block h-full rounded-card focus-visible:outline-accent-yellow"
      onMouseEnter={play}
      onFocus={play}
      onMouseLeave={pause}
      onBlur={pause}
    >
      <FeatureCard className="flex h-full flex-col overflow-hidden p-0 transition-transform duration-base ease-soft group-hover:-translate-y-1">
        <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-deep">
          {hasVideo ? (
            <video
              ref={videoRef}
              poster={poster}
              preload="none"
              muted
              loop
              playsInline
              aria-hidden="true"
              className="absolute inset-0 size-full object-cover object-top"
            >
              {project.videoWebm && <source src={project.videoWebm} type="video/webm" />}
              {project.videoMp4 && <source src={project.videoMp4} type="video/mp4" />}
            </video>
          ) : poster ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={poster} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover object-top transition-transform duration-slower ease-soft group-hover:scale-[1.03]" />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-teal-900/60 to-ink p-6 text-center">
              {project.favicon && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={project.favicon} alt="" width={40} height={40} loading="lazy" className="size-10 rounded-tile bg-white/10 p-1" />
              )}
              <span className="text-sm font-bold text-white/80">{project.title}</span>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-3 p-6">
          <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-teal-300">
            {project.industry ?? (project.kind === "own-product" ? "Own product" : "Client project")}
            {project.completedYear ? ` · ${project.completedYear}` : ""}
          </div>
          <h3 className="text-lg font-bold text-white">{project.title}</h3>
          {project.summary && <p className="text-sm leading-relaxed text-white/55">{project.summary}</p>}
          {project.technologies.length > 0 && (
            <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
              {project.technologies.slice(0, 4).map((t) => (
                <li key={t} className="rounded-tile border border-white/10 px-2 py-0.5 font-mono text-[11px] text-white/60">{t}</li>
              ))}
            </ul>
          )}
          <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-bold text-teal-300 transition-colors duration-fast ease-soft group-hover:text-white">
            View case study <ArrowRight className="size-4" aria-hidden="true" />
          </span>
        </div>
      </FeatureCard>
    </Link>
  );
}
