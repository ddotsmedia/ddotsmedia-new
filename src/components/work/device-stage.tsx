"use client";

import React, { useEffect, useRef } from "react";
import { DeviceMockup } from "@/components/ui/device-mockup";
import { cn } from "@/lib/utils";

/**
 * Browser frame with a full-page screenshot that auto-scrolls (14s loop, paused off-screen),
 * plus an overlapping phone frame. Pointer tilt up to 6deg. Static on touch and reduced motion.
 */
export function DeviceStage({
  desktopSrc,
  mobileSrc,
  alt,
  title,
  className,
  priority = false,
}: {
  desktopSrc?: string | null;
  mobileSrc?: string | null;
  alt: string;
  title?: string;
  className?: string;
  /** Above-the-fold use (project page hero): load the screenshot first. */
  priority?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const img = imgRef.current;
    if (!wrap || !img) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(hover: none)").matches;

    // Scroll distance = how far the tall screenshot overflows its frame.
    const setShift = () => {
      const frame = img.parentElement;
      const shift = Math.max(0, img.offsetHeight - (frame?.clientHeight ?? 0));
      wrap.style.setProperty("--scroll-max", `-${shift}px`);
    };
    img.addEventListener("load", setShift);
    window.addEventListener("resize", setShift);
    setShift();

    let io: IntersectionObserver | undefined;
    if (!reduce && !coarse) {
      wrap.dataset.animate = "true";
      io = new IntersectionObserver(([entry]) => {
        img.style.animationPlayState = entry?.isIntersecting ? "running" : "paused";
      });
      io.observe(wrap);
    }

    return () => {
      img.removeEventListener("load", setShift);
      window.removeEventListener("resize", setShift);
      io?.disconnect();
    };
  }, [desktopSrc]);

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    e.currentTarget.style.setProperty("--ry", `${(px * 12).toFixed(2)}deg`);
    e.currentTarget.style.setProperty("--rx", `${(-py * 12).toFixed(2)}deg`);
  };

  const onPointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  return (
    <div
      ref={wrapRef}
      className={cn("relative mx-auto w-full max-w-4xl pb-10 pr-8 md:pr-12 [perspective:1400px]", className)}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="relative transition-transform duration-slow ease-soft [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))]">
        <DeviceMockup variant="browser" title={title}>
          {desktopSrc ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              ref={imgRef}
              src={desktopSrc}
              alt={alt}
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : "auto"}
              decoding="async"
              className="showcase-scroll absolute inset-x-0 top-0 w-full max-w-none"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-white/40">Preview is being prepared</div>
          )}
        </DeviceMockup>

        {mobileSrc && (
          <div className="absolute -bottom-6 right-0 w-[92px] origin-bottom-right sm:w-[120px] lg:-bottom-8 lg:w-[30%] lg:max-w-[180px]">
            {/* Screen height follows the frame width (~9:19), so the phone never towers over the text or header. */}
            <DeviceMockup variant="phone" className="w-full max-w-none rounded-[1.4rem] border-[5px] lg:rounded-[1.8rem] lg:border-[7px]" screenClassName="h-[180px] rounded-[1.1rem] sm:h-[235px] lg:h-[360px] lg:rounded-[1.4rem]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={mobileSrc} alt="" aria-hidden="true" loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
            </DeviceMockup>
          </div>
        )}
      </div>
    </div>
  );
}
