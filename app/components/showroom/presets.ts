/**
 * Presets de iluminación del showroom (salón lounge luxury).
 * Iluminación por capas: ambiente + hemisférica + key direccional (luz
 * natural) + foseado emisivo + acento sobre listones + cálida baja.
 * Sin assets externos: todo es luz + material.
 */

export type Vec3 = [number, number, number];

export type LightPreset = {
  id: string;
  label: string;
  description: string;
  background: string;
  fog: { color: string; near: number; far: number };
  hemi: { sky: string; ground: string; intensity: number };
  ambient: { color: string; intensity: number };
  key: { color: string; intensity: number; position: Vec3 };
  accent: { color: string; intensity: number; position: Vec3 };
  fill: { color: string; intensity: number; position: Vec3 };
  strip: { color: string; intensity: number };
  lamp: { color: string; intensity: number };
  floor: { color: string; metalness: number; roughness: number };
};

const ACCENT_POS: Vec3 = [0, 2.95, -3.4];
const FILL_POS: Vec3 = [-2.4, 1.45, -2.0];

export const PRESETS: LightPreset[] = [
  {
    id: "natural",
    label: "Luz natural",
    description: "Luz de día, neutra y serena. Sombras suaves.",
    background: "#1c1e22",
    fog: { color: "#1b1d21", near: 10, far: 32 },
    hemi: { sky: "#dfe7f0", ground: "#4a4338", intensity: 1.3 },
    ambient: { color: "#cdd6e0", intensity: 1.3 },
    key: { color: "#fff4e2", intensity: 3.4, position: [7, 8, 4] },
    accent: { color: "#ffffff", intensity: 6, position: ACCENT_POS },
    fill: { color: "#ffe9c8", intensity: 14, position: FILL_POS },
    strip: { color: "#e6ddcb", intensity: 1.2 },
    lamp: { color: "#fff1da", intensity: 1.2 },
    floor: { color: "#857a68", metalness: 0.1, roughness: 0.62 },
  },
  {
    id: "calido",
    label: "Ambiente cálido",
    description: "Atmósfera íntima y dorada. Luz indirecta protagonista.",
    background: "#1a130c",
    fog: { color: "#180f08", near: 8, far: 28 },
    hemi: { sky: "#ffd9a8", ground: "#3a2a1a", intensity: 1.0 },
    ambient: { color: "#5a4530", intensity: 1.05 },
    key: { color: "#ffb46b", intensity: 2.6, position: [6, 5, 3] },
    accent: { color: "#ffc38a", intensity: 12, position: ACCENT_POS },
    fill: { color: "#ff9a4d", intensity: 20, position: FILL_POS },
    strip: { color: "#ffb061", intensity: 2.3 },
    lamp: { color: "#ffca87", intensity: 2.0 },
    floor: { color: "#6f6151", metalness: 0.12, roughness: 0.5 },
  },
  {
    id: "nocturno",
    label: "Escena nocturna",
    description: "Penumbra y acento. La luz dirige la mirada.",
    background: "#101218",
    fog: { color: "#0c0e13", near: 7, far: 26 },
    hemi: { sky: "#3a4660", ground: "#241a10", intensity: 0.9 },
    ambient: { color: "#26303f", intensity: 0.95 },
    key: { color: "#a8bbdb", intensity: 1.7, position: [5, 7, 3] },
    accent: { color: "#ffd9a0", intensity: 30, position: ACCENT_POS },
    fill: { color: "#c79657", intensity: 18, position: FILL_POS },
    strip: { color: "#d2933f", intensity: 2.6 },
    lamp: { color: "#ffc07a", intensity: 2.8 },
    floor: { color: "#4a4236", metalness: 0.14, roughness: 0.42 },
  },
];

export const HOTSPOTS: {
  id: string;
  label: string;
  note: string;
  position: Vec3;
}[] = [
  {
    id: "indirecta",
    label: "Luz indirecta",
    note: "Un foseado perimetral oculto baña el techo y la pared, sin deslumbrar.",
    position: [-1.2, 2.82, -4.6],
  },
  {
    id: "materiales",
    label: "Materiales nobles",
    note: "Travertino, madera oscura y textiles marfil: cálidos y al tacto.",
    position: [-0.6, 0.55, -1.45],
  },
  {
    id: "lounge",
    label: "Zona lounge",
    note: "Sofá modular y butaca componen una agrupación serena de conversación.",
    position: [-0.8, 1.0, -2.5],
  },
];
