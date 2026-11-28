"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Group } from "three";

function CodeCube() {
  const group = useRef<Group>(null);

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.28;
      // Subtle mouse parallax
      const { x, y } = state.pointer;
      group.current.rotation.x += (y * 0.35 - group.current.rotation.x) * 0.05;
      group.current.position.x += (x * 0.25 - group.current.position.x) * 0.05;
    }
  });

  return (
    <group ref={group}>
      {/* Outer glowing wireframe cube */}
      <mesh>
        <boxGeometry args={[2.1, 2.1, 2.1]} />
        <meshBasicMaterial color="#FF5C00" wireframe transparent opacity={0.9} />
      </mesh>

      {/* Inner solid dark shell */}
      <mesh scale={0.97}>
        <boxGeometry args={[2.1, 2.1, 2.1]} />
        <meshStandardMaterial
          color="#0A0A0A"
          metalness={0.85}
          roughness={0.25}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Glowing core */}
      <mesh>
        <icosahedronGeometry args={[0.55, 1]} />
        <meshBasicMaterial color="#FF5C00" wireframe />
      </mesh>
      <mesh scale={0.34}>
        <icosahedronGeometry args={[0.55, 1]} />
        <meshBasicMaterial color="#FFB27A" />
      </mesh>

      {/* Orbiting nodes */}
      <OrbitNode radius={1.75} speed={0.9} offset={0} size={0.11} color="#FF5C00" />
      <OrbitNode radius={1.75} speed={0.9} offset={2.1} size={0.08} color="#FFFFFF" />
      <OrbitNode radius={1.75} speed={0.9} offset={4.2} size={0.09} color="#FF5C00" />

      {/* Floating accent tetras */}
      <mesh position={[1.5, 1.35, 0.6]} rotation={[0.6, 0.4, 0]}>
        <tetrahedronGeometry args={[0.16]} />
        <meshBasicMaterial color="#FFFFFF" wireframe transparent opacity={0.7} />
      </mesh>
      <mesh position={[-1.6, -1.2, 0.4]} rotation={[0.2, 1.1, 0.5]}>
        <octahedronGeometry args={[0.13]} />
        <meshBasicMaterial color="#FF5C00" wireframe />
      </mesh>
    </group>
  );
}

function OrbitNode({
  radius,
  speed,
  offset,
  size,
  color,
}: {
  radius: number;
  speed: number;
  offset: number;
  size: number;
  color: string;
}) {
  const ref = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime * speed + offset;
    ref.current.position.set(
      Math.cos(t) * radius,
      Math.sin(t * 0.7) * 0.9,
      Math.sin(t) * radius,
    );
  });
  return (
    <group ref={ref}>
      <mesh>
        <sphereGeometry args={[size, 12, 12]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  );
}

export default function HeroCube() {
  return (
    <div className="relative h-full w-full">
      {/* CSS glow behind canvas */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255,92,0,0.32), rgba(255,45,0,0.10) 45%, transparent 70%)",
        }}
      />
      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.7} />
          <pointLight position={[4, 3, 5]} intensity={40} color="#FF5C00" />
          <pointLight position={[-4, -2, -3]} intensity={18} color="#FF2D00" />
          <Float speed={2.2} rotationIntensity={0.4} floatIntensity={0.8}>
            <CodeCube />
          </Float>
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.6}
            rotateSpeed={0.5}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
