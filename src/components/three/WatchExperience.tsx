"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Sparkles } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ------------------------------------------------------------------ */
/* Materials                                                           */
/* ------------------------------------------------------------------ */

const useMaterials = () =>
  useMemo(() => {
    const steel = new THREE.MeshStandardMaterial({
      color: "#c8c8cc",
      metalness: 1,
      roughness: 0.28,
    });
    const steelDark = new THREE.MeshStandardMaterial({
      color: "#8a8a90",
      metalness: 1,
      roughness: 0.35,
    });
    const bronze = new THREE.MeshStandardMaterial({
      color: "#b78a56",
      metalness: 1,
      roughness: 0.3,
    });
    const dialMat = new THREE.MeshStandardMaterial({
      color: "#14141a",
      metalness: 0.4,
      roughness: 0.5,
    });
    const leather = new THREE.MeshStandardMaterial({
      color: "#4a2f1d",
      metalness: 0.05,
      roughness: 0.85,
    });
    const glass = new THREE.MeshPhysicalMaterial({
      color: "#ffffff",
      metalness: 0,
      roughness: 0.05,
      transmission: 0.95,
      thickness: 0.3,
      transparent: true,
      opacity: 0.25,
    });
    const lume = new THREE.MeshStandardMaterial({
      color: "#f5f0e0",
      emissive: "#d8cfb0",
      emissiveIntensity: 0.4,
      metalness: 0.2,
      roughness: 0.4,
    });
    return { steel, steelDark, bronze, dialMat, leather, glass, lume };
  }, []);

/* ------------------------------------------------------------------ */
/* Part wrapper: lerps between exploded and assembled transforms       */
/* ------------------------------------------------------------------ */

interface PartProps {
  progress: React.MutableRefObject<number>;
  /** assembly window within global progress */
  window: [number, number];
  assembled: [number, number, number];
  exploded: [number, number, number];
  explodedRotation?: [number, number, number];
  floatSeed?: number;
  children: React.ReactNode;
}

const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

function Part({
  progress,
  window: [start, end],
  assembled,
  exploded,
  explodedRotation = [0.4, 0.5, 0.2],
  floatSeed = 0,
  children,
}: PartProps) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const g = ref.current!;
    const raw = THREE.MathUtils.clamp((progress.current - start) / (end - start), 0, 1);
    const t = easeInOut(raw);
    const drift = 1 - t;
    const time = clock.elapsedTime;

    // float wobble while exploded
    const wobbleY = Math.sin(time * 0.9 + floatSeed) * 0.12 * drift;
    const wobbleX = Math.cos(time * 0.7 + floatSeed * 2) * 0.08 * drift;

    g.position.set(
      THREE.MathUtils.lerp(exploded[0], assembled[0], t) + wobbleX,
      THREE.MathUtils.lerp(exploded[1], assembled[1], t) + wobbleY,
      THREE.MathUtils.lerp(exploded[2], assembled[2], t)
    );
    g.rotation.set(
      explodedRotation[0] * drift + Math.sin(time * 0.5 + floatSeed) * 0.06 * drift,
      explodedRotation[1] * drift + Math.cos(time * 0.4 + floatSeed) * 0.06 * drift,
      explodedRotation[2] * drift
    );
  });

  return <group ref={ref}>{children}</group>;
}

/* ------------------------------------------------------------------ */
/* The watch                                                           */
/* ------------------------------------------------------------------ */

