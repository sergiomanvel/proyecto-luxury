import Reveal from "@/app/components/ui/Reveal";
import { showroom } from "@/app/lib/content";
import Showroom3D from "./Showroom3D";

export default function Showroom() {
  return (
    <section id="showroom" className="border-t border-line-soft py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="mb-5 text-xs uppercase tracking-[0.32em] text-muted">
            {showroom.eyebrow}
          </p>
          <h2 className="max-w-2xl font-display text-3xl font-light leading-[1.15] text-ivory md:text-[2.6rem]">
            {showroom.title}
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-bone">
            {showroom.intro}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12">
            <Showroom3D />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
