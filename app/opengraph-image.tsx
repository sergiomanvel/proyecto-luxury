import { ImageResponse } from "next/og";

export const alt = "Materia & Luz — Interiorismo sensorial e iluminación";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Imagen de compartición generada en build (sin assets externos).
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background:
            "radial-gradient(120% 90% at 75% 15%, rgba(199,168,103,0.18), transparent 55%), #080807",
          color: "#ece7dc",
        }}
      >
        <div
          style={{
            fontSize: 30,
            letterSpacing: 8,
            textTransform: "uppercase",
            color: "#8a8278",
          }}
        >
          Estudio de interiorismo e iluminación
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, maxWidth: 900 }}>
            El espacio empieza donde llega la luz.
          </div>
          <div style={{ fontSize: 34, color: "#ddccab" }}>Materia &amp; Luz</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
