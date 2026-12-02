"use client";

import React, { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { DeviceStage } from "@/components/work/device-stage";
import { cn } from "@/lib/utils";

export interface ShowcaseItem {
  slug: string;
  title: string;
  summary: string | null;
  industry: string | null;
  desktopSrc: string | null;
  mobileSrc: string | null;
}

const AUTOPLAY_MS = 6000;

function subscribeVisibility(cb: () => void) {
  document.addEventListener("visibilitychange", cb);
  return () => document.removeEventListener("visibilitychange", cb);
}

/**
 * Featured-work carousel. Autoplay every 6s with a progress bar; pauses on hover/focus and when the tab
 * is hidden; swipe (drag), arrows, dots and ArrowLeft/ArrowRight. Reduced motion: no autoplay, fade only.
 */
export function ShowcaseCarousel({ items }: { items: ShowcaseItem[] }) {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const hidden = useSyncExternalStore(subscribeVisibility, () => document.hidden, () => false);
  const reduce = useReducedMotion();
  const n = items.length;
  const paused = hovered || focused || hidden || Boolean(reduce);

  const go = useCallback(
    (d: number) => {
      setDir(d);
      setIndex((i) => (i + d + n) % n);
    },
    [n]
  );

  useEffect(() => {
    if (paused || n < 2) return;
    const t = window.setTimeout(() => go(1), AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [index, paused, n, go]);

  // Warm the next two slides' screenshots while the current one shows, so they appear instantly on change.
  useEffect(() => {
    for (const k of [1, 2, -1]) {
      const it = items[(index + k + n) % n];
      for (const src of [it?.desktopSrc, it?.mobileSrc]) if (src) new Image().src = src;
    }
  }, [index, items, n]);

  if (n === 0) return null;
  const item = items[index] ?? items[0]!;

  const variants = {
    enter: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: d * 48 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: -d * 48 }),
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -80 || info.velocity.x < -500) go(1);
    else if (info.offset.x > 80 || info.velocity.x > 500) go(-1);
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured work"
      className="relative"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
        if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocused(false); }}
    >
      <div aria-live="polite" className="relative overflow-hidden">
        <AnimatePresence mode="wait" initial={false} custom={dir}>
          <motion.article
            key={item.slug}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
            drag={reduce ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={onDragEnd}
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${n}: ${item.title}`}
            className="grid cursor-grab items-center gap-10 lg:grid-cols-[1fr_1.4fr] active:cursor-grabbing"
          >
            <div className="flex flex-col gap-5">
              {item.industry && (
                <span className="text-xs font-bold uppercase tracking-[0.08em] text-teal-300">{item.industry}</span>
              )}
              <h3 className="text-3xl font-bold leading-tight text-white md:text-4xl">{item.title}</h3>
              {item.summary && <p className="max-w-[46ch] leading-relaxed text-white/60">{item.summary}</p>}
              <Link
                href={`/work/${item.slug}`}
                className="mt-2 inline-flex w-fit items-center gap-2 rounded-tile border border-white/20 px-5 py-2.5 text-sm font-semibold text-white/85 transition-colors duration-base ease-soft hover:border-teal-400/60 hover:text-white"
              >
                View case study <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <DeviceStage desktopSrc={item.desktopSrc} mobileSrc={item.mobileSrc} alt={`${item.title} website screenshot`} title={item.slug} />
          </motion.article>
        </AnimatePresence>
      </div>

      <div className="mt-10 flex items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous project"
            className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors duration-fast hover:border-white/40 hover:text-white"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next project"
            className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors duration-fast hover:border-white/40 hover:text-white"
          >
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center" role="group" aria-label="Choose project">
          {items.map((it, i) => (
            <button
              key={it.slug}
              type="button"
              onClick={() => { setDir(i > index ? 1 : -1); setIndex(i); }}
              aria-label={`Show ${it.title}`}
              aria-current={i === index}
              className="group flex h-8 items-center px-1"
            >
              {/* Thin bar is the visual; the button itself is a 32px-tall tap target. */}
              <span className={cn("h-1.5 rounded-full transition-all duration-base ease-soft", i === index ? "w-8 bg-teal-400" : "w-3 bg-white/25 group-hover:bg-white/50")} />
            </button>
          ))}
        </div>

        <div className="hidden h-0.5 w-24 overflow-hidden rounded-full bg-white/10 md:block" aria-hidden="true">
          {!paused && n > 1 && (
            <motion.div
              key={index}
              className="h-full origin-left bg-teal-400"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
            />
          )}
        </div>
      </div>
    </section>
  );
}
