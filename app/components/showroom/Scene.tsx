"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { invalidate } from "@react-three/fiber";
import {
  OrbitControls,
  ContactShadows,
  MeshReflectorMaterial,
  RoundedBox,
  Html,
} from "@react-three/drei";
import { HOTSPOTS, type LightPreset, type Vec3 } from "./presets";
import Model from "./Model";
import { SHOWROOM_MODEL } from "./modelConfig";
import ShowroomErrorBoundary from "./ShowroomErrorBoundary";

export type SceneMode = "concept" | "model";

type SceneProps = {
  preset: LightPreset;
  resetSignal: number;
  mobile: boolean;
  mode: SceneMode;
};

/* Materiales reutilizables (sin texturas externas) */
const M = {
  stone: { color: "#857a68", roughness: 0.72, metalness: 0.08 },
  travertine: { color: "#c8bca2", roughness: 0.82, metalness: 0.0 },
  darkWood: { color: "#2b1f17", roughness: 0.5, metalness: 0.08 },
  champagne: { color: "#b9986a", roughness: 0.3, metalness: 0.9 },
  ivory: { color: "#d7ccb8", roughness: 0.95, metalness: 0.0 },
  ivoryWarm: { color: "#c4b193", roughness: 0.95, metalness: 0.0 },
  plaster: { color: "#37312a", roughness: 0.96, metalness: 0.0 },
  plasterDark: { color: "#2c2620", roughness: 0.96, metalness: 0.0 },
  warmBlack: { color: "#120f0b", roughness: 0.55, metalness: 0.1 },
} as const;

/** Material auto-iluminado para foseado, tiras y cabezal de lámpara. */
function Emissive({ color, intensity }: { color: string; intensity: number }) {
  return (
    <meshStandardMaterial
      color="#000000"
      emissive={color}
      emissiveIntensity={intensity}
      toneMapped={false}
    />
  );
}

/* ---------- Mobiliario (geometrías compuestas) ---------- */

function Sofa() {
  return (
    <group position={[-0.8, 0, -2.7]}>
      {/* Base baja de madera */}
      <RoundedBox args={[3.0, 0.3, 1.05]} radius={0.03} smoothness={3} position={[0, 0.15, 0]}>
        <meshStandardMaterial {...M.darkWood} />
      </RoundedBox>
      {/* Asientos modulares */}
      {[-0.98, 0, 0.98].map((x) => (
        <RoundedBox key={`s${x}`} args={[0.94, 0.24, 0.92]} radius={0.08} smoothness={3} position={[x, 0.45, 0.04]}>
          <meshStandardMaterial {...M.ivory} />
        </RoundedBox>
      ))}
      {/* Respaldos */}
      {[-0.98, 0, 0.98].map((x) => (
        <RoundedBox key={`b${x}`} args={[0.94, 0.5, 0.2]} radius={0.07} smoothness={3} position={[x, 0.74, -0.42]}>
          <meshStandardMaterial {...M.ivory} />
        </RoundedBox>
      ))}
      {/* Brazos */}
      {[-1.62, 1.62].map((x) => (
        <RoundedBox key={`a${x}`} args={[0.26, 0.5, 1.05]} radius={0.1} smoothness={3} position={[x, 0.4, 0]}>
          <meshStandardMaterial {...M.ivory} />
        </RoundedBox>
      ))}
      {/* Cojines de acento */}
      {[-0.55, 0.62].map((x, i) => (
        <RoundedBox
          key={`c${x}`}
          args={[0.36, 0.36, 0.14]}
          radius={0.07}
          smoothness={3}
          position={[x, 0.63, -0.16]}
          rotation={[0.18, 0, i ? -0.14 : 0.14]}
        >
          <meshStandardMaterial {...M.ivoryWarm} />
        </RoundedBox>
      ))}
    </group>
  );
}

function CoffeeTable() {
  return (
    <group position={[-0.6, 0, -1.45]}>
      {/* Tambor pedestal */}
      <mesh position={[0, 0.17, 0]}>
        <cylinderGeometry args={[0.46, 0.5, 0.34, 48]} />
        <meshStandardMaterial {...M.travertine} />
      </mesh>
      {/* Tapa ovalada */}
      <mesh position={[0, 0.36, 0]} scale={[1, 1, 0.62]}>
        <cylinderGeometry args={[0.72, 0.72, 0.14, 48]} />
        <meshStandardMaterial {...M.travertine} />
      </mesh>
      {/* Segundo volumen bajo (doble volumen) */}
      <mesh position={[0.95, 0.13, 0.18]}>
        <cylinderGeometry args={[0.28, 0.3, 0.26, 40]} />
        <meshStandardMaterial {...M.travertine} />
      </mesh>
    </group>
  );
}

