import Header from "@/app/components/Header";
import Hero from "@/app/components/Hero";
import Concepto from "@/app/components/Concepto";
import Iluminacion from "@/app/components/Iluminacion";
import Proceso from "@/app/components/Proceso";
import Contacto from "@/app/components/Contacto";
import Footer from "@/app/components/Footer";
import Showroom from "@/app/components/showroom/Showroom";

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenido">
        <Hero />
        <Concepto />
        <Showroom />
        <Iluminacion />
        <Proceso />
        <Contacto />
      </main>
      <Footer />
    </>
  );
}
