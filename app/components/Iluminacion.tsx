import { Section, SectionHeader } from "@/app/components/ui/Section";
import Reveal from "@/app/components/ui/Reveal";
import { iluminacion } from "@/app/lib/content";

export default function Iluminacion() {
  return (
    <Section id="iluminacion">
      <SectionHeader
        label={iluminacion.eyebrow}
        title={iluminacion.title}
        intro={iluminacion.intro}
      />

      {/* Fichas editoriales: sin numeral falso. Línea de acento que crece y
          lift sutil en hover. Radio contenido, sin glass ni sombra grande. */}
      <div className="mt-14 grid grid-cols-1 gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
        {iluminacion.cards.map((card, i) => (
          <Reveal key={card.title} delay={i * 0.07}>
            <article className="group flex h-full flex-col rounded-xl border border-line-soft bg-elevated/40 p-6 transition-[border-color,background-color,transform] duration-300 ease-out hover:-translate-y-0.5 hover:border-gold/40 hover:bg-elevated/70 lg:p-7">
              <div
                aria-hidden
                className="h-px w-10 bg-gradient-to-r from-gold/80 to-transparent transition-[width] duration-300 ease-out group-hover:w-16"
              />
              <h3 className="mt-6 font-display text-xl text-ivory">
                {card.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {card.note}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