function Armchair() {
  return (
    <group position={[1.95, 0, -0.5]} rotation={[0, -0.6, 0]}>
      <RoundedBox args={[0.92, 0.28, 0.92]} radius={0.1} smoothness={3} position={[0, 0.14, 0]}>
        <meshStandardMaterial {...M.darkWood} />
      </RoundedBox>
      <RoundedBox args={[0.84, 0.2, 0.84]} radius={0.1} smoothness={3} position={[0, 0.37, 0]}>
        <meshStandardMaterial {...M.ivory} />
      </RoundedBox>
      <RoundedBox args={[0.9, 0.66, 0.16]} radius={0.1} smoothness={3} position={[0, 0.62, -0.36]}>
        <meshStandardMaterial {...M.ivory} />
      </RoundedBox>
      {[-0.46, 0.46].map((x) => (
        <RoundedBox key={x} args={[0.14, 0.34, 0.84]} radius={0.07} smoothness={3} position={[x, 0.42, 0]}>
          <meshStandardMaterial {...M.ivory} />
        </RoundedBox>
      ))}
    </group>
  );
}

function FloorLamp({ preset }: { preset: LightPreset }) {
  return (
    <group position={[-2.95, 0, -2.3]}>
      <mesh position={[0, 0.015, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.03, 32]} />
        <meshStandardMaterial {...M.champagne} />
      </mesh>
      <mesh position={[0, 0.9, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 1.75, 16]} />
        <meshStandardMaterial {...M.champagne} />
      </mesh>
      <mesh position={[0, 1.78, 0]}>
        <cylinderGeometry args={[0.12, 0.16, 0.26, 28]} />
        <Emissive color={preset.lamp.color} intensity={preset.lamp.intensity} />
      </mesh>
    </group>
  );
}

function SideTable() {
  return (
    <group position={[3.05, 0, 0.15]}>
      <mesh position={[0, 0.24, 0]}>
        <cylinderGeometry args={[0.2, 0.22, 0.48, 32]} />
        <meshStandardMaterial {...M.darkWood} />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.26, 0.26, 0.05, 32]} />
        <meshStandardMaterial {...M.travertine} />
      </mesh>
    </group>
  );
}

function Console() {
  return (
    <group position={[3.8, 0, -3.7]}>
      <RoundedBox args={[2.4, 0.5, 0.55]} radius={0.03} smoothness={3} position={[0, 0.25, 0]}>
        <meshStandardMaterial {...M.warmBlack} />
      </RoundedBox>
      {/* Junta de champán */}
      <mesh position={[0, 0.42, 0.28]}>
        <boxGeometry args={[2.4, 0.014, 0.014]} />
        <meshStandardMaterial {...M.champagne} />
      </mesh>
      {/* Piezas escultóricas */}
      <mesh position={[-0.7, 0.78, 0]}>
        <cylinderGeometry args={[0.06, 0.085, 0.56, 24]} />
        <meshStandardMaterial {...M.travertine} />
      </mesh>
      <mesh position={[0.5, 0.66, 0]}>
        <boxGeometry args={[0.3, 0.3, 0.3]} />
        <meshStandardMaterial {...M.travertine} />
      </mesh>
    </group>
  );
}

