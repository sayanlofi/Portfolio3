"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Vector3, CanvasTexture, SRGBColorSpace, AdditiveBlending } from "three";

/* ── YOUR PALETTE (remembered) ─────────────────────────────── */
const C = {
  orange: "#FF5C00",
  deep:   "#FF2D00",
  light:  "#FFB27A",
  dark:   "#0A0A0A",
  white:  "#FFFFFF",
};

/* ── Typing / beat math ────────────────────────────────────── */
const tap = (t: number, seed: number) =>
  Math.max(0, Math.sin(t * 11 + seed) * Math.sin(t * 4.3 + seed * 2));

/* ── Helper: a cylinder limb between two points ────────────── */
function Limb({ from, to, r, color }: {
  from: [number, number, number]; to: [number, number, number];
  r: number; color: string;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const a = new Vector3(...from), b = new Vector3(...to);
  const dir = new Vector3().subVectors(b, a);
  const len = dir.length();
  return (
    <mesh ref={ref}
      position={a.clone().addScaledVector(dir, 0.5)}
      quaternion={new THREE.Quaternion().setFromUnitVectors(new Vector3(0,1,0), dir.normalize())}
      scale={[1, len, 1]}>
      <cylinderGeometry args={[r, r, 1, 10]} />
      <meshStandardMaterial color={color} roughness={0.6} />
    </mesh>
  );
}

/* ── Head + headphones + eyes ──────────────────────────────── */
function Head({ motion }: { motion: boolean }) {
  const g = useRef<THREE.Group>(null);
  const eyes = useRef<THREE.Mesh[]>([]);
  const led = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (!motion || !g.current) return;
    const beat = t * Math.PI * 2 * 1.9;            // ~114 bpm head bob
    g.current.position.y = 1.62 + Math.sin(beat) * 0.012;
    g.current.rotation.z = Math.sin(beat) * 0.03;
    const blink = t % 3.4 < 0.12 ? 0.1 : 1;
    eyes.current.forEach((e) => e && (e.scale.y = blink));
    if (led.current)
      (led.current.material as THREE.MeshBasicMaterial).opacity =
        0.5 + Math.abs(Math.sin(t * 3)) * 0.5;
  });

  return (
    <group ref={g} position={[0, 1.62, 0]}>
      {/* head */}
      <mesh><sphereGeometry args={[0.3, 24, 24]} />
        <meshStandardMaterial color={C.light} roughness={0.7} /></mesh>
      {/* hair */}
      <mesh position={[0, 0.1, -0.04]} scale={[1.05, 0.75, 1.05]}>
        <sphereGeometry args={[0.3, 20, 20]} />
        <meshStandardMaterial color={C.dark} roughness={0.9} /></mesh>
      {/* eyes */}
      {[-0.1, 0.1].map((x, i) => (
        <mesh key={x} position={[x, 0.02, 0.27]}
          ref={(el) => { if (el) eyes.current[i] = el; }}>
          <sphereGeometry args={[0.035, 10, 10]} />
          <meshBasicMaterial color={C.dark} /></mesh>
      ))}
      {/* headphone band (arc over the top) */}
      <mesh rotation={[0, 0, 0]}>
        <torusGeometry args={[0.34, 0.035, 10, 40, Math.PI]} />
        <meshStandardMaterial color={C.dark} roughness={0.4} metalness={0.3} /></mesh>
      {/* cups + pulsing LED */}
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.33, -0.02, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.1, 0.1, 0.12, 20]} />
            <meshStandardMaterial color={C.dark} roughness={0.35} metalness={0.4} /></mesh>
          <mesh position={[s * 0.07, 0, 0]} rotation={[0, 0, Math.PI / 2]} ref={s === 1 ? led : undefined}>
            <cylinderGeometry args={[0.03, 0.03, 0.005, 12]} />
            <meshBasicMaterial color={C.orange} transparent opacity={0.8} /></mesh>
        </group>
      ))}
    </group>
  );
}

