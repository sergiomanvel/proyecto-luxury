"use client";

import { useEffect } from "react";
import { useGLTF } from "@react-three/drei";
import { invalidate } from "@react-three/fiber";
import type { Vec3 } from "./presets";

type ModelProps = {
  url: string;
  position?: Vec3;
  scale?: number;
};

/**
 * Carga un modelo GLB propio. Suspende mientras descarga (envuélvelo en
 * <Suspense>). Con frameloop="demand" hay que repintar al terminar de
 * cargar, de ahí el invalidate().
 */
export default function Model({ url, position = [0, 0, 0], scale = 1 }: ModelProps) {
  const { scene } = useGLTF(url);

  useEffect(() => {
    invalidate();
  }, [scene]);

  return <primitive object={scene} position={position} scale={scale} />;
}
