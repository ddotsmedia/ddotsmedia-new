"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface HeroShowcaseItem {
  slug: string;
  title: string;
  domain: string | null;
  desktop: string | null;
  mobile: string | null;
  /** Small placeholder shown in the frames until the full screenshot loads. */
  thumb?: string | null;
}

const INTERVAL = 5500;

/**
 * Above-the-fold project showcase: browser + phone frames with real screenshots, crossfading every 5.5s.
 * The active slide's screenshot glides from top to bottom. Pauses on hover/focus; swipeable on touch; no autoplay with reduced motion.
 * Only the current and next slides load images, so phones don't download every screenshot up front.
 */
export function HeroShowcase({ items }: { items: HeroShowcaseItem[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = items.length;
  const go = useCallback((i: number) => setActive(((i % n) + n) % n), [n]);

  useEffect(() => {
    if (n < 2 || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => go(active + 1), INTERVAL);
    return () => window.clearTimeout(t);
  }, [active, paused, n, go]);

  const touchX = useRef<number | null>(null);
  const near = (i: number) => i === active || i === (active + 1) % n;

  const current = items[active];
  if (!current) return null;

  return (
    <div
      className="hero-showcase relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0]?.clientX ?? null)}
      onTouchEnd={(e) => {
        const start = touchX.current;
        const end = e.changedTouches[0]?.clientX;
        touchX.current = null;
        if (start == null || end == null || Math.abs(end - start) < 40) return;
        go(active + (end < start ? 1 : -1));
      }}
      aria-roledescription="carousel"
      aria-label="Live projects"
    >
      <div className="relative aspect-[16/11] pr-6 lg:pr-10">
        {items.map((it, i) => (
          <div
            key={it.slug}
            aria-hidden={i !== active}
            className={cn("absolute inset-0 pr-6 transition-opacity lg:pr-10 duration-700 ease-soft", i === active ? "is-active opacity-100" : "pointer-events-none opacity-0")}
          >
            {/* Browser */}
            <div className="absolute inset-0 right-6 overflow-hidden rounded-xl lg:right-10 border border-white/15 bg-ink shadow-[0_30px_80px_-20px_rgb(0_0_0/0.7)]">
              <div className="flex h-8 items-center gap-1.5 border-b border-white/10 bg-white/[0.05] px-3">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" aria-hidden="true" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" aria-hidden="true" />
                <span className="size-2.5 rounded-full bg-[#28c840]" aria-hidden="true" />
                {it.domain && <span className="ml-3 truncate rounded-md bg-white/5 px-3 py-0.5 font-mono text-xs text-white/55">{it.domain}</span>}
              </div>
              {it.desktop && near(i) && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={it.desktop} alt={`${it.title} website screenshot`} style={it.thumb ? { backgroundImage: `url(${it.thumb})` } : undefined} loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "auto"} decoding="async" className="hero-shot h-[calc(100%-2rem)] w-full bg-cover bg-top object-cover" />
              )}
              {/* Far slides show only the small thumbnail, so a slide is never blank when it comes round. */}
              {it.desktop && !near(i) && it.thumb && <div className="h-[calc(100%-2rem)] w-full bg-cover bg-top" style={{ backgroundImage: `url(${it.thumb})` }} />}
            </div>
            {/* Phone */}
            {it.mobile && near(i) && (
              <div className="absolute -bottom-4 right-0 aspect-[9/19] w-[26%] overflow-hidden rounded-[1rem] border-[4px] lg:-bottom-6 lg:rounded-[1.4rem] lg:border-[6px] border-[#1d2b29] bg-ink shadow-[0_24px_50px_rgb(0_0_0/0.6)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.mobile} alt="" aria-hidden="true" style={it.thumb ? { backgroundImage: `url(${it.thumb})` } : undefined} loading="lazy" decoding="async" className="hero-shot size-full bg-cover bg-top object-cover" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Caption + controls */}
      <div className="mt-8 flex items-center justify-between gap-4 lg:mt-10">
        <Link href={`/work/${current.slug}`} className="group inline-flex min-w-0 items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] py-2 pr-4 pl-2 text-sm transition-colors duration-base ease-soft hover:border-teal-400/60">
          <span className="rounded-full bg-teal-500/20 px-2.5 py-0.5 text-xs font-bold uppercase tracking-[0.08em] text-teal-300">Live</span>
          <span className="truncate font-semibold text-white">{current.title}</span>
          <ArrowUpRight className="size-4 shrink-0 text-teal-300 transition-transform duration-base ease-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
        {n > 1 && (
          <div className="flex shrink-0 items-center">
            {items.map((it, i) => (
              <button
                key={it.slug}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show ${it.title}`}
                aria-current={i === active}
                className="flex h-8 items-center px-0.5"
              >
                {/* Thin progress bar is the visual; the button is a 32px-tall tap target. */}
                <span className="relative block h-1.5 w-7 overflow-hidden rounded-full bg-white/15">
                  {i === active && <span key={`${active}-${paused}`} className={cn("absolute inset-0 origin-left rounded-full bg-teal-400", !paused && "hero-progress")} />}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/** Phone-size strip of recent projects for the hero (the device showcase is desktop-only). */
export function HeroProjectStrip({ items }: { items: { slug: string; title: string; thumb: string | null }[] }) {
  if (items.length === 0) return null;
  return (
    <div className="mt-8 lg:hidden">
      <div className="mb-3 text-xs font-bold uppercase tracking-[0.1em] text-teal-300">Live projects</div>
      <ul className="-mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none]">
        {items.map((it) => (
          <li key={it.slug} className="w-40 shrink-0 snap-start">
            <Link href={`/work/${it.slug}`} className="block overflow-hidden rounded-xl border border-white/12 bg-deep">
              {it.thumb && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={it.thumb} alt="" aria-hidden="true" width={160} height={100} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover object-top" />
              )}
              <span className="block truncate px-3 py-2 text-xs font-semibold text-white">{it.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