/* ── Music signal rings + floating notes, emitted from cups ─ */
function MusicRings({ side }: { side: 1 | -1 }) {
  const refs = useRef<THREE.Mesh[]>([]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    refs.current.forEach((m, i) => {
      if (!m) return;
      const p = (t * 0.45 + i / 4) % 1;            // staggered waves
      const s = 0.3 + p * 1.6;
      m.scale.set(s, s, s);
      (m.material as THREE.MeshBasicMaterial).opacity = (1 - p) * 0.55;
    });
  });
  return (
    <group position={[side * 0.36, 1.6, 0]} rotation={[0, (side * Math.PI) / 2, 0]}>
      {[0,1,2,3].map((i) => (
        <mesh key={i} ref={(el) => { if (el) refs.current[i] = el; }}>
          <torusGeometry args={[0.5, 0.012, 8, 48]} />
          <meshBasicMaterial color={i % 2 ? C.light : C.orange}
            transparent opacity={0.5} depthWrite={false} /></mesh>
      ))}
    </group>
  );
}

function Note({ side, offset }: { side: 1 | -1; offset: number }) {
  const g = useRef<THREE.Group>(null);
  const mats = useRef<THREE.MeshBasicMaterial[]>([]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const p = (t * 0.3 + offset) % 1;
    if (!g.current) return;
    g.current.position.set(
      side * (0.45 + Math.sin(p * 6 + offset * 9) * 0.1),
      1.75 + p * 1.1, p * 0.2);
    g.current.scale.setScalar(0.8 + p * 0.4);
    mats.current.forEach((m) => m && (m.opacity = (1 - p) * 0.8));
  });
  return (
    <group ref={g}>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.05, 10, 10]} />
        <meshBasicMaterial ref={(r) => { if (r) mats.current[0] = r; }}
          color={C.orange} transparent /></mesh>
      <mesh position={[0.045, 0.1, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 0.2, 6]} />
        <meshBasicMaterial ref={(r) => { if (r) mats.current[1] = r; }}
          color={C.orange} transparent /></mesh>
      <mesh position={[0.085, 0.17, 0]}>
        <boxGeometry args={[0.07, 0.04, 0.01]} />
        <meshBasicMaterial ref={(r) => { if (r) mats.current[2] = r; }}
          color={C.light} transparent /></mesh>
    </group>
  );
}

/* ── Equalizer above the head ──────────────────────────────── */
function Equalizer() {
  const bars = useRef<THREE.Mesh[]>([]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    bars.current.forEach((b, i) => {
      if (!b) return;
      const v = Math.abs(Math.sin(t * (2 + i * 0.6) + i * 1.7)) *
                (0.5 + 0.5 * Math.sin(t * 0.9 + i));
      b.scale.y = 0.12 + v * 0.5;
      b.position.y = b.scale.y / 2;
    });
  });
  return (
    <group position={[0, 2.15, 0]}>
      {[0,1,2,3,4].map((i) => (
        <mesh key={i} position={[(i - 2) * 0.11, 0, 0]}
          ref={(el) => { if (el) bars.current[i] = el; }}>
          <boxGeometry args={[0.06, 1, 0.06]} />
          <meshBasicMaterial color={i === 2 ? C.light : C.orange} /></mesh>
      ))}
    </group>
  );
}

