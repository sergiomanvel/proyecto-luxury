"use client";

import { Canvas } from "@react-three/fiber";
import Scene, { type SceneMode } from "./Scene";
import type { LightPreset } from "./presets";

type StageProps = {
  preset: LightPreset;
  resetSignal: number;
  mobile: boolean;
  mode: SceneMode;
};

/**
 * Contiene el Canvas. Se importa de forma dinámica con ssr:false desde
 * Showroom3D, de modo que three.js nunca se ejecuta en el servidor.
 * frameloop="demand": solo renderiza al interactuar o cambiar de preset.
 */
export default function Stage({ preset, resetSignal, mobile, mode }: StageProps) {
  // Cámara ligeramente elevada; en móvil se retranquea y abre algo el campo
  // para que el espacio completo quepa sin deformación.
  const camera = mobile
    ? { position: [7.6, 4.0, 8.8] as [number, number, number], fov: 46 }
    : { position: [6.2, 3.3, 7.2] as [number, number, number], fov: 40 };

  return (
    <Canvas
      frameloop="demand"
      dpr={[1, mobile ? 1.5 : 2]}
      camera={camera}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      className="!absolute inset-0"
    >
      <Scene
        preset={preset}
        resetSignal={resetSignal}
        mobile={mobile}
        mode={mode}
      />
    </Canvas>
  );
}
