"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function OrbitalCore({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  const nodePositions = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i < 14; i++) {
      const phi = Math.acos(-1 + (2 * i) / 14);
      const theta = Math.sqrt(14 * Math.PI) * phi;
      const r = 2.05;
      pts.push([
        r * Math.cos(theta) * Math.sin(phi),
        r * Math.sin(theta) * Math.sin(phi),
        r * Math.cos(phi),
      ]);
    }
    return pts;
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.16;
      groupRef.current.rotation.x += (mouse.current.y * 0.25 - groupRef.current.rotation.x) * 0.04;
      groupRef.current.rotation.z += (-mouse.current.x * 0.2 - groupRef.current.rotation.z) * 0.04;
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.22;
    if (ring2Ref.current) ring2Ref.current.rotation.x -= delta * 0.18;
  });

  return (
    <group ref={groupRef}>
      {/* Core Wireframe Polyhedron */}
      <mesh>
        <icosahedronGeometry args={[1.45, 1]} />
        <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.42} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.92, 0]} />
        <meshStandardMaterial
          color="#0b5cab"
          emissive="#0b5cab"
          emissiveIntensity={0.45}
          roughness={0.3}
          metalness={0.7}
          transparent
          opacity={0.78}
        />
      </mesh>

      {/* Orbital Rings */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[2.05, 0.015, 12, 96]} />
        <meshBasicMaterial color="#75b9f3" transparent opacity={0.55} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[-Math.PI / 4, 0.6, 0.3]}>
        <torusGeometry args={[2.38, 0.01, 12, 96]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.32} />
      </mesh>

      {/* Ecosystem Nodes */}
      {nodePositions.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[0.05, 10, 10]} />
          <meshBasicMaterial color={idx % 2 === 0 ? "#38bdf8" : "#dbeafe"} />
        </mesh>
      ))}
    </group>
  );
}

function StaticFallbackSvg() {
  return (
    <svg
      viewBox="0 0 400 400"
      className="w-full h-full max-w-[420px] mx-auto opacity-90"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="jxGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#071b33" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" r="180" fill="url(#jxGlow)" />
      <circle cx="200" cy="200" r="145" fill="none" stroke="#38bdf8" strokeOpacity="0.35" strokeDasharray="6 6" />
      <ellipse cx="200" cy="200" rx="165" ry="62" transform="rotate(-24 200 200)" fill="none" stroke="#75b9f3" strokeOpacity="0.5" />
      <ellipse cx="200" cy="200" rx="165" ry="62" transform="rotate(28 200 200)" fill="none" stroke="#38bdf8" strokeOpacity="0.35" />
      <polygon points="200,88 297,144 297,256 200,312 103,256 103,144" fill="#0b5cab" fillOpacity="0.22" stroke="#38bdf8" strokeWidth="1.5" />
      <circle cx="200" cy="88" r="5" fill="#38bdf8" />
      <circle cx="297" cy="256" r="5" fill="#dbeafe" />
      <circle cx="103" cy="256" r="5" fill="#38bdf8" />
    </svg>
  );
}

export function HeroEcosystem3D() {
  const [canRenderWebGL, setCanRenderWebGL] = useState(false);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isSmallScreen = window.innerWidth < 768;
    if (prefersReduced || isSmallScreen) return;

    const id = requestAnimationFrame(() => {
      try {
        const canvas = document.createElement("canvas");
        const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
        if (gl) setCanRenderWebGL(true);
      } catch {
        setCanRenderWebGL(false);
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouse.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  if (!canRenderWebGL) {
    return (
      <div className="relative w-full h-[280px] sm:h-[340px] lg:h-[440px] flex items-center justify-center">
        <StaticFallbackSvg />
      </div>
    );
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      className="relative w-full h-[320px] sm:h-[380px] lg:h-[460px] cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D Junoxen digital ecosystem"
    >
      <Suspense fallback={<StaticFallbackSvg />}>
        <Canvas camera={{ position: [0, 0, 5.4], fov: 44 }} dpr={[1, 1.75]}>
          <ambientLight intensity={0.7} />
          <pointLight position={[6, 6, 6]} intensity={1.8} color="#38bdf8" />
          <pointLight position={[-6, -4, 4]} intensity={1.1} color="#0b5cab" />
          <OrbitalCore mouse={mouse} />
        </Canvas>
      </Suspense>
    </div>
  );
}
