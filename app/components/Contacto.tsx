"use client";

import { useId, useState, type FormEvent } from "react";
import { Section, SectionHeader } from "@/app/components/ui/Section";
import { contacto } from "@/app/lib/content";

const fieldBase =
  "w-full rounded-lg border border-line bg-panel/60 px-4 py-3.5 text-ivory placeholder:text-muted/70 transition-colors focus:border-gold/50 focus:outline-none";
const labelBase = "mb-2 block text-sm text-bone";

export default function Contacto() {
  const [sent, setSent] = useState(false);
  const uid = useId();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    // Demo: no se envía nada a ningún backend.
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  }

  return (
    <Section id="contacto">
      <SectionHeader
        index="05"
        label={contacto.eyebrow}
        title={contacto.title}
        intro={contacto.intro}
      />

      <div className="mt-12">
        <form
          onSubmit={handleSubmit}
          className="max-w-2xl rounded-2xl border border-line bg-elevated/40 p-6 backdrop-blur-sm sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor={`${uid}-nombre`} className={labelBase}>
                Nombre
              </label>
              <input
                id={`${uid}-nombre`}
                name="nombre"
                type="text"
                autoComplete="name"
                required
                placeholder="Tu nombre"
                className={fieldBase}
              />
            </div>
            <div>
              <label htmlFor={`${uid}-email`} className={labelBase}>
                Email
              </label>
              <input
                id={`${uid}-email`}
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="tu@correo.com"
                className={fieldBase}
              />
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor={`${uid}-tipo`} className={labelBase}>
              Tipo de proyecto
            </label>
            <select
              id={`${uid}-tipo`}
              name="tipo"
              defaultValue=""
              required
              className={`${fieldBase} appearance-none`}
            >
              <option value="" disabled>
                Selecciona una opción
              </option>
              {contacto.projectTypes.map((t) => (
                <option key={t} value={t} className="bg-panel text-ivory">
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-5">
            <label htmlFor={`${uid}-mensaje`} className={labelBase}>
              Mensaje
            </label>
            <textarea
              id={`${uid}-mensaje`}
              name="mensaje"
              rows={4}
              required
              placeholder="Cuéntanos el espacio y la intención."
              className={`${fieldBase} resize-none`}
            />
          </div>

          <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
            <button
              type="submit"
              className="inline-flex min-h-[3rem] w-full items-center justify-center rounded-full bg-champagne px-7 py-3.5 text-sm font-medium tracking-wide text-base transition-colors duration-300 hover:bg-gold focus-visible:outline-2 focus-visible:outline-offset-3 sm:w-auto"
            >
              {contacto.submitLabel}
            </button>

            <p
              role="status"
              aria-live="polite"
              className={`text-sm leading-relaxed text-champagne transition-opacity duration-500 ${
                sent ? "opacity-100" : "opacity-0"
              }`}
            >
              {sent ? contacto.success : ""}
            </p>
          </div>
        </form>
      </div>
    </Section>
  );
}
