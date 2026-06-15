import { Section } from "@/app/components/ui/Section";
import Reveal from "@/app/components/ui/Reveal";
import { showroom } from "@/app/lib/content";
import Showroom3D from "./Showroom3D";

export default function Showroom() {
  return (
    <Section id="showroom">
      {/* Cabecera del centro de la página: título a la izquierda, intro a la
          derecha alineada al pie (gesto compositivo deliberado, una vez). */}
      <div className="grid gap-y-8 lg:grid-cols-12 lg:items-end lg:gap-x-10">
        <div className="lg:col-span-8">
          <Reveal>
            <div className="flex items-center gap-4">
              <span aria-hidden className="h-px w-10 bg-line-strong" />
              <span className="eyebrow">{showroom.eyebrow}</span>
            </div>
            <h2 className="display t-h2 mt-6 max-w-[18ch] text-balance text-ivory">
              {showroom.title}
            </h2>
          </Reveal>
        </div>
        <div className="lg:col-span-4 lg:self-end">
          <Reveal delay={0.1}>
            <p className="t-lead text-bone">{showroom.intro}</p>
          </Reveal>
        </div>
      </div>

      <div className="mt-12 lg:mt-16">
        <Showroom3D />
      </div>
    </Section>
  );
}
