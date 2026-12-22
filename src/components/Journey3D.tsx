"use client";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { applyRealisticMaterials, extractTotem, StudioEnv, TOTEM_CENTER, TOTEM_RADIUS } from "./modelMaterials";

const CHAPTERS = [
  { kicker: "Kickstarter prelaunch opens 1 January 2027", title: "Less scroll.\nMore life.", body: "Nexus is a desk gadget that helps you stay focused. Scroll, and take the journey.", color: "#B4233D", cta: true },
  { kicker: "Mode 01", title: "Deep Work", body: "Feeds and Shorts stripped. Search and direct tutorials kept. The work gets your whole mind.", color: "#D83A50", cta: false },
  { kicker: "Mode 02", title: "Creative", body: "Reference open. Rabbit holes closed. Make the thing you came to make.", color: "#8B5CF6", cta: false },
  { kicker: "Mode 03", title: "Meeting", body: "Phone quiet. People first. Join with intent, leave with clarity.", color: "#22D3EE", cta: false },
  { kicker: "Mode 04", title: "Break", body: "Real rest, then back on purpose. Your desk decides with you.", color: "#F59E0B", cta: false },
  { kicker: "Reserve free, no card", title: "Your next hour\ndeserves a mode.", body: "Founder $109 for the next 100. Maker $79. Zero subscriptions, runs locally.", color: "#B4233D", cta: true },
];
const COLORS = CHAPTERS.map((c) => new THREE.Color(c.color));

function lerpColor(progress: number, target: THREE.Color) {
  const seg = Math.min(CHAPTERS.length - 2, Math.floor(progress * (CHAPTERS.length - 1)));
  const t = progress * (CHAPTERS.length - 1) - seg;
  target.copy(COLORS[seg]).lerp(COLORS[seg + 1], THREE.MathUtils.clamp(t, 0, 1));
  return target;
}

function Dock({ progress }: { progress: React.RefObject<number> }) {
  const gltf = useGLTF("/models/nexus_ring.gltf") as unknown as { scene: THREE.Group };
  const group = useRef<THREE.Group>(null);
  const light = useRef<THREE.PointLight>(null);
  const ring = useRef<THREE.Mesh>(null);
  const tmp = useMemo(() => new THREE.Color(), []);
  const { scene, scale, offset, totem, ledMaterials } = useMemo(() => {
    const cloned = gltf.scene.clone(true);
    const ledMaterials = applyRealisticMaterials(cloned);
    const totem = extractTotem(cloned);
    const box = new THREE.Box3().setFromObject(cloned);
    const size = new THREE.Vector3(); box.getSize(size);
    const center = new THREE.Vector3(); box.getCenter(center);
    const s = 3.4 / Math.max(size.x, size.y, size.z);
    return { scene: cloned, scale: s, offset: center.multiplyScalar(-s), totem, ledMaterials };
  }, [gltf.scene]);

  useFrame((state, delta) => {
    const p = progress.current ?? 0;
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, p * Math.PI * 3 + Math.sin(t * 0.25) * 0.15, 3, delta);
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, 0.35 + Math.sin(p * Math.PI) * 0.25, 3, delta);
      group.current.position.y = Math.sin(t * 0.8) * 0.08;
    }
    lerpColor(p, tmp);
    if (light.current) light.current.color.copy(tmp);
    // Totem: Deep -> Creative -> Meeting -> Break, synced to chapters 1..4.
    // Slot position s is 0..3, centred on each mode chapter; lift while moving.
    const raw = THREE.MathUtils.clamp(p * CHAPTERS.length - 1.5, 0, 3);
    const slot = Math.min(2, Math.floor(raw));
    const frac = raw - slot;
    const eased = frac * frac * (3 - 2 * frac);
    const sPos = raw >= 3 ? 3 : slot + eased;
    const angle = sPos * (Math.PI / 2);
    const lift = raw >= 3 || frac === 0 ? 0 : Math.sin(frac * Math.PI) * 0.02;
    totem.group.position.set(
      Math.cos(angle) * TOTEM_RADIUS - TOTEM_CENTER.x,
      lift,
      Math.sin(angle) * TOTEM_RADIUS,
    );
    totem.ringMat.color.copy(tmp);
    ledMaterials.forEach((m) => { m.emissive.copy(tmp); m.emissiveIntensity = 1.5; });
    if (ring.current) {
      (ring.current.material as THREE.MeshBasicMaterial).color.copy(tmp);
      const s = 1 + Math.sin(t * 1.6) * 0.03;
      ring.current.scale.set(s, s, 1);
    }
    const angle = p * Math.PI * 1.6 - 0.4;
    const radius = 7 - Math.sin(p * Math.PI) * 1.8;
    state.camera.position.set(Math.sin(angle) * radius, 2.4 + Math.sin(p * Math.PI * 2) * 0.9, Math.cos(angle) * radius);
    state.camera.lookAt(0, 0.1, 0);
  });

  return (
    <>
      <ambientLight intensity={0.25} />
      <StudioEnv />
      <directionalLight position={[4, 6, 4]} intensity={2.2} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-3} shadow-camera-right={3} shadow-camera-top={3} shadow-camera-bottom={-3} shadow-bias={-0.0002} />
      <pointLight ref={light} position={[0, 1.6, 2.6]} intensity={26} distance={11} />
      <group ref={group}>
        <primitive object={scene} scale={scale} position={offset} />
      </group>
      <mesh ref={ring} rotation-x={-Math.PI / 2} position={[0, -1.25, 0]}>
        <ringGeometry args={[1.9, 2.02, 96]} />
        <meshBasicMaterial transparent opacity={0.85} side={THREE.DoubleSide} />
      </mesh>
      <ContactShadows position={[0, -1.3, 0]} opacity={0.55} scale={11} blur={2.6} far={4} />
    </>
  );
}

