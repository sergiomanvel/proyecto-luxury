"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { PRESETS } from "./presets";
import type { SceneMode } from "./Scene";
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
  const [mode, setMode] = useState<SceneMode>("concept");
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
    <div>
      {/* Exposición enmarcada con cartela */}
      <div className="rounded-2xl border border-line bg-base/40 p-2 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.8)] sm:p-2.5">
        {/* Cartela superior */}
        <div className="flex items-center justify-between px-3 pb-2 pt-1.5">
          <span className="eyebrow">Showroom · Atmósferas</span>
          <span className="font-display text-sm text-champagne">
            {preset.label}
          </span>
        </div>

        {/* Región del lienzo */}
        <div
          ref={containerRef}
          role="region"
          aria-label="Showroom 3D interactivo"
          aria-describedby="showroom-desc"
          className="relative h-[clamp(440px,68vh,720px)] w-full overflow-hidden rounded-xl border border-line-soft bg-[#0b0a09]"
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
                mode={mode}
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
              {/* Modo de escena: conceptual (por código) o modelo GLB */}
              <div
                role="group"
                aria-label="Modo de escena"
                className="absolute left-3 top-3 z-10 flex gap-1 rounded-full border border-line bg-base/55 p-1 backdrop-blur-md"
              >
                {(
                  [
                    ["concept", "Conceptual"],
                    ["model", "Modelo 3D"],
                  ] as [SceneMode, string][]
                ).map(([value, label]) => {
                  const active = mode === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setMode(value)}
                      aria-pressed={active}
                      className={`rounded-full px-3.5 py-1.5 text-xs tracking-wide transition-colors ${
                        active
                          ? "bg-champagne/20 text-champagne"
                          : "text-bone hover:text-champagne"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* Reencuadrar cámara */}
              <button
                type="button"
                onClick={() => setResetSignal((n) => n + 1)}
                className="absolute right-3 top-3 z-10 rounded-full border border-line bg-base/55 px-4 py-2 text-xs tracking-wide text-bone backdrop-blur-md transition-colors hover:border-gold/50 hover:text-champagne sm:right-4 sm:top-4"
              >
                Reencuadrar
              </button>

              {/* Panel de presets: barra inferior en móvil, panel vertical en escritorio */}
              <div
                role="group"
                aria-label="Atmósferas de iluminación"
                className="absolute inset-x-3 bottom-3 z-10 flex gap-1.5 rounded-xl border border-line bg-base/60 p-1.5 backdrop-blur-md sm:inset-x-auto sm:bottom-4 sm:left-4 sm:flex-col sm:gap-2 sm:p-2"
              >
                {PRESETS.map((p, i) => {
                  const active = i === presetIndex;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPresetIndex(i)}
                      aria-pressed={active}
                      className={`flex min-h-[44px] flex-1 flex-col justify-center rounded-lg px-3 py-2 text-left transition-colors sm:min-w-[11rem] sm:flex-none ${
                        active
                          ? "bg-champagne/15 text-champagne"
                          : "text-bone hover:bg-white/5"
                      }`}
                    >
                      <span className="flex items-center gap-2 text-sm">
                        <span
                          aria-hidden
                          className={`h-1.5 w-1.5 rounded-full ${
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
      <div className="mt-4 flex items-center gap-3">
        <span aria-hidden className="h-px w-6 bg-line-strong" />
        <p className="text-xs text-muted">{showroom.notes}</p>
      </div>
    </div>
  );
}
