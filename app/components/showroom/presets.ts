/**
 * Presets de iluminación del showroom.
 * Cada preset reconfigura color, intensidad y temperatura de la escena.
 * Valores pensados para una instalación lumínica abstracta (sin modelos GLB).
 * No dependen de ningún asset externo: todo es luz + material emisivo.
 *
 * Nota: sin mapa de entorno (IBL) el relleno lo aporta la luz hemisférica.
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

export const PRESETS: LightPreset[] = [
  {
    id: "natural",
    label: "Luz natural",
    description: "Luz de día, neutra y serena. Volumen sin dureza.",
    background: "#1c1e22",
    fog: { color: "#1b1d21", near: 10, far: 34 },
    hemi: { sky: "#dfe7f0", ground: "#3a342c", intensity: 1.4 },
    ambient: { color: "#cdd6e0", intensity: 1.4 },
    key: { color: "#fff4e2", intensity: 3.6, position: [6, 8, 4] },
    accent: { color: "#ffffff", intensity: 0, position: [3, 3, -2.4] },
    fill: { color: "#ffe9c8", intensity: 12, position: [-2.2, 1.8, 1.5] },
    strip: { color: "#e2e8ef", intensity: 1.3 },
    lamp: { color: "#fff1da", intensity: 1.2 },
    floor: { color: "#15161a", metalness: 0.15, roughness: 0.5 },
  },
  {
    id: "calido",
    label: "Ambiente cálido",
    description: "Atmósfera íntima, dorada. La hora tranquila del día.",
    background: "#1a130c",
    fog: { color: "#180f08", near: 8, far: 28 },
    hemi: { sky: "#ffd9a8", ground: "#3a2a1a", intensity: 1.0 },
    ambient: { color: "#5a4530", intensity: 1.1 },
    key: { color: "#ffb46b", intensity: 2.8, position: [5, 4.5, 3] },
    accent: { color: "#ffc38a", intensity: 14, position: [3, 2.6, -2.4] },
    fill: { color: "#ff9a4d", intensity: 20, position: [-2.2, 1.6, 1.4] },
    strip: { color: "#ffb061", intensity: 2.4 },
    lamp: { color: "#ffca87", intensity: 2.0 },
    floor: { color: "#17110b", metalness: 0.2, roughness: 0.4 },
  },
  {
    id: "nocturno",
    label: "Escena nocturna",
    description: "Penumbra y acento. La luz dirige la mirada.",
    background: "#101218",
    fog: { color: "#0c0e13", near: 7, far: 28 },
    hemi: { sky: "#3a4660", ground: "#241a10", intensity: 0.95 },
    ambient: { color: "#26303f", intensity: 1.0 },
    key: { color: "#a8bbdb", intensity: 1.9, position: [4, 7, 3] },
    accent: { color: "#ffd9a0", intensity: 34, position: [2.6, 3, -2.2] },
    fill: { color: "#c79657", intensity: 19, position: [-2, 1.4, 1.2] },
    strip: { color: "#d2933f", intensity: 2.7 },
    lamp: { color: "#ffc07a", intensity: 2.9 },
    floor: { color: "#0d0f14", metalness: 0.3, roughness: 0.38 },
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
    note: "Una línea de luz oculta baña la pared y suaviza el contraste.",
    position: [-2.4, 0.55, -3.5],
  },
  {
    id: "materiales",
    label: "Materiales nobles",
    note: "Superficies mate y cálidas que se reconocen al tacto.",
    position: [0.1, 0.55, 0.35],
  },
  {
    id: "descanso",
    label: "Zona de descanso",
    note: "Un volumen sereno, pensado para la pausa y la conversación.",
    position: [0, 1.05, -0.25],
  },
];
