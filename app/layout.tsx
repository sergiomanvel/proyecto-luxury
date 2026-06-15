import type { Metadata, Viewport } from "next";
import { Fraunces, Geist } from "next/font/google";
import { brand } from "@/app/lib/content";
import "./globals.css";

// Serif editorial para titulares (pesos y cursiva real para el énfasis)
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400"],
  style: ["normal", "italic"],
});

// Sans limpia para interfaz
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://materiayluz.example"),
  title: {
    default: "Materia & Luz — Interiorismo sensorial e iluminación",
    template: "%s · Materia & Luz",
  },
  description:
    "Estudio de interiorismo e iluminación. Diseñamos espacios donde la luz, los materiales y la proporción crean ambientes elegantes y memorables. Showroom 3D interactivo.",
  keywords: [
    "interiorismo",
    "iluminación",
    "diseño lumínico",
    "showroom 3D",
    "espacios premium",
    "luz indirecta",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "/",
    title: "Materia & Luz — Interiorismo sensorial e iluminación",
    description:
      "Espacios que se viven con calma. Explora un showroom 3D conceptual con tres atmósferas de iluminación.",
    siteName: "Materia & Luz",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#080807",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: brand.name,
  description: brand.intro,
  url: "https://materiayluz.example",
  knowsAbout: [
    "Interiorismo",
    "Diseño de iluminación",
    "Luz indirecta",
    "Visualización 3D",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${fraunces.variable} ${geistSans.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-base text-ivory">
        {/* Atmósfera de luz ambiente (sólo CSS, detrás de todo el contenido) */}
        <div className="atmosphere" aria-hidden />
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-champagne focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-base"
        >
          Saltar al contenido
        </a>
        {children}
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
