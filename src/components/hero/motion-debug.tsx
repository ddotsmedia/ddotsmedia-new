"use client";

import { useEffect, useState } from "react";

/** Diagnostic badge, shown only when the URL contains "?motion": why animations may be off on this device. */
export function MotionDebug() {
  const [info, setInfo] = useState<Record<string, string> | null>(null);
  useEffect(() => {
    if (!new URLSearchParams(window.location.search).has("motion")) return;
    const t = window.setTimeout(() => {
      let webgl2 = "no";
      try {
        webgl2 = document.createElement("canvas").getContext("webgl2") ? "yes" : "no";
      } catch {
        webgl2 = "error";
      }
      setInfo({
        "Reduce Motion": window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "ON (animations off)" : "off",
        WebGL2: webgl2,
        "3D canvas": document.querySelector('section[aria-labelledby="hero-heading"] canvas') ? "running" : "not mounted",
        "Drift animation": getComputedStyle(document.querySelector("img.hero-drift") ?? document.body).animationName,
        Screen: `${window.innerWidth}×${window.innerHeight} @${window.devicePixelRatio}x`,
        Browser: navigator.userAgent.replace(/^Mozilla\/5\.0 /, "").slice(0, 120),
      });
    }, 3000);
    return () => window.clearTimeout(t);
  }, []);
  if (!info) return null;
  return (
    <div className="fixed inset-x-3 top-24 z-[60] rounded-xl bg-white p-4 text-xs text-slate-800 shadow-2xl">
      <div className="mb-2 font-bold">Animation check</div>
      <dl className="space-y-1">
        {Object.entries(info).map(([k, v]) => (
          <div key={k} className="flex gap-2">
            <dt className="w-28 shrink-0 font-semibold">{k}</dt>
            <dd className="break-all">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
