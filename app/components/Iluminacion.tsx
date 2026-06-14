import Reveal from "@/app/components/ui/Reveal";
import { iluminacion } from "@/app/lib/content";

export default function Iluminacion() {
  return (
    <section
      id="iluminacion"
      className="border-t border-line-soft py-28 md:py-40"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="mb-5 text-xs uppercase tracking-[0.32em] text-muted">
            {iluminacion.eyebrow}
          </p>
          <h2 className="max-w-2xl font-display text-3xl font-light leading-[1.15] text-ivory md:text-[2.6rem]">
            {iluminacion.title}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-bone">
            {iluminacion.intro}
          </p>
        </Reveal>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {iluminacion.cards.map((card, i) => (
            <Reveal key={card.title} delay={i * 0.08}>
              <article className="group h-full rounded-xl border border-line bg-elevated/60 p-7 backdrop-blur-sm transition-colors duration-500 hover:border-gold/40">
                <div
                  aria-hidden
                  className="mb-6 h-px w-10 bg-gradient-to-r from-gold/70 to-transparent transition-all duration-500 group-hover:w-16"
                />
                <h3 className="font-display text-xl text-ivory">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {card.note}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