/* ── Typing arms + hands + wiggling fingers ────────────────── */
function Arms() {
  const L = useRef<THREE.Group>(null), R = useRef<THREE.Group>(null);
  const fingers = useRef<THREE.Mesh[]>([]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (L.current) {
      L.current.position.y = 0.82 - tap(t, 0.5) * 0.05;
      L.current.position.x = -0.26 + Math.sin(t * 7) * 0.008;
    }
    if (R.current) {
      R.current.position.y = 0.82 - tap(t, 2.1) * 0.05;
      R.current.position.x = 0.26 + Math.sin(t * 6.3) * 0.008;
    }
    fingers.current.forEach((f, i) => {
      if (f) f.position.y = 0.02 - tap(t, i * 1.3 + 0.7) * 0.03;
    });
  });
  const Hand = ({ x, ref }: any) => (
    <group ref={ref} position={[x, 0.82, 0.62]}>
      <RoundedBox args={[0.16, 0.06, 0.2]} radius={0.025}>
        <meshStandardMaterial color={C.light} roughness={0.7} /></RoundedBox>
      {[-0.06, -0.02, 0.02, 0.06].map((fx, i) => (
        <mesh key={fx} position={[fx, 0.02, 0.11]}
          ref={(el) => { if (el) fingers.current.push(el); }}>
          <boxGeometry args={[0.028, 0.02, 0.08]} />
          <meshStandardMaterial color={C.light} roughness={0.7} /></mesh>
      ))}
    </group>
  );
  return (
    <group>
      <Limb from={[-0.42, 1.18, 0.05]} to={[-0.5, 0.95, 0.4]} r={0.07} color={C.orange} />
      <Limb from={[-0.5, 0.95, 0.4]}  to={[-0.26, 0.85, 0.6]} r={0.06} color={C.orange} />
      <Limb from={[0.42, 1.18, 0.05]} to={[0.5, 0.95, 0.4]}   r={0.07} color={C.orange} />
      <Limb from={[0.5, 0.95, 0.4]}   to={[0.26, 0.85, 0.6]}  r={0.06} color={C.orange} />
      <Hand x={-0.26} ref={L} />
      <Hand x={0.26} ref={R} />
    </group>
  );
}

/* ── Torso + hoodie + breathing ────────────────────────────── */
function Torso() {
  const g = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (g.current)
      g.current.scale.y = 1 + Math.sin(clock.elapsedTime * 1.1) * 0.015;
  });
  return (
    <group>
      <mesh ref={g} position={[0, 0.85, 0]}>
        <capsuleGeometry args={[0.3, 0.45, 4, 12]} />
        <meshStandardMaterial color={C.orange} roughness={0.75} /></mesh>
      {/* hood behind head */}
      <mesh position={[0, 1.28, -0.18]} scale={[1.1, 0.8, 0.7]}>
        <sphereGeometry args={[0.26, 16, 16]} />
        <meshStandardMaterial color={C.deep} roughness={0.8} /></mesh>
      {/* pocket line */}
      <mesh position={[0, 0.62, 0.29]}>
        <boxGeometry args={[0.34, 0.02, 0.01]} />
        <meshBasicMaterial color={C.dark} /></mesh>
    </group>
  );
}

/* ── Laptop (back of lid visible → glowing CodeCube logo) ──── */
function Laptop() {
  return (
    <group position={[0, 0.68, 0.55]}>
      <RoundedBox args={[1.1, 0.05, 0.75]} radius={0.02}>
        <meshStandardMaterial color={C.dark} roughness={0.4} metalness={0.5} /></RoundedBox>
      {/* keyboard glow strip */}
      <mesh position={[0, 0.03, 0.1]}>
        <boxGeometry args={[0.9, 0.005, 0.3]} />
        <meshBasicMaterial color={C.orange} transparent opacity={0.35} /></mesh>
      {/* lid */}
      <group position={[0, 0.02, -0.36]} rotation={[-0.35, 0, 0]}>
        <RoundedBox args={[1.1, 0.72, 0.03]} radius={0.015} position={[0, 0.36, 0]}>
          <meshStandardMaterial color={C.dark} roughness={0.35} metalness={0.6} /></RoundedBox>
        {/* logo — a nod to your cube */}
        <mesh position={[0, 0.36, 0.025]}>
          <icosahedronGeometry args={[0.1, 0]} />
          <meshBasicMaterial color={C.orange} wireframe /></mesh>
      </group>
    </group>
  );
}

