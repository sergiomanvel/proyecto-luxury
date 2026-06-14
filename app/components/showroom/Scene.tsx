"use client";

import { useEffect, useRef, useState } from "react";
import { invalidate } from "@react-three/fiber";
import {
  OrbitControls,
  ContactShadows,
  MeshReflectorMaterial,
  RoundedBox,
  Html,
} from "@react-three/drei";
import { HOTSPOTS, type LightPreset, type Vec3 } from "./presets";

type SceneProps = {
  preset: LightPreset;
  resetSignal: number;
  mobile: boolean;
};

/** Material auto-iluminado para tiras de luz y cabezal de lámpara. */
function Emissive({
  color,
  intensity,
}: {
  color: string;
  intensity: number;
}) {
  return (
    <meshStandardMaterial
      color="#000000"
      emissive={color}
      emissiveIntensity={intensity}
      toneMapped={false}
    />
  );
}

function Hotspot({
  label,
  note,
  position,
}: {
  label: string;
  note: string;
  position: Vec3;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Html position={position} center distanceFactor={9} zIndexRange={[30, 0]}>
      <div className="relative select-none">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={`${label}: ${note}`}
          className={`flex h-6 w-6 items-center justify-center rounded-full border bg-black/30 backdrop-blur-sm transition-all duration-300 hover:scale-110 ${
            open
              ? "border-[#ddccab] ring-2 ring-[#c7a867]/30"
              : "border-[#c7a867]/70"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#ddccab]" />
        </button>
        {open && (
          <div className="absolute left-1/2 top-8 w-56 -translate-x-1/2 rounded-lg border border-[#c7a867]/25 bg-[#0f0e0c]/95 p-4 text-left shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-md">
            <p className="text-[0.62rem] uppercase tracking-[0.28em] text-[#9a9182]">
              Detalle
            </p>
            <p className="mt-1.5 font-[var(--font-fraunces)] text-sm text-[#ddccab]">
              {label}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#9a9182]">
              {note}
            </p>
          </div>
        )}
      </div>
    </Html>
  );
}

export default function Scene({ preset, resetSignal, mobile }: SceneProps) {
  const controls = useRef<{ reset: () => void } | null>(null);

  // Reencuadre de cámara
  useEffect(() => {
    if (resetSignal > 0) {
      controls.current?.reset();
      invalidate();
    }
  }, [resetSignal]);

  // Repinta al cambiar de preset (frameloop = demand)
  useEffect(() => {
    invalidate();
  }, [preset]);

  return (
    <>
      <color attach="background" args={[preset.background]} />
      <fog
        attach="fog"
        args={[preset.fog.color, preset.fog.near, preset.fog.far]}
      />

      {/* Luces */}
      <hemisphereLight
        color={preset.hemi.sky}
        groundColor={preset.hemi.ground}
        intensity={preset.hemi.intensity}
      />
      <ambientLight color={preset.ambient.color} intensity={preset.ambient.intensity} />
      <directionalLight
        color={preset.key.color}
        intensity={preset.key.intensity}
        position={preset.key.position}
      />
      <pointLight
        color={preset.fill.color}
        intensity={preset.fill.intensity}
        position={preset.fill.position}
        distance={12}
      />
      <spotLight
        color={preset.accent.color}
        intensity={preset.accent.intensity}
        position={preset.accent.position}
        angle={0.5}
        penumbra={0.8}
        distance={14}
        target-position={[3.2, 1.5, -3]}
      />

      {/* Suelo reflectante */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[40, 40]} />
        <MeshReflectorMaterial
          resolution={mobile ? 512 : 1024}
          blur={[300, 90]}
          mixBlur={1}
          mixStrength={mobile ? 2 : 3}
          roughness={preset.floor.roughness}
          depthScale={1.1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.2}
          color={preset.floor.color}
          metalness={preset.floor.metalness}
        />
      </mesh>

      {/* Pared de fondo */}
      <mesh position={[0, 3, -4]}>
        <planeGeometry args={[18, 6]} />
        <meshStandardMaterial color="#2b2722" roughness={0.92} />
      </mesh>

      {/* Panel lateral izquierdo (biombo) */}
      <mesh position={[-4.6, 2.2, -1]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[5, 4.4]} />
        <meshStandardMaterial color="#2a2620" roughness={0.88} />
      </mesh>

      {/* Panel decorativo derecho con ranura de luz */}
      <mesh position={[3.2, 1.5, -3]}>
        <boxGeometry args={[1.6, 3, 0.12]} />
        <meshStandardMaterial color="#2e2922" roughness={0.7} metalness={0.1} />
      </mesh>
      <mesh position={[3.2, 1.5, -2.93]}>
        <boxGeometry args={[0.06, 2.2, 0.04]} />
        <Emissive color={preset.strip.color} intensity={preset.strip.intensity} />
      </mesh>

      {/* Tira de luz indirecta (cove) tras la pared, a ras de suelo */}
      <mesh position={[-1, 0.08, -3.85]}>
        <boxGeometry args={[9, 0.05, 0.05]} />
        <Emissive color={preset.strip.color} intensity={preset.strip.intensity} />
      </mesh>

      {/* Volumen de asiento (zona de descanso) */}
      <RoundedBox args={[2.4, 0.45, 1.05]} radius={0.08} smoothness={4} position={[0, 0.24, 0]}>
        <meshStandardMaterial color="#3b3530" roughness={0.6} />
      </RoundedBox>
      <RoundedBox args={[2.4, 0.7, 0.18]} radius={0.06} smoothness={4} position={[0, 0.62, -0.46]}>
        <meshStandardMaterial color="#3b3530" roughness={0.6} />
      </RoundedBox>

      {/* Mesa auxiliar */}
      <mesh position={[1.75, 0.25, 0.5]}>
        <cylinderGeometry args={[0.3, 0.32, 0.5, 32]} />
        <meshStandardMaterial color="#2c2823" roughness={0.4} metalness={0.2} />
      </mesh>

      {/* Lámpara de pie */}
      <group position={[-2.3, 0, -0.4]}>
        <mesh position={[0, 0.85, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 1.7, 16]} />
          <meshStandardMaterial color="#3a342c" roughness={0.4} metalness={0.5} />
        </mesh>
        <mesh position={[0, 1.7, 0]}>
          <cylinderGeometry args={[0.12, 0.14, 0.2, 24]} />
          <Emissive color={preset.lamp.color} intensity={preset.lamp.intensity} />
        </mesh>
      </group>

      {/* Sombra de contacto para anclar los volúmenes */}
      <ContactShadows
        position={[0, 0.02, 0]}
        opacity={0.5}
        scale={20}
        blur={2.6}
        far={4.5}
        color="#000000"
        frames={1}
      />

      {/* Hotspots */}
      {HOTSPOTS.map((h) => (
        <Hotspot key={h.id} label={h.label} note={h.note} position={h.position} />
      ))}

      {/* Controles de cámara suaves y acotados */}
      <OrbitControls
        ref={controls as never}
        makeDefault
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.6}
        zoomSpeed={0.6}
        minDistance={4.5}
        maxDistance={9}
        minPolarAngle={0.65}
        maxPolarAngle={1.52}
        target={[0, 1, 0]}
      />
    </>
  );
}
