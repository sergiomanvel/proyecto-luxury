import Reveal from "@/app/components/ui/Reveal";
import { concepto } from "@/app/lib/content";

export default function Concepto() {
  return (
    <section id="concepto" className="border-t border-line-soft py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <Reveal>
              <p className="mb-5 text-xs uppercase tracking-[0.32em] text-muted">
                {concepto.eyebrow}
              </p>
              <h2 className="font-display text-3xl font-light leading-[1.15] text-ivory md:text-[2.6rem]">
                {concepto.title}
              </h2>
            </Reveal>
          </div>

          <div className="md:col-span-7">
            <Reveal delay={0.1}>
              <p className="max-w-xl text-lg leading-relaxed text-bone">
                {concepto.lead}
              </p>
            </Reveal>

            <dl className="mt-14 grid gap-px overflow-hidden rounded-lg border border-line-soft sm:grid-cols-3">
              {concepto.pillars.map((pillar, i) => (
                <Reveal key={pillar.title} delay={0.12 + i * 0.08}>
                  <div className="h-full bg-panel/40 px-6 py-7">
                    <dt className="font-display text-lg text-champagne">
                      {pillar.title}
                    </dt>
                    <dd className="mt-3 text-sm leading-relaxed text-muted">
                      {pillar.note}
                    </dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
