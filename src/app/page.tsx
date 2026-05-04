import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import ChiSiamoCarousel from "@/components/sections/ChiSiamoCarousel";
import StatisticheSection from "@/components/sections/StatisticheSection";
import ServiziSection from "@/components/sections/ServiziSection";
import ProcessoSection from "@/components/sections/ProcessoSection";
import ContattiSection from "@/components/sections/ContattiSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ChiSiamoCarousel />
        <StatisticheSection />
        <ServiziSection preview />
        <ProcessoSection />
        <ContattiSection slim />
      </main>
      <Footer />
    </>
  );
}
