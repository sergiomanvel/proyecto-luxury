import { brand, nav, footer } from "@/app/lib/content";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-panel/30">
      {/* Atmósfera de cierre muy contenida (sólo CSS) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 120% at 50% 120%, rgba(199,168,103,0.06), transparent 60%)",
        }}
      />

      <div className="shell relative py-20 lg:py-28">
        {/* Claim de cierre, con presencia editorial */}
        <p className="display t-h2 max-w-[20ch] text-balance text-ivory">
          {footer.tagline}
        </p>

        {/* Columnas editoriales */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-line-soft pt-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-xl text-ivory">{brand.name}</p>
            <p className="mt-2 eyebrow">Estudio de interiorismo e iluminación</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {footer.availability}
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow">Disciplinas</p>
            <ul className="mt-3 space-y-1.5 text-sm text-bone">
              {footer.disciplines.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>

          <nav aria-label="Pie de página" className="lg:col-span-4">
            <p className="eyebrow">Navegación</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-bone transition-colors hover:text-champagne"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={`mailto:${footer.email}`}
              className="mt-6 inline-block font-display text-base text-champagne underline-offset-4 transition-colors hover:underline"
            >
              {footer.email}
            </a>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line-soft pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {brand.name}
          </p>
          <p className="max-w-md sm:text-right">{footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
