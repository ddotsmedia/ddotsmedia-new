"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { NetworkCanvas2D } from "./network-canvas-2d";

const loadScene = () => import("./network-scene");
/** The 3D bundle is only downloaded when the device can run it. Loaded client-side only (ssr: false). */
const NetworkScene = dynamic(loadScene, { ssr: false });

function canRun3D(): boolean {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (!window.matchMedia("(min-width: 1024px)").matches) return false;
  try {
    return Boolean(document.createElement("canvas").getContext("webgl2"));
  } catch {
    return false;
  }
}

/** Phones/tablets: the lightweight 2D network (no library download), unless the user prefers reduced motion. */
function use2D(): boolean {
  return !window.matchMedia("(min-width: 1024px)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const noop = () => () => {};

/**
 * Desktop: the interactive 3D network when supported. Phones/tablets: a lightweight 2D network.
 * Otherwise (reduced motion / no WebGL2) nothing, and the static poster stays.
 * The bundle download starts immediately; the canvas mounts once it has arrived and the browser is idle,
 * so the headline still paints first.
 */
export function NetworkGate() {
  const capable = useSyncExternalStore(noop, canRun3D, () => false);
  const small = useSyncExternalStore(noop, use2D, () => false);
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
  if (small) return <NetworkCanvas2D />;
  return capable && ready ? <NetworkScene /> : null;
}
