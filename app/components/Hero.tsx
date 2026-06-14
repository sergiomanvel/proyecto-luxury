import Reveal from "@/app/components/ui/Reveal";
import Cta from "@/app/components/ui/Cta";
import { hero, cta } from "@/app/lib/content";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[90svh] items-center overflow-hidden"
    >
      {/* Atmósfera contenida: un brillo cálido tenue + viñeta, sólo CSS */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(110% 80% at 75% 18%, rgba(199,168,103,0.08), transparent 55%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(100% 100% at 50% 0%, transparent 60%, rgba(0,0,0,0.5))",
        }}
      />

      <div className="shell relative w-full pt-28 pb-24">
        <Reveal>
          <div className="mb-8 flex items-center gap-4">
            <span aria-hidden className="h-px w-8 bg-line-strong" />
            <p className="eyebrow">{hero.eyebrow}</p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className="display t-hero max-w-[16ch] text-balance text-ivory">
            {hero.title}
          </h1>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="measure mt-7 text-lg leading-relaxed text-bone">
            {hero.subtitle}
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Cta
              href={cta.showroom.href}
              variant="primary"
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

        <Reveal delay={0.34}>
          <ul className="mt-16 grid grid-cols-1 border-t border-line-soft sm:mt-20 sm:grid-cols-3">
            {hero.trust.map((item, i) => (
              <li
                key={item.title}
                className={`py-5 sm:py-0 ${
                  i > 0 ? "border-t border-line-soft sm:border-t-0" : ""
                } sm:border-l sm:border-line-soft sm:px-6 sm:py-1 sm:first:border-l-0 sm:first:pl-0`}
              >
                <p className="font-display text-[0.95rem] text-champagne">
                  {item.title}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {item.note}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
