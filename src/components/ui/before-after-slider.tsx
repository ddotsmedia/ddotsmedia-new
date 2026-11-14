"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface BeforeAfterSliderProps {
  before: { src: string; alt: string };
  after: { src: string; alt: string };
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
}

const clamp = (n: number) => Math.min(100, Math.max(0, n));

/**
 * Comparison slider. Drag or click with a pointer, or focus and use arrow keys /
 * Home / End. Exposes role="slider" with aria-valuenow (0–100, share of "before" shown).
 */
export function BeforeAfterSlider({ before, after, beforeLabel = "Before", afterLabel = "After", className }: BeforeAfterSliderProps) {
  const [pos, setPos] = React.useState(50);
  const ref = React.useRef<HTMLDivElement>(null);
  const dragging = React.useRef(false);

  const setFromClientX = (clientX: number) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    setPos(clamp(((clientX - rect.left) / rect.width) * 100));
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); setPos((p) => clamp(p - step)); }
    else if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); setPos((p) => clamp(p + step)); }
    else if (e.key === "Home") { e.preventDefault(); setPos(0); }
    else if (e.key === "End") { e.preventDefault(); setPos(100); }
  };

  return (
    <div
      ref={ref}
      className={cn("relative aspect-[16/10] select-none overflow-hidden rounded-panel border border-white/10 bg-deep", className)}
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        setFromClientX(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && setFromClientX(e.clientX)}
      onPointerUp={() => { dragging.current = false; }}
      onPointerCancel={() => { dragging.current = false; }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={after.src} alt={after.alt} className="absolute inset-0 size-full object-cover" draggable={false} />
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={before.src} alt={before.alt} className="absolute inset-0 size-full object-cover" draggable={false} />
      </div>

      <span className="pointer-events-none absolute left-3 top-3 rounded-tile bg-ink/80 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-white/80">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-tile bg-ink/80 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-white/80">
        {afterLabel}
      </span>

      <div
        role="slider"
        tabIndex={0}
        aria-label="Compare before and after"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        aria-valuetext={`${Math.round(pos)}% ${beforeLabel.toLowerCase()}`}
        onKeyDown={onKeyDown}
        className="absolute inset-y-0 w-1 -translate-x-1/2 cursor-ew-resize bg-white/90 shadow-[0_0_12px_rgb(0_0_0/0.5)] focus-visible:outline-accent-yellow"
        style={{ left: `${pos}%` }}
      >
        <span className="absolute top-1/2 left-1/2 flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-lg" aria-hidden="true">
          ↔
        </span>
      </div>
    </div>
  );
}
