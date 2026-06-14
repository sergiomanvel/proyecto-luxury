import { Section, SectionHeader } from "@/app/components/ui/Section";
import Reveal from "@/app/components/ui/Reveal";
import { concepto } from "@/app/lib/content";

export default function Concepto() {
  return (
    <Section id="concepto">
      <SectionHeader
        index="01"
        label={concepto.eyebrow}
        title={concepto.title}
        intro={concepto.lead}
      />

      <dl className="mt-14 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-3">
        {concepto.pillars.map((pillar, i) => (
          <Reveal key={pillar.title} delay={i * 0.08}>
            <div className="border-t border-line pt-6">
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
    </Section>
  );
}
