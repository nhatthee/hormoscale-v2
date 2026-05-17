"use client";

import { Canvas, invalidate, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";

export type MetabolicCoreMode = "projection" | "plateau" | "protein";

export interface MetabolicCoreProps {
  mode?: MetabolicCoreMode;
  className?: string;
}

const LAVENDER = "#c4b5fd";
const VIOLET = "#a78bfa";
const EMERALD = "#6ee7b7";
const AMBER = "#fdba74";

function useViewportVisible() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => setVisible(e.isIntersecting),
      { rootMargin: "10% 0px", threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible] as const;
}

function useSimpleMobile() {
  const [simple, setSimple] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => setSimple(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return simple;
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return reduced;
}

function GlassCore({ segments, innerPulse }: { segments: number; innerPulse: number }) {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.44, segments, segments]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transmission={0.9}
          thickness={0.5}
          roughness={0.14}
          metalness={0.04}
          ior={1.45}
          transparent
          opacity={1}
          attenuationColor={LAVENDER}
          attenuationDistance={0.72}
          envMapIntensity={0.32}
        />
      </mesh>
      <mesh scale={0.62 + innerPulse * 0.08}>
        <sphereGeometry args={[0.44, segments, segments]} />
        <meshBasicMaterial
          color={VIOLET}
          transparent
          opacity={0.08 + innerPulse * 0.12}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function OrbitRings({ simple }: { simple: boolean }) {
  const count = simple ? 2 : 3;
  const radii = [0.78, 0.92, 1.06].slice(0, count);
  const tilts = [0.12, -0.18, 0.22].slice(0, count);
  return (
    <group>
      {radii.map((r, i) => (
        <mesh key={r} rotation={[tilts[i], Math.PI / 2.8 + i * 0.4, 0]}>
          <torusGeometry args={[r, 0.0045, 6, simple ? 48 : 72]} />
          <meshStandardMaterial
            color="#f5f3ff"
            emissive={VIOLET}
            emissiveIntensity={0.11}
            metalness={0.05}
            roughness={0.45}
            transparent
            opacity={0.38 - i * 0.06}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function DustMotes({ count, simple, animating }: { count: number; simple: boolean; animating: boolean }) {
  const seeds = useMemo(() => {
    const rng = (n: number) => {
      const x = Math.sin(n * 12.9898) * 43758.5453;
      return x - Math.floor(x);
    };
    return Array.from({ length: count }, (_, i) => ({
      r: 0.55 + rng(i) * 0.65,
      y: (rng(i + 1) - 0.5) * 0.5,
      a: rng(i + 2) * Math.PI * 2,
      s: 0.012 + rng(i + 3) * 0.018,
    }));
  }, [count]);
  const refs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    if (!animating) return;
    const t = clock.elapsedTime * (simple ? 0.06 : 0.1);
    seeds.forEach((seed, i) => {
      const mesh = refs.current[i];
      if (!mesh) return;
      const ang = seed.a + t * (0.35 + (i % 3) * 0.08);
      mesh.position.set(
        Math.cos(ang) * seed.r,
        seed.y + Math.sin(t * 0.4 + i) * 0.06,
        Math.sin(ang) * seed.r
      );
      mesh.scale.setScalar(seed.s * (simple ? 0.85 : 1));
    });
  });

  return (
    <group>
      {seeds.map((_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
        >
          <sphereGeometry args={[1, 5, 5]} />
          <meshBasicMaterial color="#faf5ff" transparent opacity={0.5} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

function ProjectionMilestones({
  curve,
  simple,
  animating,
}: {
  curve: THREE.QuadraticBezierCurve3;
  simple: boolean;
  animating: boolean;
}) {
  const finalRef = useRef<THREE.Mesh>(null);
  const pts = useMemo(() => [0, 0.32, 0.62, 1].map((t) => curve.getPoint(t)), [curve]);

  useFrame(({ clock }) => {
    const m = finalRef.current;
    if (!m || simple || !animating) return;
    const p = 1 + Math.sin(clock.elapsedTime * 1.6) * 0.06;
    m.scale.setScalar(p);
  });

  return (
    <group>
      {pts.map((p, i) => (
        <mesh key={i} ref={i === 3 ? finalRef : undefined} position={p} scale={i === 3 ? 1 : 0.85}>
          <sphereGeometry args={[0.055, 10, 10]} />
          <meshStandardMaterial
            color={VIOLET}
            emissive={VIOLET}
            emissiveIntensity={i === 3 ? 0.32 : 0.18}
            metalness={0.2}
            roughness={0.35}
            transparent
            opacity={0.92}
          />
        </mesh>
      ))}
    </group>
  );
}

function ProjectionExtras({ simple, animating }: { simple: boolean; animating: boolean }) {
  const curve = useMemo(
    () =>
      new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(-1.12, 0.08, 0.52),
        new THREE.Vector3(-0.05, 0.88, -0.32),
        new THREE.Vector3(1.18, -0.02, -0.48)
      ),
    []
  );
  const lineGeo = useMemo(() => {
    const g = new THREE.BufferGeometry().setFromPoints(curve.getPoints(simple ? 28 : 40));
    return g;
  }, [curve, simple]);
  const trajectoryLine = useMemo(() => {
    const mat = new THREE.LineBasicMaterial({
      color: LAVENDER,
      transparent: true,
      opacity: 0.6,
      depthWrite: false,
    });
    return new THREE.Line(lineGeo, mat);
  }, [lineGeo]);

  return (
    <group>
      <primitive object={trajectoryLine} />
      <ProjectionMilestones curve={curve} simple={simple} animating={animating} />
    </group>
  );
}

function PlateauGauge({ simple, animating }: { simple: boolean; animating: boolean }) {
  const needle = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const n = needle.current;
    if (!n) return;
    const wobble = !animating || simple ? 0 : Math.sin(clock.elapsedTime * 0.35) * 0.035;
    n.rotation.z = -0.35 + wobble;
  });

  return (
    <group rotation={[-Math.PI / 2, 0, 0]}>
      <mesh>
        <ringGeometry args={[0.68, 0.72, simple ? 40 : 56, 1, -0.12 * Math.PI, 0.22 * Math.PI]} />
        <meshBasicMaterial color={EMERALD} transparent opacity={0.4} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh>
        <ringGeometry args={[0.68, 0.72, simple ? 40 : 56, 1, 0.1 * Math.PI, 0.2 * Math.PI]} />
        <meshBasicMaterial color="#fde68a" transparent opacity={0.36} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh>
        <ringGeometry args={[0.68, 0.72, simple ? 40 : 56, 1, 0.3 * Math.PI, 0.52 * Math.PI]} />
        <meshBasicMaterial color={VIOLET} transparent opacity={0.38} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh ref={needle} position={[0, 0, 0.01]} rotation={[0, 0, -0.35]}>
        <boxGeometry args={[0.028, 0.36, 0.012]} />
        <meshStandardMaterial
          color="#475569"
          metalness={0.25}
          roughness={0.35}
          emissive="#64748b"
          emissiveIntensity={0.06}
        />
      </mesh>
    </group>
  );
}

function ProteinSatellites({ simple, animating }: { simple: boolean; animating: boolean }) {
  const g = useRef<THREE.Group>(null);
  const nMacro = 3;
  const nLeu = simple ? 3 : 5;
  const leuRefs = useRef<(THREE.Mesh | null)[]>([]);
  const colors = useMemo(
    () => [new THREE.Color(VIOLET), new THREE.Color(EMERALD), new THREE.Color(AMBER)],
    []
  );

  useFrame(({ clock }) => {
    if (!animating) return;
    const t = clock.elapsedTime * 0.11;
    const group = g.current;
    if (group) {
      for (let i = 0; i < nMacro; i++) {
        const m = group.children[i] as THREE.Mesh | undefined;
        if (!m) continue;
        const phase = i * ((Math.PI * 2) / 3);
        const r = 1.02 + i * 0.06;
        const tilt = 0.25 + i * 0.12;
        m.position.set(
          Math.cos(t + phase) * r,
          Math.sin(t * 0.7 + phase) * tilt,
          Math.sin(t + phase) * r
        );
      }
    }
    const t2 = clock.elapsedTime * 0.18;
    for (let i = 0; i < nLeu; i++) {
      const mesh = leuRefs.current[i];
      if (!mesh) continue;
      const a = t2 + i * 1.1;
      const rr = 0.52 + (i % 3) * 0.12;
      mesh.position.set(
        Math.cos(a) * rr,
        (Math.sin(a * 2.1) * 0.22 + 0.1) * (simple ? 0.7 : 1),
        Math.sin(a) * rr
      );
      mesh.scale.setScalar(0.022 + (i % 2) * 0.008);
    }
  });

  return (
    <group>
      <group ref={g}>
        {colors.map((c, i) => (
          <mesh key={i}>
            <sphereGeometry args={[0.09, simple ? 10 : 14, simple ? 10 : 14]} />
            <meshStandardMaterial
              color={c}
              emissive={c}
              emissiveIntensity={0.24}
              metalness={0.15}
              roughness={0.35}
              transparent
              opacity={0.92}
            />
          </mesh>
        ))}
      </group>
      {Array.from({ length: nLeu }, (_, i) => (
        <mesh
          key={`leu-${i}`}
          ref={(el) => {
            leuRefs.current[i] = el;
          }}
        >
          <sphereGeometry args={[1, 4, 4]} />
          <meshBasicMaterial color="#fae8ff" transparent opacity={0.6} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

function InvalidateOnMount() {
  useEffect(() => {
    invalidate();
  }, []);
  return null;
}

function SceneContent({
  mode,
  simple,
  animating,
  reducedMotion,
}: {
  mode: MetabolicCoreMode;
  simple: boolean;
  animating: boolean;
  reducedMotion: boolean;
}) {
  const root = useRef<THREE.Group>(null);
  const [plateauGlow, setPlateauGlow] = useState(0);
  const segments = simple ? 28 : 40;

  useEffect(() => {
    if (mode !== "plateau") {
      setPlateauGlow(0);
      return;
    }
    if (reducedMotion) {
      setPlateauGlow(0.12);
      return;
    }
    let cancelled = false;
    const t0 = performance.now();
    function tick(now: number) {
      if (cancelled) return;
      const elapsed = (now - t0) / 1000;
      const v = Math.max(0, Math.sin(Math.min(elapsed * 4.6, Math.PI))) * 0.48;
      setPlateauGlow(v);
      if (elapsed < 0.9) requestAnimationFrame(tick);
    }
    const id = requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      cancelAnimationFrame(id);
    };
  }, [mode, reducedMotion]);

  useFrame((state) => {
    const g = root.current;
    if (!g || !animating) return;
    const breathe = 1 + Math.sin(state.clock.elapsedTime * 0.55) * 0.018;
    g.scale.setScalar(breathe);
    const spin = state.clock.elapsedTime * (simple ? 0.05 : 0.075);
    g.rotation.y = spin * 0.35;
    g.rotation.x = Math.sin(spin * 0.2) * 0.04;
  });

  const innerPulse = mode === "plateau" ? plateauGlow : 0;
  const core = <GlassCore segments={segments} innerPulse={innerPulse} />;

  return (
    <group ref={root}>
      <ambientLight intensity={0.52} />
      <directionalLight position={[3.5, 5, 4]} intensity={0.36} color="#faf8ff" />
      <pointLight position={[-2.2, 0.8, 1.8]} intensity={0.2} color="#ddd6fe" />

      {animating ? (
        <Float speed={0.42} floatIntensity={0.1} rotationIntensity={0.05}>
          {core}
        </Float>
      ) : (
        core
      )}
      <OrbitRings simple={simple} />
      <DustMotes count={simple ? 5 : 8} simple={simple} animating={animating} />

      {mode === "projection" ? <ProjectionExtras simple={simple} animating={animating} /> : null}
      {mode === "plateau" ? <PlateauGauge simple={simple} animating={animating} /> : null}
      {mode === "protein" ? <ProteinSatellites simple={simple} animating={animating} /> : null}
    </group>
  );
}

function MetabolicCanvas({
  mode,
  active,
  reducedMotion,
  simple,
  onWebGLLost,
}: {
  mode: MetabolicCoreMode;
  active: boolean;
  reducedMotion: boolean;
  simple: boolean;
  onWebGLLost?: () => void;
}) {
  const animating = active && !reducedMotion;

  return (
    <Canvas
      className="touch-none"
      style={{ width: "100%", height: "100%", display: "block" }}
      camera={{ position: [0, 0.12, 2.55], fov: 34, near: 0.1, far: 20 }}
      gl={{
        alpha: true,
        antialias: !simple,
        powerPreference: "low-power",
        stencil: false,
      }}
      dpr={simple ? 1 : [1, 1.25]}
      frameloop={animating ? "always" : "never"}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onWebGLLost?.();
        });
      }}
    >
      <Suspense fallback={null}>
        <InvalidateOnMount />
        <SceneContent mode={mode} simple={simple} animating={animating} reducedMotion={reducedMotion} />
      </Suspense>
    </Canvas>
  );
}

/**
 * Signature 3D “metabolic core” — glass sphere, lavender light, mode-specific accents.
 * Decorative only; keep labels and CTAs in HTML.
 */
export function MetabolicCore({ mode = "projection", className }: MetabolicCoreProps) {
  const [wrapRef, inView] = useViewportVisible();
  const simple = useSimpleMobile();
  const reducedMotion = usePrefersReducedMotion();
  const [glLost, setGlLost] = useState(false);

  const active = inView && !glLost;

  return (
    <div
      ref={wrapRef}
      className={twMerge(
        "relative isolate h-full min-h-[200px] w-full overflow-hidden rounded-[inherit] sm:min-h-[220px]",
        className
      )}
      aria-hidden
    >
      {!glLost ? (
        <MetabolicCanvas
          mode={mode}
          active={active}
          reducedMotion={reducedMotion}
          simple={simple}
          onWebGLLost={() => setGlLost(true)}
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-violet-50/70 to-white/30" aria-hidden />
      )}
    </div>
  );
}
