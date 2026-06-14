import { brand, nav, footer } from "@/app/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-line-soft bg-panel/40">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="font-display text-xl text-ivory">{brand.name}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {footer.tagline}
            </p>
          </div>

          <nav aria-label="Pie de página">
            <ul className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-1">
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
