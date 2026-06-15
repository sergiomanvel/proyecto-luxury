import { Section } from "@/app/components/ui/Section";
import Reveal from "@/app/components/ui/Reveal";
import { concepto } from "@/app/lib/content";

export default function Concepto() {
  return (
    <Section id="concepto">
      {/* Cabecera de manifiesto: título grande a la izquierda, lead
          desplazado abajo-derecha (asimetría controlada). */}
      <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-7">
          <Reveal>
            <div className="flex items-center gap-4">
              <span aria-hidden className="h-px w-10 bg-line-strong" />
              <span className="eyebrow">{concepto.eyebrow}</span>
            </div>
            <h2 className="display t-h2 mt-6 max-w-[16ch] text-balance text-ivory">
              {concepto.title}
            </h2>
          </Reveal>
        </div>
        <div className="lg:col-span-5 lg:self-end">
          <Reveal delay={0.1}>
            <p className="t-lead text-bone">{concepto.lead}</p>
          </Reveal>
        </div>
      </div>

      {/* Pilares como columnas editoriales separadas por hairlines verticales */}
      <div className="mt-16 grid grid-cols-1 border-t border-line sm:mt-20 sm:grid-cols-3">
        {concepto.pillars.map((pillar, i) => (
          <Reveal key={pillar.title} delay={i * 0.08}>
            <div
              className={`py-7 sm:py-9 ${
                i > 0
                  ? "border-t border-line-soft sm:border-t-0 sm:border-l sm:border-line-soft sm:pl-8"
                  : ""
              } ${i < concepto.pillars.length - 1 ? "sm:pr-8" : ""}`}
            >
              <h3 className="font-display text-2xl text-champagne">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {pillar.note}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