function Particles({ progress }: { progress: React.RefObject<number> }) {
  const ref = useRef<THREE.Points>(null);
  const tmp = useMemo(() => new THREE.Color(), []);
  const positions = useMemo(() => {
    const arr = new Float32Array(700 * 3);
    for (let i = 0; i < 700; i++) {
      const r = 2.6 + Math.random() * 4.5, a = Math.random() * Math.PI * 2;
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = -1.4 + Math.random() * 5;
      arr[i * 3 + 2] = Math.sin(a) * r;
    }
    return arr;
  }, []);
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.035;
    lerpColor(progress.current ?? 0, tmp);
    (ref.current.material as THREE.PointsMaterial).color.copy(tmp);
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} transparent opacity={0.75} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

export default function Journey3D() {
  const section = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [chapter, setChapter] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setReduced(true); return; }
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = section.current; if (!el) return;
        const rect = el.getBoundingClientRect();
        const total = el.offsetHeight - window.innerHeight;
        const p = THREE.MathUtils.clamp(-rect.top / Math.max(total, 1), 0, 1);
        progress.current = p;
        setChapter(Math.min(CHAPTERS.length - 1, Math.floor(p * CHAPTERS.length)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  const c = CHAPTERS[chapter];

  if (reduced) {
    return (
      <section className="bg-black px-5 pb-20 pt-32 text-white sm:px-10">
        <p className="text-sm font-semibold">{CHAPTERS[0].kicker}</p>
        <h1 className="mt-6 text-7xl font-bold uppercase leading-none sm:text-8xl">Less scroll.<br />More life.</h1>
        <p className="mt-6 max-w-md text-xl leading-8">{CHAPTERS[0].body}</p>
        <Link href="/reserve" className="mt-8 inline-block bg-[#B4233D] px-8 py-5 text-lg font-bold text-white">Reserve my spot free</Link>
      </section>
    );
  }

  return (
    <section ref={section} aria-label="Nexus journey" className="journey-3d relative w-full" style={{ height: "650vh" }}>
      <div className="sticky top-0 h-screen overflow-hidden bg-[#08080D] text-white">
        <div aria-hidden className="absolute inset-0 transition-opacity duration-700" style={{ background: `radial-gradient(ellipse 70% 55% at 50% 62%, ${c.color}38 0%, transparent 70%)` }} />
        <div className="absolute inset-0">
          <Canvas shadows dpr={[1, 1.5]} camera={{ position: [0, 2.4, 7], fov: 42 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }} onCreated={({ gl }) => { gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.08; gl.outputColorSpace = THREE.SRGBColorSpace; }}>
            <Suspense fallback={null}>
              <Dock progress={progress} />
              <Particles progress={progress} />
            </Suspense>
          </Canvas>
        </div>
        <div key={chapter} className="bold-rise pointer-events-none absolute inset-x-0 top-0 flex flex-col items-center px-5 pt-28 text-center sm:pt-32">
          <p className="text-sm font-semibold" style={{ color: c.color }}>{c.kicker}</p>
          {chapter === 0 ? (
            <h1 className="mt-4 whitespace-pre-line text-6xl font-bold uppercase leading-none tracking-tight sm:text-8xl">{c.title}</h1>
          ) : (
            <h2 className="mt-4 whitespace-pre-line text-6xl font-bold uppercase leading-none tracking-tight sm:text-8xl">{c.title}</h2>
          )}
          <p className="journey-body mt-5 max-w-md text-lg leading-7 text-white/75">{c.body}</p>
          {c.cta && (
            <Link href="/reserve" className="pointer-events-auto mt-7 inline-block bg-white px-8 py-4 text-lg font-bold text-black transition-colors hover:bg-[#B4233D] hover:text-white">
              Reserve my spot free
            </Link>
          )}
        </div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 pb-7">
          <div className="flex gap-2">
            {CHAPTERS.map((ch, i) => (
              <span key={ch.title} className="h-1.5 rounded-full transition-all duration-500" style={{ width: i === chapter ? 34 : 12, background: i === chapter ? ch.color : "#ffffff33" }} />
            ))}
          </div>
          <p className="text-xs font-semibold text-white/50">{chapter === CHAPTERS.length - 1 ? "Keep scrolling" : "Scroll the journey"}</p>
        </div>
      </div>
    </section>
  );
}
