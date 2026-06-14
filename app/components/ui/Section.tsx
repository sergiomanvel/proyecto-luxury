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
      className={`scroll-mt-24 py-20 sm:py-28 lg:py-36 ${className}`}
    >
      <div className="shell">{children}</div>
    </section>
  );
}

/**
 * Cabecera editorial: regla superior tenue + etiqueta/numeral discretos
 * + título. Todo en una sola columna, alineado al borde del contenedor
 * (mismo eje izquierdo que el cuerpo de la sección).
 */
export function SectionHeader({
  index,
  label,
  title,
  intro,
}: {
  index: string;
  label: string;
  title: string;
  intro?: string;
}) {
  return (
    <Reveal>
      <header className="border-t border-line-soft pt-6">
        <div className="flex items-center gap-3">
          <span aria-hidden className="numeral text-[0.8rem]">
            {index}
          </span>
          <span className="eyebrow">{label}</span>
        </div>
        <h2 className="display t-h2 mt-5 max-w-3xl text-balance text-ivory">
          {title}
        </h2>
        {intro && (
          <p className="measure mt-5 text-lg leading-relaxed text-bone">
            {intro}
          </p>
        )}
      </header>
    </Reveal>
  );
}
