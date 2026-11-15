"use client";

import { useEffect, useRef } from "react";

const NODES = 46;
const LINK = 110; // px
const SPEED = 0.25; // px per frame at 60 fps

/**
 * Lightweight moving node network for phones/tablets (plain 2D canvas, no 3D library),
 * so the animation starts as soon as the page is interactive. Pauses when off-screen or the tab is hidden.
 */
export function NetworkCanvas2D() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;
    const nodes = Array.from({ length: NODES }, (_, i) => {
      const a = (i * 137.5 * Math.PI) / 180;
      return { x: Math.random(), y: Math.random(), vx: Math.cos(a) * SPEED, vy: Math.sin(a) * SPEED };
    });

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    for (const n of nodes) {
      n.x *= w;
      n.y *= h;
    }

    let raf = 0;
    let running = true;
    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min((now - last) / 16.7, 3);
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (const n of nodes) {
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        if (n.x < 0 || n.x > w) n.vx = -n.vx;
        if (n.y < 0 || n.y > h) n.vy = -n.vy;
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < NODES; i++) {
        const a = nodes[i]!;
        for (let j = i + 1; j < NODES; j++) {
          const b = nodes[j]!;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < LINK) {
            ctx.strokeStyle = `rgba(94, 234, 212, ${(1 - d / LINK) * 0.35})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      ctx.fillStyle = "rgba(94, 234, 212, 0.85)";
      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
      if (running) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (running && raf) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const io = new IntersectionObserver(([e]) => (e?.isIntersecting && !document.hidden ? start() : stop()));
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(frame);
    return () => {
      stop();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className="net-fade absolute inset-0 size-full" aria-hidden="true" />;
}
