import Reveal from "@/app/components/ui/Reveal";
import Cta from "@/app/components/ui/Cta";
import { hero, cta } from "@/app/lib/content";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Atmósfera: brillo cálido tenue + viñeta, sólo CSS */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 70% 15%, rgba(199,168,103,0.10), transparent 55%), radial-gradient(80% 60% at 15% 100%, rgba(124,98,64,0.10), transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(100% 100% at 50% 0%, transparent 60%, rgba(0,0,0,0.55))",
        }}
      />

      <div className="relative mx-auto w-full max-w-6xl px-6 pt-28 pb-20">
        <Reveal>
          <p className="mb-8 text-xs uppercase tracking-[0.32em] text-muted">
            {hero.eyebrow}
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className="max-w-4xl font-display text-5xl font-light leading-[1.05] tracking-tight text-ivory sm:text-6xl md:text-7xl">
            {hero.title}
          </h1>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-bone">
            {hero.subtitle}
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Cta href={cta.showroom.href} variant="primary">
              {cta.showroom.label}
            </Cta>
            <Cta href={cta.primary.href} variant="outline">
              {cta.primary.label}
            </Cta>
          </div>
        </Reveal>

        <Reveal delay={0.34}>
          <ul className="mt-20 grid max-w-3xl grid-cols-1 gap-px overflow-hidden rounded-lg border border-line-soft sm:grid-cols-3">
            {hero.trust.map((item) => (
              <li
                key={item.title}
                className="bg-panel/40 px-6 py-6 backdrop-blur-sm"
              >
                <p className="font-display text-base text-champagne">
                  {item.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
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
