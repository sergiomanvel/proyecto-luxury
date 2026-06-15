import Reveal from "@/app/components/ui/Reveal";
import Cta from "@/app/components/ui/Cta";
import { hero, cta } from "@/app/lib/content";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[92svh] items-center overflow-hidden"
    >
      {/* Atmósfera de luz: brillo cálido alto-derecha + viñeta inferior (sólo CSS) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 78% 12%, rgba(199,168,103,0.10), transparent 52%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(100% 100% at 50% 0%, transparent 58%, rgba(0,0,0,0.55))",
        }}
      />
      {/* Línea de luz vertical: evoca el foseado del showroom sin imágenes */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[14%] top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-gold/25 to-transparent lg:block"
      />

      <div className="shell relative w-full pt-32 pb-20">
        <div className="grid gap-y-12 lg:grid-cols-12 lg:items-end lg:gap-x-10">
          {/* Columna principal */}
          <div className="lg:col-span-8">
            <Reveal>
              <div className="flex items-center gap-4">
                <span aria-hidden className="h-px w-10 bg-line-strong" />
                <p className="eyebrow">{hero.eyebrow}</p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="display t-display mt-8 max-w-[15ch] text-balance text-ivory">
                {hero.titleLead}{" "}
                <em className="text-champagne">{hero.titleEmphasis}</em>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="measure t-lead mt-8 text-bone">{hero.subtitle}</p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <Cta
                  href={cta.showroom.href}
                  variant="primary"
                  arrow
                  className="w-full sm:w-auto"
                >
                  {cta.showroom.label}
                </Cta>
                <Cta
                  href={cta.primary.href}
                  variant="outline"
                  className="w-full sm:w-auto"
                >
                  {cta.primary.label}
                </Cta>
              </div>
            </Reveal>
          </div>

          {/* Columna lateral: disciplinas del estudio (sidebar editorial) */}
          <Reveal delay={0.3} className="lg:col-span-4">
            <ul className="lg:border-l lg:border-line-soft lg:pl-8">
              {hero.trust.map((item) => (
                <li
                  key={item.title}
                  className="border-t border-line-soft py-4 first:border-t-0 lg:py-5 lg:first:border-t-0"
                >
                  <p className="font-display text-base text-champagne">
                    {item.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {item.note}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
