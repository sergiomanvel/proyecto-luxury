import type { Vec3 } from "./presets";

/**
 * Modelo 3D propio que se carga en el showroom (modo "Modelo 3D").
 * Coloca tus .glb en public/models/ y apunta aquí.
 * Ajusta position/scale según el tamaño real de tu modelo.
 */
export const SHOWROOM_MODEL: {
  url: string;
  label: string;
  position: Vec3;
  scale: number;
} = {
  url: "/models/example-pouf.glb",
  label: "Modelo de ejemplo",
  position: [-0.4, 0, -1.6],
  scale: 1,
};
