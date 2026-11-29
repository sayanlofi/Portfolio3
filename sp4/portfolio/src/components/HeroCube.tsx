
"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

const ORANGE = "#FF5C00";
const LIGHT = "#FFB27A";
const DARK = "#0A0A0A";

function Developer() {
  const leftHand = useRef<THREE.Group>(null);
  const rightHand = useRef<THREE.Group>(null);
  const leftWave = useRef<THREE.Group>(null);
  const rightWave = useRef<THREE.Group>(null);
  const screen = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    // Typing animation
    if (leftHand.current) {
      leftHand.current.rotation.x = Math.sin(t * 12) * 0.12;
      leftHand.current.position.y =
        -0.12 + Math.abs(Math.sin(t * 12)) * 0.035;
    }

    if (rightHand.current) {
      rightHand.current.rotation.x = Math.sin(t * 12 + 1) * 0.12;
      rightHand.current.position.y =
        -0.12 + Math.abs(Math.sin(t * 12 + 1)) * 0.035;
    }

    // Music waves expanding and fading
    [leftWave, rightWave].forEach((wave, i) => {
      if (!wave.current) return;

      const phase = (t * 0.65 + i * 0.5) % 1;
      const scale = 0.7 + phase * 0.8;

      wave.current.scale.setScalar(scale);
      wave.current.visible = true;

      wave.current.children.forEach((child) => {
        const mesh = child as THREE.Mesh;
        const material = mesh.material as THREE.MeshBasicMaterial;
        material.opacity = (1 - phase) * 0.8;
      });
    });

    // Laptop screen breathing glow
    if (screen.current) {
      const mat = screen.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.6 + Math.sin(t * 2) * 0.15;
    }
  });

  return (
    <group position={[0, -0.5, 0]}>

      {/* BODY / HOODIE */}
      <mesh position={[0, 0.65, 0]}>
        <capsuleGeometry args={[0.43, 0.65, 8, 16]} />
        <meshStandardMaterial color={ORANGE} roughness={0.8} />
      </mesh>

      {/* Hoodie front */}
      <mesh position={[0, 0.67, 0.39]}>
        <boxGeometry args={[0.48, 0.48, 0.035]} />
        <meshStandardMaterial color="#202020" />
      </mesh>

      {/* HEAD */}
      <mesh position={[0, 1.65, 0]}>
        <sphereGeometry args={[0.43, 32, 32]} />
        <meshStandardMaterial color="#C98F70" roughness={0.85} />
      </mesh>

      {/* HAIR */}
      <mesh position={[0, 1.91, -0.02]}>
        <sphereGeometry args={[0.44, 24, 16, 0, Math.PI * 2, 0, 1.8]} />
        <meshStandardMaterial color="#151515" roughness={0.9} />
      </mesh>

      {/* Hair fringe */}
      <mesh position={[0, 1.92, 0.3]} rotation={[0.15, 0, -0.1]}>
        <sphereGeometry args={[0.3, 16, 12]} />
        <meshStandardMaterial color="#151515" />
      </mesh>

      {/* FACE DETAILS */}
      {[-0.15, 0.15].map((x) => (
        <mesh key={x} position={[x, 1.66, 0.385]}>
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshBasicMaterial color="#171717" />
        </mesh>
      ))}

      {/* HEADPHONES BAND */}
      <mesh
        position={[0, 1.86, -0.02]}
        rotation={[0, 0, 0]}
      >
        <torusGeometry args={[0.47, 0.055, 12, 48, Math.PI]} />
        <meshStandardMaterial
          color={ORANGE}
          emissive={ORANGE}
          emissiveIntensity={1.2}
        />
      </mesh>

      {/* HEADPHONE CUPS */}
      {[-0.46, 0.46].map((x) => (
        <group key={x} position={[x, 1.65, 0]}>
          <mesh>
            <boxGeometry args={[0.17, 0.36, 0.2]} />
            <meshStandardMaterial
              color="#171717"
              metalness={0.6}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[0, 0, 0.11]}>
            <boxGeometry args={[0.12, 0.24, 0.035]} />
            <meshBasicMaterial color={ORANGE} />
          </mesh>
        </group>
      ))}

      {/* LEFT ARM */}
      <mesh
        position={[-0.42, 0.55, 0.25]}
        rotation={[0, 0, -0.85]}
      >
        <capsuleGeometry args={[0.105, 0.53, 6, 12]} />
        <meshStandardMaterial color={ORANGE} />
      </mesh>

      {/* RIGHT ARM */}
      <mesh
        position={[0.42, 0.55, 0.25]}
        rotation={[0, 0, 0.85]}
      >
        <capsuleGeometry args={[0.105, 0.53, 6, 12]} />
        <meshStandardMaterial color={ORANGE} />
      </mesh>

      {/* DESK */}
      <mesh position={[0, -0.13, 0.35]}>
        <boxGeometry args={[2.8, 0.12, 1.1]} />
        <meshStandardMaterial color="#242424" metalness={0.5} />
      </mesh>

      {/* LAPTOP BASE */}
      <mesh position={[0, 0.02, 0.17]} rotation={[0.08, 0, 0]}>
        <boxGeometry args={[1.05, 0.055, 0.72]} />
        <meshStandardMaterial color="#333333" metalness={0.8} />
      </mesh>

      {/* LAPTOP KEYBOARD */}
      <mesh position={[0, 0.054, 0.18]}>
        <boxGeometry args={[0.84, 0.008, 0.48]} />
        <meshBasicMaterial color={ORANGE} />
      </mesh>

      {/* KEYBOARD GLOW */}
      {Array.from({ length: 4 }).map((_, i) => (
        <mesh
          key={i}
          position={[0, 0.06, 0.02 + i * 0.1]}
        >
          <boxGeometry args={[0.72, 0.008, 0.009]} />
          <meshBasicMaterial color={LIGHT} />
        </mesh>
      ))}

      {/* LAPTOP SCREEN */}
      <group position={[0, 0.39, -0.2]} rotation={[-0.18, 0, 0]}>
        <mesh>
          <boxGeometry args={[1.05, 0.68, 0.055]} />
          <meshStandardMaterial color="#171717" metalness={0.8} />
        </mesh>

        <mesh
          ref={screen}
          position={[0, 0, 0.03]}
        >
          <planeGeometry args={[0.96, 0.59]} />
          <meshStandardMaterial
            color="#101010"
            emissive={ORANGE}
            emissiveIntensity={0.6}
          />
        </mesh>

        {/* Code lines */}
        {Array.from({ length: 6 }).map((_, i) => (
          <mesh
            key={i}
            position={[-0.24 + (i % 2) * 0.12, 0.2 - i * 0.065, 0.035]}
          >
            <boxGeometry args={[0.3 + (i % 3) * 0.08, 0.012, 0.003]} />
            <meshBasicMaterial
              color={i % 2 === 0 ? LIGHT : ORANGE}
            />
          </mesh>
        ))}
      </group>

      {/* ANIMATED HANDS */}
      <group ref={leftHand} position={[-0.27, 0.13, 0.36]}>
        <mesh>
          <sphereGeometry args={[0.095, 16, 16]} />
          <meshStandardMaterial color="#C98F70" />
        </mesh>
      </group>

      <group ref={rightHand} position={[0.27, 0.13, 0.36]}>
        <mesh>
          <sphereGeometry args={[0.095, 16, 16]} />
          <meshStandardMaterial color="#C98F70" />
        </mesh>
      </group>

      {/* MUSIC WAVES */}
      {[-1, 1].map((side) => (
        <group
          key={side}
          position={[side * 0.58, 1.68, 0]}
        >
          <group ref={side === -1 ? leftWave : rightWave}>
            {[0, 1, 2].map((i) => (
              <mesh
                key={i}
                rotation={[0, side * 0.35, 0]}
              >
                <torusGeometry
                  args={[0.2 + i * 0.13, 0.012, 8, 40, Math.PI]}
                />
                <meshBasicMaterial
                  color={ORANGE}
                  transparent
                  opacity={0.8}
                  depthWrite={false}
                />
              </mesh>
            ))}
          </group>
        </group>
      ))}

      {/* FLOATING MUSIC NOTES */}
      {[-1, 1].map((side) => (
        <Float
          key={side}
          speed={2}
          floatIntensity={0.3}
          rotationIntensity={0.2}
        >
          <mesh position={[side * 1.05, 2.25, 0]}>
            <octahedronGeometry args={[0.07]} />
            <meshBasicMaterial color={LIGHT} />
          </mesh>
        </Float>
      ))}

    </group>
  );
}

// Ambient particles
function Particles() {
  const particles = useRef<THREE.Points>(null);

  const positions = new Float32Array(
    Array.from({ length: 90 }, () => (Math.random() - 0.5) * 5)
  );

  useFrame((state) => {
    if (particles.current) {
      particles.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.15) * 0.08;
    }
  });

  return (
    <points ref={particles}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color={ORANGE}
        size={0.018}
        transparent
        opacity={0.55}
      />
    </points>
  );
}

export default function DeveloperBoy() {
  return (
    <div className="relative h-full w-full">
      {/* Orange ambient background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 55%, rgba(255,92,0,0.23), rgba(255,45,0,0.07) 45%, transparent 75%)",
        }}
      />

      <Canvas
        camera={{ position: [0, 1.2, 6], fov: 42 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={1.2} />

          <pointLight
            position={[3, 4, 4]}
            intensity={35}
            color={ORANGE}
          />

          <pointLight
            position={[-3, 2, -3]}
            intensity={20}
            color={LIGHT}
          />

          <spotLight
            position={[0, 5, 5]}
            intensity={25}
            color="#FFFFFF"
          />

          <Developer />
          <Particles />
        </Suspense>
      </Canvas>
    </div>
  );
}
