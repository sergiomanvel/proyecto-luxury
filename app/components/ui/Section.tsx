import type { ReactNode } from "react";
import Reveal from "@/app/components/ui/Reveal";

/** Contenedor de sección con ritmo vertical y gutters consistentes. */
export function Section({
  id,
  children,
  className = "",
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 py-24 sm:py-28 lg:py-36 ${className}`}
    >
      <div className="shell">{children}</div>
    </section>
  );
}

/**
 * Cabecera editorial: tick arquitectónico + etiqueta discreta + título de
 * presencia + entrada opcional en medida de lectura. Una sola columna,
 * alineada al borde izquierdo del contenedor.
 */
export function SectionHeader({
  label,
  title,
  intro,
}: {
  label: string;
  title: string;
  intro?: string;
}) {
  return (
    <Reveal>
      <header>
        <div className="flex items-center gap-4">
          <span aria-hidden className="h-px w-10 bg-line-strong" />
          <span className="eyebrow">{label}</span>
        </div>
        <h2 className="display t-h2 mt-6 max-w-[20ch] text-balance text-ivory">
          {title}
        </h2>
        {intro && <p className="measure t-lead mt-6 text-bone">{intro}</p>}
      </header>
    </Reveal>
  );
}
