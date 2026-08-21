import Nav from "@/components/Nav";
import HeroLucifer from "@/components/HeroLucifer";
import Manifiesto from "@/components/Manifiesto";
import Pilares from "@/components/Pilares";
import MealPrep from "@/components/MealPrep";
import Beneficios from "@/components/Beneficios";
import Autor from "@/components/Autor";
import PricingRitual from "@/components/PricingRitual";
import Contacto from "@/components/Contacto";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Nav />
      <HeroLucifer />
      <Manifiesto />
      <Pilares />
      <MealPrep />
      <Beneficios />
      <Autor />
      <PricingRitual />
      <Contacto />
      <Footer />
    </main>
  );
}
