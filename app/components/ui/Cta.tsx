import type { AnchorHTMLAttributes, ReactNode } from "react";

type CtaProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "outline";
  arrow?: boolean;
  children: ReactNode;
};

const base =
  "group inline-flex min-h-[3rem] items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm tracking-wide transition-[transform,background-color,border-color,color] duration-200 ease-out active:scale-[0.98]";

const variants = {
  primary:
    "bg-champagne text-base font-medium hover:bg-gold shadow-[0_1px_22px_-14px_rgba(199,168,103,0.45)]",
  outline:
    "border border-line text-ivory hover:border-gold/60 hover:text-champagne",
} as const;

/** Flecha fina (primitiva, no ícono de librería) que se desplaza en hover. */
function Arrow() {
  return (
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
  );
}

/** Enlace de acción con estilo coherente (CTA principal / secundario). */
export default function Cta({
  variant = "primary",
  arrow = false,
  className = "",
  children,
  ...props
}: CtaProps) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
      {arrow && <Arrow />}
    </a>
  );
}
