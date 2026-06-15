"use client";

import { useId, useState, type FormEvent } from "react";
import { Section } from "@/app/components/ui/Section";
import Reveal from "@/app/components/ui/Reveal";
import { contacto } from "@/app/lib/content";

const fieldBase =
  "w-full rounded-lg border border-line-soft bg-panel/60 px-4 py-3.5 text-ivory placeholder:text-muted/70 transition-colors duration-200 focus:border-gold/50 focus:outline-none";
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
      <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-12">
        {/* Invitación (izquierda) */}
        <div className="lg:col-span-5">
          <Reveal>
            <div className="flex items-center gap-4">
              <span aria-hidden className="h-px w-10 bg-line-strong" />
              <span className="eyebrow">{contacto.eyebrow}</span>
            </div>
            <h2 className="display t-h2 mt-6 max-w-[14ch] text-balance text-ivory">
              {contacto.title}
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-bone">
              {contacto.aside.lead}
            </p>

            <dl className="mt-10 border-t border-line-soft">
              {contacto.aside.items.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline justify-between gap-6 border-b border-line-soft py-4"
                >
                  <dt className="eyebrow">{item.label}</dt>
                  <dd className="text-right text-sm text-bone">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Formulario (derecha) */}
        <div className="lg:col-span-7">
          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-line-soft bg-elevated/30 p-6 sm:p-8"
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
                  className="group inline-flex min-h-[3rem] w-full items-center justify-center gap-2.5 rounded-full bg-champagne px-7 py-3.5 text-sm font-medium tracking-wide text-base transition-[transform,background-color] duration-200 ease-out hover:bg-gold active:scale-[0.98] sm:w-auto"
                >
                  {contacto.submitLabel}
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden
                    className="transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                  >
                    <path
                      d="M2.5 7h8.5M7.5 3.5 11 7l-3.5 3.5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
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
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
