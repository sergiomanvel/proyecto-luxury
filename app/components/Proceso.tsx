import Reveal from "@/app/components/ui/Reveal";
import { proceso } from "@/app/lib/content";

export default function Proceso() {
  return (
    <section id="proceso" className="border-t border-line-soft py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="mb-5 text-xs uppercase tracking-[0.32em] text-muted">
            {proceso.eyebrow}
          </p>
          <h2 className="max-w-2xl font-display text-3xl font-light leading-[1.15] text-ivory md:text-[2.6rem]">
            {proceso.title}
          </h2>
        </Reveal>

        <ol className="mt-16 grid gap-px overflow-hidden rounded-lg border border-line-soft md:grid-cols-5">
          {proceso.steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.07}>
              <li className="flex h-full flex-col bg-panel/40 px-6 py-8">
                <span className="font-display text-sm text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-display text-lg text-ivory">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {step.note}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
