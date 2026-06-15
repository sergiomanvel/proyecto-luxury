import type { AnchorHTMLAttributes } from "react";

type CtaProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "outline";
};

const base =
  "inline-flex min-h-[3rem] items-center justify-center rounded-full px-7 py-3.5 text-sm tracking-wide transition-[transform,background-color,border-color,color] duration-200 ease-out active:scale-[0.98]";

const variants = {
  primary:
    "bg-champagne text-base font-medium hover:bg-gold shadow-[0_1px_22px_-14px_rgba(199,168,103,0.45)]",
  outline:
    "border border-line text-ivory hover:border-gold/60 hover:text-champagne",
} as const;

/** Enlace de acción con estilo coherente (CTA principal / secundario). */
export default function Cta({
  variant = "primary",
  className = "",
  children,
  ...props
}: CtaProps) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </a>
  );
}
