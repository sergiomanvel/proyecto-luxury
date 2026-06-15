import { Section, SectionHeader } from "@/app/components/ui/Section";
import Reveal from "@/app/components/ui/Reveal";
import { proceso } from "@/app/lib/content";

export default function Proceso() {
  return (
    <Section id="proceso">
      <SectionHeader label={proceso.eyebrow} title={proceso.title} />

      {/* Timeline sobrio: cada paso es un nodo sobre su propia baseline.
          Los numerales SÍ aportan aquí (secuencia real del método). */}
      <ol className="mt-16 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
        {proceso.steps.map((step, i) => (
          <Reveal key={step.title} delay={i * 0.06}>
            <li className="relative border-t border-line pt-6">
              <span
                aria-hidden
                className="absolute left-0 top-0 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-gold"
              />
              <span className="numeral text-sm">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-display text-lg text-ivory">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {step.note}
              </p>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
