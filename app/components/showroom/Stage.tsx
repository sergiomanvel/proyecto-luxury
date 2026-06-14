"use client";

import { Canvas } from "@react-three/fiber";
import Scene from "./Scene";
import type { LightPreset } from "./presets";

type StageProps = {
  preset: LightPreset;
  resetSignal: number;
  mobile: boolean;
};

/**
 * Contiene el Canvas. Se importa de forma dinámica con ssr:false desde
 * Showroom3D, de modo que three.js nunca se ejecuta en el servidor.
 * frameloop="demand": solo renderiza al interactuar o cambiar de preset.
 */
export default function Stage({ preset, resetSignal, mobile }: StageProps) {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, mobile ? 1.5 : 2]}
      camera={{ position: [5, 2.2, 6.5], fov: 42 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      className="!absolute inset-0"
    >
      <Scene preset={preset} resetSignal={resetSignal} mobile={mobile} />
    </Canvas>
  );
}
