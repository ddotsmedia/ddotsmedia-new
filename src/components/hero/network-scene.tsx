"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// Phones/tablets: fewer nodes (links are checked pairwise every frame) spread to fit a tall, narrow view.
const NARROW = typeof window !== "undefined" && window.innerWidth < 1024;
const COUNT = NARROW ? 70 : 120;
const LINK_DISTANCE = 1.15;
const BOUNDS = 4.2;
const SPREAD_X = NARROW ? 1.6 : BOUNDS;
const SPREAD_Y = NARROW ? 3.2 : BOUNDS * 0.6;
const CURSOR_RADIUS = 1.6;
const CURSOR_PULL = 0.012;

/** Deterministic pseudo-random in [0, 1): same layout each visit, and keeps render pure. */
const rand = (n: number) => {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

type Sim = {
  positions: Float32Array;
  velocities: Float32Array;
  linePositions: Float32Array;
};

function createSim(): Sim {
  const positions = new Float32Array(COUNT * 3);
  const velocities = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    positions[i * 3] = (rand(i * 5) - 0.5) * SPREAD_X * 2;
    positions[i * 3 + 1] = (rand(i * 5 + 1) - 0.5) * SPREAD_Y * 2;
    positions[i * 3 + 2] = (rand(i * 5 + 2) - 0.5) * 1.2;
    velocities[i * 3] = (rand(i * 5 + 3) - 0.5) * 0.004;
    velocities[i * 3 + 1] = (rand(i * 5 + 4) - 0.5) * 0.004;
  }
  return { positions, velocities, linePositions: new Float32Array(COUNT * COUNT * 3 * 2) };
}

/** Colours come from the design tokens (CSS custom properties), not literals. */
function tokenColor(name: string): THREE.Color {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return new THREE.Color(raw || "white");
}

function Network() {
  const { pointer, viewport } = useThree();
  const nodeMesh = useRef<THREE.InstancedMesh>(null);
  const nodeMat = useRef<THREE.MeshBasicMaterial>(null);
  const lineMat = useRef<THREE.LineBasicMaterial>(null);
  const sim = useRef<Sim | null>(null);
  const [geometry] = useState(() => new THREE.BufferGeometry());
  const [dummy] = useState(() => new THREE.Object3D());

  useFrame(() => {
    if (!sim.current) {
      const s = createSim();
      sim.current = s;
      geometry.setAttribute("position", new THREE.BufferAttribute(s.linePositions, 3));
      if (nodeMat.current) nodeMat.current.color.copy(tokenColor("--color-teal-300"));
      if (lineMat.current) lineMat.current.color.copy(tokenColor("--color-teal-600"));
    }
    const { positions, velocities, linePositions } = sim.current;

    const cursorX = pointer.x * viewport.width * 0.5;
    const cursorY = pointer.y * viewport.height * 0.5;

    for (let i = 0; i < COUNT; i++) {
      const ix = i * 3;
      const dx = cursorX - positions[ix]!;
      const dy = cursorY - positions[ix + 1]!;
      if (dx * dx + dy * dy < CURSOR_RADIUS * CURSOR_RADIUS) {
        positions[ix] = positions[ix]! + dx * CURSOR_PULL;
        positions[ix + 1] = positions[ix + 1]! + dy * CURSOR_PULL;
      }
      positions[ix] = positions[ix]! + velocities[ix]!;
      positions[ix + 1] = positions[ix + 1]! + velocities[ix + 1]!;
      if (Math.abs(positions[ix]!) > SPREAD_X) velocities[ix] = -velocities[ix]!;
      if (Math.abs(positions[ix + 1]!) > SPREAD_Y) velocities[ix + 1] = -velocities[ix + 1]!;

      dummy.position.set(positions[ix]!, positions[ix + 1]!, positions[ix + 2]!);
      dummy.updateMatrix();
      nodeMesh.current?.setMatrixAt(i, dummy.matrix);
    }
    if (nodeMesh.current) nodeMesh.current.instanceMatrix.needsUpdate = true;

    // Links between nodes closer than LINK_DISTANCE.
    let seg = 0;
    for (let i = 0; i < COUNT; i++) {
      for (let j = i + 1; j < COUNT; j++) {
        const ax = positions[i * 3]!, ay = positions[i * 3 + 1]!;
        const bx = positions[j * 3]!, by = positions[j * 3 + 1]!;
        if ((ax - bx) ** 2 + (ay - by) ** 2 > LINK_DISTANCE * LINK_DISTANCE) continue;
        const o = seg * 6;
        linePositions[o] = ax; linePositions[o + 1] = ay; linePositions[o + 2] = positions[i * 3 + 2]!;
        linePositions[o + 3] = bx; linePositions[o + 4] = by; linePositions[o + 5] = positions[j * 3 + 2]!;
        seg++;
      }
    }
    geometry.setDrawRange(0, seg * 2);
    const attr = geometry.getAttribute("position") as THREE.BufferAttribute | undefined;
    if (attr) attr.needsUpdate = true;
  });

  return (
    <>
      <instancedMesh ref={nodeMesh} args={[undefined, undefined, COUNT]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshBasicMaterial ref={nodeMat} transparent opacity={0.9} />
      </instancedMesh>
      <lineSegments geometry={geometry}>
        <lineBasicMaterial ref={lineMat} transparent opacity={0.35} />
      </lineSegments>
    </>
  );
}

function subscribeVisibility(cb: () => void) {
  document.addEventListener("visibilitychange", cb);
  return () => document.removeEventListener("visibilitychange", cb);
}

/** Interactive node network. Mounted only with WebGL2 and no reduced-motion preference (lighter on phones). */
export default function NetworkScene() {
  const visible = useSyncExternalStore(subscribeVisibility, () => !document.hidden, () => true);
  return (
    <Canvas
      frameloop={visible ? "always" : "never"}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 50 }}
      gl={{ antialias: false, powerPreference: "low-power" }}
      className="net-fade absolute inset-0"
      aria-hidden="true"
    >
      <Network />
    </Canvas>
  );
}