/* ── Holographic code panel (the "typing" content) ─────────── */
function CodePanel() {
  const tex = useMemo(() => {
    const cv = document.createElement("canvas");
    cv.width = 512; cv.height = 320;
    const ctx = cv.getContext("2d")!;
    const lines: { t: string; c: string }[][] = Array.from({ length: 14 }, () => {
      const n = 2 + Math.floor(Math.random() * 4);
      return Array.from({ length: n }, () => ({
        t: (["const ","function ","return ","await ","let ","if ","export "]
            [Math.floor(Math.random() * 7)] +
            ["cube","beat","signal","render","loop","wave","pulse","node"]
            [Math.floor(Math.random() * 8)] + "();").slice(0, 22),
        c: Math.random() > 0.5 ? C.orange : Math.random() > 0.4 ? C.light : C.white,
      }));
    });
    const texture = new CanvasTexture(cv);
    texture.colorSpace = SRGBColorSpace;
    let scroll = 0, acc = 0;
    const draw = (dt: number, t: number) => {
      scroll += dt * 14; acc += dt;
      if (acc < 0.08) return texture;               // throttle redraw
      acc = 0;
      ctx.fillStyle = C.dark; ctx.fillRect(0, 0, 512, 320);
      ctx.font = "16px monospace";
      lines.forEach((segs, i) => {
        let x = 16;
        const y = ((i * 22 - scroll) % (14 * 22) + 14 * 22) % (14 * 22);
        segs.forEach((s) => { ctx.fillStyle = s.c; ctx.fillText(s.t, x, y); x += ctx.measureText(s.t).width + 6; });
      });
      if (Math.floor(t * 2) % 2 === 0) {            // blinking cursor
        ctx.fillStyle = C.orange; ctx.fillRect(16, 290, 8, 14);
      }
      texture.needsUpdate = true;
      return texture;
    };
    return { texture, draw };
  }, []);

  const glow = useRef<THREE.Mesh>(null);
  useFrame(({ clock }, dt) => {
    tex.draw(dt, clock.elapsedTime);
    if (glow.current)
      (glow.current.material as THREE.MeshBasicMaterial).opacity =
        0.12 + Math.sin(clock.elapsedTime * 3) * 0.04;
  });

  return (
    <group position={[0, 1.15, 0.95]} rotation={[-0.18, 0, 0]}>
      <mesh ref={glow} position={[0, 0, -0.02]}>
        <planeGeometry args={[1.5, 1.0]} />
        <meshBasicMaterial color={C.orange} transparent opacity={0.15}
          blending={AdditiveBlending} depthWrite={false} /></mesh>
      <mesh>
        <planeGeometry args={[1.3, 0.85]} />
        <meshBasicMaterial map={tex.texture} transparent opacity={0.92} /></mesh>
      {/* frame */}
      {[[0, 0.44, 1.34, 0.012], [0, -0.44, 1.34, 0.012],
        [-0.66, 0, 0.012, 0.9], [0.66, 0, 0.012, 0.9]].map((f, i) => (
        <mesh key={i} position={[f[0], f[1], 0.001]}>
          <planeGeometry args={[f[2], f[3]]} />
          <meshBasicMaterial color={C.orange} transparent opacity={0.6} /></mesh>
      ))}
    </group>
  );
}

/* ── Coffee mug + steam ────────────────────────────────────── */
function Mug() {
  const steam = useRef<THREE.Mesh[]>([]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    steam.current.forEach((s, i) => {
      if (!s) return;
      const p = (t * 0.4 + i / 4) % 1;
      s.position.y = 0.12 + p * 0.35;
      s.position.x = Math.sin(p * 8 + i) * 0.03;
      (s.material as THREE.MeshBasicMaterial).opacity = (1 - p) * 0.35;
    });
  });
  return (
    <group position={[0.95, 0.72, 0.5]}>
      <mesh><cylinderGeometry args={[0.07, 0.06, 0.14, 16]} />
        <meshStandardMaterial color={C.dark} roughness={0.4} /></mesh>
      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.071, 0.071, 0.03, 16]} />
        <meshBasicMaterial color={C.orange} /></mesh>
      <mesh position={[0.08, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.04, 0.012, 8, 16, Math.PI]} />
        <meshStandardMaterial color={C.dark} /></mesh>
      {[0,1,2,3].map((i) => (
        <mesh key={i} ref={(el) => { if (el) steam.current[i] = el; }}>
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshBasicMaterial color={C.light} transparent opacity={0.3} depthWrite={false} /></mesh>
      ))}
    </group>
  );
}

