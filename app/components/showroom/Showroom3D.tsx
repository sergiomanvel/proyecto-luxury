"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { PRESETS } from "./presets";
import { showroom } from "@/app/lib/content";
import ShowroomPoster from "./ShowroomPoster";
import ShowroomErrorBoundary from "./ShowroomErrorBoundary";

// El Canvas (three.js) nunca se renderiza en el servidor.
const Stage = dynamic(() => import("./Stage"), {
  ssr: false,
  loading: () => (
    <ShowroomPoster
      title={showroom.loadTitle}
      subtitle={showroom.loadSubtitle}
      spinner
    />
  ),
});

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export default function Showroom3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [presetIndex, setPresetIndex] = useState(0);
  const [resetSignal, setResetSignal] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [mobile, setMobile] = useState(false);

  // Capacidades del dispositivo (solo cliente)
  useEffect(() => {
    setWebgl(hasWebGL());
    setMobile(window.matchMedia("(max-width: 768px)").matches);
  }, []);

  // Monta la escena solo cuando la sección se acerca al viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setMounted(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setMounted(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const preset = PRESETS[presetIndex];
  const sceneReady = webgl === true && mounted;

  return (
    <div className="relative">
      {/* Halo de exposición: la vitrina parece sostenida por su propia luz */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-6 -top-10 bottom-0 z-0"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, rgba(199,168,103,0.08), transparent 70%)",
        }}
      />

      {/* Vitrina enmarcada con cartela de exposición */}
      <div className="relative z-10 rounded-2xl border border-line bg-base/40 p-2.5 shadow-[0_24px_60px_-34px_rgba(0,0,0,0.75)] sm:p-3">
        {/* Cartela: etiqueta + atmósfera activa (nombre serif) + descripción */}
        <div className="flex items-end justify-between gap-4 px-2 pb-3 pt-1.5 sm:px-3">
          <div>
            <span className="eyebrow">Showroom · Atmósferas</span>
            <p className="mt-1.5 font-display text-lg leading-none text-champagne">
              {preset.label}
            </p>
          </div>
          <p className="hidden max-w-[22ch] text-right text-xs leading-relaxed text-muted sm:block">
            {preset.description}
          </p>
        </div>

        {/* Región del lienzo */}
        <div
          ref={containerRef}
          role="region"
          aria-label="Showroom 3D interactivo"
          aria-describedby="showroom-desc"
          className="relative h-[clamp(460px,70vh,760px)] w-full overflow-hidden rounded-xl border border-line-soft bg-[#0b0a09]"
        >
          <p id="showroom-desc" className="sr-only">
            {showroom.a11y}
          </p>

          {webgl === false ? (
            <ShowroomPoster
              title={showroom.errorTitle}
              subtitle={showroom.errorSubtitle}
            />
          ) : sceneReady ? (
            <ShowroomErrorBoundary
              fallback={
                <ShowroomPoster
                  title={showroom.errorTitle}
                  subtitle={showroom.errorSubtitle}
                />
              }
            >
              <Stage
                preset={preset}
                resetSignal={resetSignal}
                mobile={mobile}
              />
            </ShowroomErrorBoundary>
          ) : (
            <ShowroomPoster
              title={showroom.loadTitle}
              subtitle={showroom.loadSubtitle}
              spinner
            />
          )}

          {/* Controles superpuestos (solo si la vista 3D es viable) */}
          {webgl !== false && (
            <>
              {/* Reencuadrar cámara */}
              <button
                type="button"
                onClick={() => setResetSignal((n) => n + 1)}
                className="absolute right-3 top-3 z-10 rounded-full border border-line bg-base/55 px-4 py-2 text-xs tracking-wide text-bone backdrop-blur-md transition-[transform,border-color,color] duration-200 ease-out hover:border-gold/50 hover:text-champagne active:scale-[0.97] sm:right-4 sm:top-4"
              >
                Reencuadrar
              </button>

              {/* Panel de atmósferas: barra inferior en móvil, panel vertical en escritorio */}
              <div
                role="group"
                aria-label="Atmósferas de iluminación"
                className="absolute inset-x-3 bottom-3 z-10 flex gap-1.5 rounded-xl border border-line bg-base/65 p-1.5 backdrop-blur-md sm:inset-x-auto sm:bottom-4 sm:left-4 sm:flex-col sm:gap-1.5 sm:p-2"
              >
                {PRESETS.map((p, i) => {
                  const active = i === presetIndex;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPresetIndex(i)}
                      aria-pressed={active}
                      className={`flex min-h-[44px] flex-1 flex-col justify-center rounded-lg px-3 py-2 text-left transition-colors duration-200 sm:min-w-[12rem] sm:flex-none ${
                        active
                          ? "bg-champagne/15 text-champagne ring-1 ring-inset ring-gold/25"
                          : "text-bone hover:bg-white/5"
                      }`}
                    >
                      <span className="flex items-center gap-2 text-sm">
                        <span
                          aria-hidden
                          className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
                            active ? "bg-champagne" : "bg-muted"
                          }`}
                        />
                        {p.label}
                      </span>
                      <span className="mt-0.5 hidden pl-3.5 text-xs leading-snug text-muted sm:block">
                        {p.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Pie / instrucciones de interacción */}
      <div className="relative mt-5 flex items-center gap-3">
        <span aria-hidden className="h-px w-8 bg-line-strong" />
        <p className="text-xs tracking-wide text-muted">{showroom.notes}</p>
      </div>
    </div>
  );
}
