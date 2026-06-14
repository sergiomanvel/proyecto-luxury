import { Section, SectionHeader } from "@/app/components/ui/Section";
import Reveal from "@/app/components/ui/Reveal";
import { iluminacion } from "@/app/lib/content";

export default function Iluminacion() {
  return (
    <Section id="iluminacion">
      <SectionHeader
        index="03"
        label={iluminacion.eyebrow}
        title={iluminacion.title}
        intro={iluminacion.intro}
      />

      <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {iluminacion.cards.map((card, i) => (
          <Reveal key={card.title} delay={i * 0.07}>
            <article className="group flex h-full flex-col rounded-xl border border-line bg-elevated/50 p-7 backdrop-blur-sm transition-colors duration-500 hover:border-gold/45">
              <span aria-hidden className="numeral text-sm">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div
                aria-hidden
                className="mt-5 h-px w-10 bg-gradient-to-r from-gold/70 to-transparent transition-all duration-500 group-hover:w-16"
              />
              <h3 className="mt-5 font-display text-xl text-ivory">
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
