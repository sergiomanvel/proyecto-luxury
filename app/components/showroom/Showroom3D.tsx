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
    <div>
      <div
        ref={containerRef}
        role="region"
        aria-label="Showroom 3D interactivo"
        aria-describedby="showroom-desc"
        className="relative h-[58vh] min-h-[420px] w-full overflow-hidden rounded-2xl border border-line bg-[#0b0a09]"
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
            <Stage preset={preset} resetSignal={resetSignal} mobile={mobile} />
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
              className="absolute right-4 top-4 z-10 rounded-full border border-line bg-base/50 px-4 py-2 text-xs tracking-wide text-bone backdrop-blur-md transition-colors hover:border-gold/50 hover:text-champagne"
            >
              Reencuadrar
            </button>

            {/* Panel de presets de iluminación */}
            <div
              role="group"
              aria-label="Atmósferas de iluminación"
              className="absolute bottom-4 left-4 z-10 flex flex-col gap-2 rounded-xl border border-line bg-base/55 p-2 backdrop-blur-md"
            >
              {PRESETS.map((p, i) => {
                const active = i === presetIndex;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPresetIndex(i)}
                    aria-pressed={active}
                    className={`flex min-w-[10rem] flex-col rounded-lg px-3 py-2 text-left transition-colors ${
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
                    <span className="mt-0.5 pl-3.5 text-xs leading-snug text-muted">
                      {p.description}
                    </span>
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>

      <p className="mt-4 text-xs text-muted">{showroom.notes}</p>
    </div>
  );
}
