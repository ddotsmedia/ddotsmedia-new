"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";

const loadScene = () => import("./network-scene");
/** The 3D bundle is only downloaded when the device can run it. Loaded client-side only (ssr: false). */
const NetworkScene = dynamic(loadScene, { ssr: false });

function canRun3D(): boolean {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return Boolean(document.createElement("canvas").getContext("webgl2"));
  } catch {
    return false;
  }
}

const noop = () => () => {};

/**
 * Renders the 3D network when the device supports it; otherwise nothing and the static (drifting) poster stays.
 * The bundle download starts immediately; the canvas mounts once it has arrived and the browser is idle,
 * so the headline still paints first.
 */
export function NetworkGate() {
  const capable = useSyncExternalStore(noop, canRun3D, () => false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!capable) return;
    let cancelled = false;
    let idle = 0;
    loadScene().then(() => {
      if (cancelled) return;
      const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
      idle = w.requestIdleCallback ? w.requestIdleCallback(() => setReady(true), { timeout: 400 }) : window.setTimeout(() => setReady(true), 50);
    });
    return () => {
      cancelled = true;
      window.clearTimeout(idle);
    };
  }, [capable]);
  return capable && ready ? <NetworkScene /> : null;
}
