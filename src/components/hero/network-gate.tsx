"use client";

import { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";

/** The 3D bundle is only downloaded when the device can run it. Loaded client-side only (ssr: false). */
const NetworkScene = dynamic(() => import("./network-scene"), { ssr: false });

function canRun3D(): boolean {
  if (!window.matchMedia("(min-width: 1024px)").matches) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return Boolean(document.createElement("canvas").getContext("webgl2"));
  } catch {
    return false;
  }
}

const noop = () => () => {};

/** Renders the 3D network only when allowed; otherwise renders nothing and the static poster stays. */
export function NetworkGate() {
  const enabled = useSyncExternalStore(noop, canRun3D, () => false);
  return enabled ? <NetworkScene /> : null;
}
