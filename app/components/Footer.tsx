import { brand, nav, footer } from "@/app/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-panel/30">
      <div className="shell py-16 lg:py-20">
        <p className="display max-w-2xl text-balance text-2xl text-ivory sm:text-3xl">
          {footer.tagline}
        </p>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="font-display text-xl text-ivory">{brand.name}</p>
            <p className="mt-2 eyebrow">
              Estudio de interiorismo e iluminación
            </p>
          </div>

          <nav aria-label="Pie de página" className="md:col-span-6">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 md:justify-end">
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
