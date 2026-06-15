"use client";

import { useEffect, useState } from "react";
import { brand, nav, cta } from "@/app/lib/content";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Bloquea el scroll del fondo cuando el menú móvil está abierto
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled || open
          ? "border-b border-line-soft bg-base/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="shell flex h-20 items-center justify-between">
        <a
          href="#top"
          className="font-display text-lg tracking-tight text-ivory"
          aria-label={`${brand.name} — inicio`}
        >
          {brand.name}
        </a>

        {/* Navegación escritorio */}
        <nav
          aria-label="Principal"
          className="hidden items-center gap-9 md:flex"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-bone transition-colors hover:text-champagne"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={cta.primary.href}
          className="hidden rounded-full border border-line px-5 py-2.5 text-sm text-ivory transition-[transform,border-color,color] duration-200 ease-out hover:border-gold/60 hover:text-champagne active:scale-[0.97] md:inline-flex"
        >
          {cta.primary.label}
        </a>

        {/* Botón menú móvil */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center text-ivory md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-6">
            <span
              className={`absolute left-0 top-0 h-px w-6 bg-current transition-transform duration-300 ${
                open ? "translate-y-1.5 rotate-45" : ""
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 h-px w-6 bg-current transition-transform duration-300 ${
                open ? "-translate-y-1.5 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {/* Panel móvil */}
      <div
        id="mobile-nav"
        className={`overflow-hidden border-t border-line-soft bg-base/95 backdrop-blur-md transition-[max-height] duration-500 md:hidden ${
          open ? "max-h-96" : "max-h-0 border-transparent"
        }`}
      >
        <nav
          aria-label="Principal móvil"
          className="shell flex flex-col gap-1 py-6"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="py-3 text-base text-bone transition-colors hover:text-champagne"
            >
              {item.label}
            </a>
          ))}
          <a
            href={cta.primary.href}
            onClick={() => setOpen(false)}
            className="mt-3 inline-flex items-center justify-center rounded-full bg-champagne px-5 py-3 text-sm font-medium text-base transition-[transform,background-color] duration-200 ease-out hover:bg-gold active:scale-[0.98]"
          >
            {cta.primary.label}
          </a>
        </nav>
      </div>
    </header>
  );
}
