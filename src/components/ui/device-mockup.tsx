import * as React from "react";
import { cn } from "@/lib/utils";

export interface DeviceMockupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** window: terminal-style frame. browser: address bar + screenshot. phone: handset frame. */
  variant?: "window" | "browser" | "phone";
  title?: string;
  /** Screenshot shown inside browser/phone frames. Scrolls on hover (CSS only). */
  screenshot?: { src: string; alt: string; width?: number; height?: number };
  /** Phone only: classes for the screen area (default fixed 520px tall). */
  screenClassName?: string;
}

/** Device frames for terminal output, product screenshots and phone previews. */
export function DeviceMockup({ variant = "window", title, screenshot, screenClassName, className, children, ...props }: DeviceMockupProps) {
  if (variant === "phone") {
    return (
      <div
        className={cn("group mx-auto w-[260px] rounded-[2.5rem] border-[10px] border-elevated bg-ink p-1 shadow-2xl", className)}
        {...props}
      >
        <div className={cn("relative h-[520px] overflow-hidden rounded-[1.9rem] bg-deep", screenClassName)}>
          {screenshot ? <HoverScroll screenshot={screenshot} frameRatio={2} /> : children}
        </div>
      </div>
    );
  }

  if (variant === "browser") {
    return (
      <div className={cn("overflow-hidden rounded-panel border border-white/10 bg-elevated/70 shadow-2xl", className)} {...props}>
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-red-400/80" />
            <span className="size-2.5 rounded-full bg-accent-yellow/90" />
            <span className="size-2.5 rounded-full bg-success/90" />
          </div>
          <div className="min-w-0 flex-1 truncate rounded-tile bg-black/30 px-3 py-1 font-mono text-xs text-white/60">
            {title}
          </div>
        </div>
        <div className="group relative aspect-[16/10] overflow-hidden bg-deep">
          {screenshot ? <HoverScroll screenshot={screenshot} frameRatio={0.625} /> : children}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("overflow-hidden rounded-panel border border-white/10 bg-elevated/70 shadow-2xl backdrop-blur-xl", className)} {...props}>
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-red-400/80" />
          <span className="size-2.5 rounded-full bg-accent-yellow/90" />
          <span className="size-2.5 rounded-full bg-success/90" />
        </div>
        {title && <span className="font-mono text-xs text-white/60">{title}</span>}
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

/**
 * Full-length screenshot that slides up to its bottom edge when the frame is hovered.
 * frameRatio = frame height / frame width. Shift = overflow of the image past the frame.
 */
function HoverScroll({
  screenshot,
  frameRatio,
}: {
  screenshot: NonNullable<DeviceMockupProps["screenshot"]>;
  frameRatio: number;
}) {
  const { width, height } = screenshot;
  const shift = width && height ? Math.max(0, (1 - frameRatio * (width / height)) * 100) : 0;
  return (
    <img
      src={screenshot.src}
      alt={screenshot.alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      style={{ "--hover-shift": `${shift.toFixed(2)}%` } as React.CSSProperties}
      className="absolute inset-x-0 top-0 w-full max-w-none transition-transform duration-[4000ms] ease-soft will-change-transform group-hover:-translate-y-[var(--hover-shift)] motion-reduce:transition-none"
    />
  );
}
