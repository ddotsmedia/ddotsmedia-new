"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";

/** The 3D bundle is only downloaded when the device can run it. Loaded client-side only (ssr: false). */
const NetworkScene = dynamic(() => import("./network-scene"), { ssr: false });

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
 * Renders the 3D network when the device supports it; otherwise nothing and the static poster stays.
 * On phones/tablets it mounts ~1.5 s after load so the first paint isn't slowed by the 3D bundle.
 */
export function NetworkGate() {
  const capable = useSyncExternalStore(noop, canRun3D, () => false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!capable) return;
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    const t = window.setTimeout(() => setReady(true), desktop ? 0 : 1500);
    return () => window.clearTimeout(t);
  }, [capable]);
  return capable && ready ? <NetworkScene /> : null;
}