/* ── Drifting particles ────────────────────────────────────── */
function Particles({ motion }: { motion: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const N = 70;
  const pos = useMemo(() => {
    const a = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      a[i*3]   = (Math.random() - 0.5) * 6;
      a[i*3+1] = Math.random() * 3.5;
      a[i*3+2] = (Math.random() - 0.5) * 3;
    }
    return a;
  }, []);
  useFrame((_, dt) => {
    if (!motion || !ref.current) return;
    const arr = ref.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < N; i++) {
      arr[i*3+1] += dt * 0.12;
      if (arr[i*3+1] > 3.5) arr[i*3+1] = -0.5;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[pos, 3]} /></bufferGeometry>
      <pointsMaterial size={0.025} color={C.orange} transparent opacity={0.45}
        sizeAttenuation depthWrite={false} blending={AdditiveBlending} />
    </points>
  );
}

/* ── The boy assembly ──────────────────────────────────────── */
function Boy({ motion }: { motion: boolean }) {
  return (
    <group>
      <Torso />
      <Head motion={motion} />
      <Arms />
      <MusicRings side={1} />
      <MusicRings side={-1} />
      <Note side={1} offset={0} />
      <Note side={1} offset={0.5} />
      <Note side={-1} offset={0.25} />
      <Note side={-1} offset={0.75} />
      <Equalizer />
    </group>
  );
}

/* ── Desk + screen light flicker ───────────────────────────── */
function Desk() {
  const light = useRef<THREE.PointLight>(null);
  useFrame(({ clock }) => {
    if (light.current)
      light.current.intensity = 7 + Math.sin(clock.elapsedTime * 23) * 0.9 +
        tap(clock.elapsedTime, 1) * 2;             // flickers with typing
  });
  return (
    <group>
      <mesh position={[0, 0.6, 0.3]}>
        <boxGeometry args={[3, 0.08, 1.3]} />
        <meshStandardMaterial color={C.dark} roughness={0.5} metalness={0.3} /></mesh>
      <mesh position={[0, 0.63, 0.96]}>
        <boxGeometry args={[3, 0.012, 0.012]} />
        <meshBasicMaterial color={C.orange} /></mesh>
      <pointLight ref={light} position={[0, 1.1, 1.1]} color={C.orange} distance={3} />
    </group>
  );
}

/* ── Reduced motion hook ───────────────────────────────────── */
function useReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setR(m.matches);
    const h = () => setR(m.matches);
    m.addEventListener("change", h);
    return () => m.removeEventListener("change", h);
  }, []);
  return r;
}

/* ── Exported hero ─────────────────────────────────────────── */
export default function MusicDevBoy() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const reduced = useReducedMotion();
  const motion = visible && !reduced;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(wrap.current!);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="relative h-full w-full">
      <div aria-hidden className="absolute inset-0" style={{
        background:
          "radial-gradient(circle at 50% 45%, rgba(255,92,0,0.30), rgba(255,45,0,0.10) 45%, transparent 70%)",
      }} />
      <Canvas
        camera={{ position: [0, 1.5, 4.6], fov: 40 }}
        dpr={[1, 1.5]}
        frameloop={motion ? "always" : "never"}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.55} />
          <pointLight position={[2.5, 3, 3]} intensity={30} color={C.orange} />
          <pointLight position={[-3, 1, -2]} intensity={18} color={C.deep} />
          <Boy motion={motion} />
          <Laptop />
          <CodePanel />
          <Mug />
          <Desk />
          <Particles motion={motion} />
        </Suspense>
      </Canvas>
    </div>
  );
}