/** Listones verticales de madera en la pared de fondo. */
function WallSlats() {
  const count = 15;
  const span = 4.2;
  const step = span / (count - 1);
  return (
    <group position={[0, 1.55, -4.92]}>
      {Array.from({ length: count }).map((_, i) => (
        <mesh key={i} position={[-span / 2 + i * step, 0, 0]}>
          <boxGeometry args={[0.09, 3.0, 0.06]} />
          <meshStandardMaterial {...M.darkWood} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- Hotspot ---------- */

function Hotspot({ label, note, position }: { label: string; note: string; position: Vec3 }) {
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
            open ? "border-[#ddccab] ring-2 ring-[#c7a867]/30" : "border-[#c7a867]/70"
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
            <p className="mt-1.5 text-xs leading-relaxed text-[#9a9182]">{note}</p>
          </div>
        )}
      </div>
    </Html>
  );
}

/* ---------- Escena ---------- */

/** Mobiliario conceptual (geometría por código). */
function ConceptFurniture({ preset }: { preset: LightPreset }) {
  return (
    <>
      <Sofa />
      <CoffeeTable />
      <Armchair />
      <SideTable />
      <FloorLamp preset={preset} />
      <Console />
    </>
  );
}

export default function Scene({ preset, resetSignal, mobile, mode }: SceneProps) {
  const controls = useRef<{ reset: () => void } | null>(null);

  useEffect(() => {
    if (resetSignal > 0) {
      controls.current?.reset();
      invalidate();
    }
  }, [resetSignal]);

  useEffect(() => {
    invalidate();
  }, [preset, mode]);

  return (
    <>
      <color attach="background" args={[preset.background]} />
      <fog attach="fog" args={[preset.fog.color, preset.fog.near, preset.fog.far]} />

      {/* --- Iluminación por capas --- */}
      <hemisphereLight
        color={preset.hemi.sky}
        groundColor={preset.hemi.ground}
        intensity={preset.hemi.intensity}
      />
      <ambientLight color={preset.ambient.color} intensity={preset.ambient.intensity} />
      {/* Luz natural (entrada de luz desde el lateral abierto) */}
      <directionalLight
        color={preset.key.color}
        intensity={preset.key.intensity}
        position={preset.key.position}
      />
      {/* Acento sobre los listones de madera */}
      <spotLight
        color={preset.accent.color}
        intensity={preset.accent.intensity}
        position={preset.accent.position}
        angle={0.6}
        penumbra={0.9}
        distance={12}
        target-position={[0, 1.3, -4.9]}
      />
      {/* Cálida baja junto al mobiliario */}
      <pointLight
        color={preset.fill.color}
        intensity={preset.fill.intensity}
        position={preset.fill.position}
        distance={10}
      />
      {/* Wash del foseado sobre techo/pared (luz indirecta) */}
      <pointLight
        color={preset.strip.color}
        intensity={preset.strip.intensity * 5}
        position={[0, 2.7, -3.6]}
        distance={10}
      />

      {/* --- Arquitectura --- */}
      {/* Suelo de piedra pulida */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[40, 40]} />
        <MeshReflectorMaterial
          resolution={mobile ? 512 : 1024}
          blur={[300, 100]}
          mixBlur={1.2}
          mixStrength={mobile ? 1.2 : 1.8}
          roughness={preset.floor.roughness}
          depthScale={1.1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.2}
          color={preset.floor.color}
          metalness={preset.floor.metalness}
        />
      </mesh>

      {/* Pared de fondo */}
      <mesh position={[0, 1.7, -5]}>
        <planeGeometry args={[14, 3.4]} />
        <meshStandardMaterial {...M.plaster} />
      </mesh>
      <WallSlats />

      {/* Pared lateral parcial (esquina / profundidad) */}
      <mesh position={[-6, 1.7, -3]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[4, 3.4]} />
        <meshStandardMaterial {...M.plasterDark} />
      </mesh>

      {/* Soffit / falso techo parcial */}
      <mesh position={[0, 3.0, -2]}>
        <boxGeometry args={[6, 0.18, 5]} />
        <meshStandardMaterial {...M.plasterDark} />
      </mesh>

      {/* Foseado perimetral (luz indirecta) */}
      <mesh position={[0, 2.95, -4.85]}>
        <boxGeometry args={[6, 0.06, 0.06]} />
        <Emissive color={preset.strip.color} intensity={preset.strip.intensity} />
      </mesh>
      <mesh position={[0, 2.88, 0.45]}>
        <boxGeometry args={[6, 0.05, 0.05]} />
        <Emissive color={preset.strip.color} intensity={preset.strip.intensity} />
      </mesh>
      {/* Zócalo de luz (línea baja) */}
      <mesh position={[0, 0.05, -4.86]}>
        <boxGeometry args={[6, 0.04, 0.04]} />
        <Emissive color={preset.strip.color} intensity={preset.strip.intensity * 0.7} />
      </mesh>

      {/* Alfombra (zonificación) */}
      <mesh position={[-0.4, 0.012, -1.6]}>
        <boxGeometry args={[4.4, 0.02, 3.0]} />
        <meshStandardMaterial color="#b3a892" roughness={0.98} />
      </mesh>

      {/* --- Mobiliario: conceptual (por código) o modelo GLB propio --- */}
      {mode === "model" ? (
        <Suspense fallback={null}>
          {/* Si el modelo falla (p. ej. no existe), se muestra el conceptual */}
          <ShowroomErrorBoundary fallback={<ConceptFurniture preset={preset} />}>
            <Model
              url={SHOWROOM_MODEL.url}
              position={SHOWROOM_MODEL.position}
              scale={SHOWROOM_MODEL.scale}
            />
          </ShowroomErrorBoundary>
        </Suspense>
      ) : (
        <ConceptFurniture preset={preset} />
      )}

      {/* Sombra de contacto para anclar el mobiliario */}
      <ContactShadows
        position={[0, 0.02, 0]}
        opacity={0.55}
        scale={16}
        blur={2.5}
        far={3.2}
        color="#000000"
        frames={1}
      />

      {/* Hotspots */}
      {HOTSPOTS.map((h) => (
        <Hotspot key={h.id} label={h.label} note={h.note} position={h.position} />
      ))}

      {/* Cámara acotada: arco frontal, sin romper la composición */}
      <OrbitControls
        ref={controls as never}
        makeDefault
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.55}
        zoomSpeed={0.6}
        minDistance={5}
        maxDistance={11}
        minPolarAngle={0.7}
        maxPolarAngle={1.42}
        minAzimuthAngle={-0.15}
        maxAzimuthAngle={1.3}
        target={[-0.4, 1.0, -1.8]}
      />
    </>
  );
}