function Watch({ progress }: { progress: React.MutableRefObject<number> }) {
  const m = useMaterials();
  const groupRef = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame(({ clock }) => {
    const g = groupRef.current!;
    const p = progress.current;
    // final showcase rotation once assembled
    const spin = THREE.MathUtils.clamp((p - 0.86) / 0.14, 0, 1);
    const time = clock.elapsedTime;
    const targetY = spin * (time * 0.35 % (Math.PI * 2)) + pointer.current.x * 0.25;
    const targetX = pointer.current.y * 0.12 - spin * 0.15;
    g.rotation.y += (targetY - g.rotation.y) * 0.05;
    g.rotation.x += (targetX - g.rotation.x) * 0.05;
  });

  const hourMarkers = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return { x: Math.sin(a) * 1.04, y: Math.cos(a) * 1.04, big: i % 3 === 0 };
      }),
    []
  );

  return (
    <group ref={groupRef}>
      {/* Strap — top & bottom */}
      <Part progress={progress} window={[0.02, 0.2]} assembled={[0, 1.95, -0.05]} exploded={[-2.2, 3.4, -2.5]} floatSeed={1}>
        <mesh material={m.leather}>
          <boxGeometry args={[0.85, 2.4, 0.16]} />
        </mesh>
        {[-0.8, -0.3, 0.2, 0.7].map((y) => (
          <mesh key={y} position={[0, y, 0.085]} material={m.leather}>
            <boxGeometry args={[0.86, 0.02, 0.012]} />
          </mesh>
        ))}
      </Part>
      <Part progress={progress} window={[0.05, 0.23]} assembled={[0, -1.95, -0.05]} exploded={[2.2, -3.4, -2.5]} floatSeed={2}>
        <mesh material={m.leather}>
          <boxGeometry args={[0.85, 2.4, 0.16]} />
        </mesh>
        <mesh position={[0, -1.1, 0]} material={m.steel}>
          <boxGeometry args={[0.95, 0.28, 0.1]} />
        </mesh>
      </Part>

      {/* Case */}
      <Part progress={progress} window={[0.12, 0.32]} assembled={[0, 0, 0]} exploded={[0, 0.4, -3.2]} floatSeed={3}>
        <mesh material={m.steel} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.42, 1.42, 0.42, 64]} />
        </mesh>
        {/* lugs */}
        {[1, -1].map((s) => (
          <mesh key={s} position={[0, s * 1.32, -0.02]} material={m.steel}>
            <boxGeometry args={[1.05, 0.5, 0.3]} />
          </mesh>
        ))}
      </Part>

      {/* Movement */}
      <Part progress={progress} window={[0.24, 0.44]} assembled={[0, 0, 0.14]} exploded={[-2.6, -1.2, 1.6]} explodedRotation={[0.8, 0.4, 0.5]} floatSeed={4}>
        <mesh material={m.bronze} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.15, 1.15, 0.16, 48]} />
        </mesh>
        {/* gears */}
        {[
          [0.45, 0.3, 0.28],
          [-0.4, -0.25, 0.2],
          [0.05, -0.5, 0.16],
        ].map(([x, y, r], i) => (
          <mesh key={i} position={[x, y, 0.1]} material={i === 1 ? m.steelDark : m.bronze} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[r, r, 0.05, 24]} />
          </mesh>
        ))}
        {/* balance wheel */}
        <mesh position={[-0.35, 0.42, 0.1]} material={m.steel}>
          <torusGeometry args={[0.22, 0.03, 8, 32]} />
        </mesh>
      </Part>

      {/* Dial */}
      <Part progress={progress} window={[0.36, 0.54]} assembled={[0, 0, 0.25]} exploded={[2.8, 1.4, 2.2]} explodedRotation={[-0.5, 0.6, 0.3]} floatSeed={5}>
        <mesh material={m.dialMat} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.25, 1.25, 0.04, 64]} />
        </mesh>
        {/* brand plate */}
        <mesh position={[0, 0.55, 0.03]} material={m.bronze}>
          <boxGeometry args={[0.5, 0.05, 0.01]} />
        </mesh>
      </Part>

      {/* Hour markers */}
      <Part progress={progress} window={[0.46, 0.62]} assembled={[0, 0, 0.29]} exploded={[0, 2.8, 3.4]} explodedRotation={[0.9, 0, 0.6]} floatSeed={6}>
        {hourMarkers.map((h, i) => (
          <mesh key={i} position={[h.x, h.y, 0]} material={m.lume} rotation={[0, 0, -Math.atan2(h.x, h.y)]}>
            <boxGeometry args={[h.big ? 0.07 : 0.04, 0.18, 0.03]} />
          </mesh>
        ))}
      </Part>

      {/* Hands */}
      <Part progress={progress} window={[0.56, 0.7]} assembled={[0, 0, 0.33]} exploded={[-1.8, 2.2, 4.2]} explodedRotation={[0.3, -0.7, 0.8]} floatSeed={7}>
        {/* hour */}
        <mesh position={[0.18, 0.26, 0]} rotation={[0, 0, -0.6]} material={m.lume}>
          <boxGeometry args={[0.07, 0.75, 0.02]} />
        </mesh>
        {/* minute */}
        <mesh position={[-0.12, 0.45, 0.025]} rotation={[0, 0, 0.25]} material={m.lume}>
          <boxGeometry args={[0.05, 1.1, 0.02]} />
        </mesh>
        {/* second */}
        <mesh position={[0.3, -0.3, 0.05]} rotation={[0, 0, 2.35]} material={m.bronze}>
          <boxGeometry args={[0.02, 1.15, 0.012]} />
        </mesh>
        <mesh material={m.bronze} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.09, 24]} />
        </mesh>
      </Part>

      {/* Bezel */}
      <Part progress={progress} window={[0.64, 0.78]} assembled={[0, 0, 0.28]} exploded={[3.2, -1.8, 3.0]} explodedRotation={[0.6, 0.9, -0.4]} floatSeed={8}>
        <mesh material={m.steel}>
          <torusGeometry args={[1.34, 0.11, 24, 72]} />
        </mesh>
      </Part>

      {/* Crystal */}
      <Part progress={progress} window={[0.72, 0.86]} assembled={[0, 0, 0.36]} exploded={[0, -3, 4.6]} explodedRotation={[-0.8, 0.3, 0.2]} floatSeed={9}>
        <mesh material={m.glass} rotation={[Math.PI / 2, 0, 0]}>
          <sphereGeometry args={[1.28, 48, 24, 0, Math.PI * 2, 0, Math.PI / 5]} />
        </mesh>
      </Part>

      {/* Crown */}
      <Part progress={progress} window={[0.68, 0.84]} assembled={[1.52, 0, 0]} exploded={[4.4, 0.8, 1.4]} explodedRotation={[0.2, 0.4, 1.2]} floatSeed={10}>
        <mesh material={m.bronze} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.16, 0.16, 0.22, 24]} />
        </mesh>
        <mesh material={m.steel} position={[-0.16, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.06, 0.06, 0.14, 12]} />
        </mesh>
      </Part>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Camera rig                                                          */
