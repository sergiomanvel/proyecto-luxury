"use client";

import { useId, useState, type FormEvent } from "react";
import { contacto } from "@/app/lib/content";

const fieldBase =
  "w-full rounded-lg border border-line bg-panel/60 px-4 py-3 text-ivory placeholder:text-muted/70 transition-colors focus:border-gold/50 focus:outline-none";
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
    <section id="contacto" className="border-t border-line-soft py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <p className="mb-5 text-xs uppercase tracking-[0.32em] text-muted">
              {contacto.eyebrow}
            </p>
            <h2 className="font-display text-3xl font-light leading-[1.15] text-ivory md:text-[2.6rem]">
              {contacto.title}
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-bone">
              {contacto.intro}
            </p>
          </div>

          <div className="md:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate={false}
              className="rounded-xl border border-line bg-elevated/50 p-6 backdrop-blur-sm sm:p-8"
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
                  className="inline-flex items-center justify-center rounded-full bg-champagne px-6 py-3 text-sm font-medium tracking-wide text-base transition-colors duration-300 hover:bg-gold focus-visible:outline-2 focus-visible:outline-offset-3"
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
        </div>
      </div>
    </section>
  );
}