/* ------------------------------------------------------------------ */

function CameraRig({ progress }: { progress: React.MutableRefObject<number> }) {
  useFrame(({ camera }) => {
    const p = progress.current;
    const targetZ = THREE.MathUtils.lerp(10.5, 7, easeInOut(Math.min(p / 0.85, 1)));
    const targetY = THREE.MathUtils.lerp(1.6, 0, easeInOut(Math.min(p / 0.6, 1)));
    camera.position.z += (targetZ - camera.position.z) * 0.06;
    camera.position.y += (targetY - camera.position.y) * 0.06;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

/* ------------------------------------------------------------------ */
/* Stage captions                                                      */
/* ------------------------------------------------------------------ */

const STAGES = [
  { at: 0.0, title: "Eight components", copy: "Every Calibre One begins disassembled on the bench." },
  { at: 0.2, title: "The case", copy: "316L steel, brushed in one direction only." },
  { at: 0.38, title: "The movement", copy: "Swiss automatic. Regulated by hand in six positions." },
  { at: 0.55, title: "Dial & hands", copy: "Nine layers of lacquer beneath lumed markers." },
  { at: 0.72, title: "Sapphire & crown", copy: "A domed crystal seals seventy-two hours of work." },
  { at: 0.88, title: "The Calibre One", copy: "Assembled. Regulated. Signed." },
];

/* ------------------------------------------------------------------ */
/* Public component: pinned scroll section with canvas                 */
/* ------------------------------------------------------------------ */

function isWebGLAvailable() {
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    return !!gl && !gl.isContextLost();
  } catch {
    return false;
  }
}

export function WatchExperience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [stage, setStage] = useState(0);
  const [webgl, setWebgl] = useState<boolean | null>(null);

  useEffect(() => {
    setWebgl(isWebGLAvailable());
  }, []);

  // #demo hash: auto-run the assembly without scrolling (used for demos/tests)
  useEffect(() => {
    if (window.location.hash !== "#demo") return;
    let raf = 0;
    const t0 = performance.now();
    const loop = (t: number) => {
      progress.current = Math.min((t - t0) / 12000, 1);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (window.location.hash === "#demo") return;
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        progress.current = self.progress;
        let idx = 0;
        for (let i = 0; i < STAGES.length; i++) {
          if (self.progress >= STAGES[i].at) idx = i;
        }
        setStage(idx);
      },
    });
    return () => st.kill();
  }, []);

  // Fallback for devices without WebGL: a still-cinematic static presentation
  if (webgl === false) {
    return (
      <div className="relative flex min-h-screen items-center justify-center bg-ink px-5 py-32 text-center">
        <div>
          <p className="eyebrow text-bronze">The Calibre One</p>
          <h3 className="display mt-4 text-4xl text-cream md:text-6xl">
            Eight components. One watch.
          </h3>
          <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-cream/55">
            Your device does not support the interactive 3D assembly — but the
            watch below is the result: case, movement, dial, hands, bezel,
            crystal, crown and strap, brought together over seventy-two hours.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div ref={sectionRef} className="relative h-[480vh] bg-ink">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {webgl && (
        <Canvas
          camera={{ position: [0, 1.6, 10.5], fov: 38 }}
          dpr={[1, 1.8]}
          gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
        >
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 6, 6]} intensity={2.4} />
          <directionalLight position={[-6, -2, 4]} intensity={0.9} color="#b78a56" />
          <spotLight position={[0, 8, 2]} intensity={2} angle={0.5} penumbra={1} />
          <Float speed={1.2} rotationIntensity={0.05} floatIntensity={0.15}>
            <Watch progress={progress} />
          </Float>
          <Sparkles count={60} size={1.6} scale={[12, 8, 6]} speed={0.25} color="#b78a56" opacity={0.5} />
          <ContactShadows position={[0, -3.4, 0]} opacity={0.4} blur={2.6} scale={14} color="#000000" />
          <Suspense fallback={null}>
            <Environment preset="city" />
          </Suspense>
          <CameraRig progress={progress} />
        </Canvas>
        )}

        {/* Caption overlay */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-8 md:p-14">
          <div className="mx-auto flex max-w-[1600px] items-end justify-between">
            <div key={stage} className="max-w-sm animate-[fadeSlide_0.7s_ease_both]">
              <p className="eyebrow text-bronze">
                {String(stage + 1).padStart(2, "0")} / {String(STAGES.length).padStart(2, "0")}
              </p>
              <h3 className="display mt-2 text-3xl text-cream md:text-4xl">{STAGES[stage].title}</h3>
              <p className="mt-2 text-sm text-cream/55">{STAGES[stage].copy}</p>
            </div>
            <p className="eyebrow hidden text-cream/35 md:block">[ Keep scrolling ]</p>
          </div>
        </div>

      </div>
    </div>
  );
}
