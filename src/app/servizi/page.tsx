import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ServiziSection from "@/components/sections/ServiziSection";
import CtaBannerSection from "@/components/sections/CtaBannerSection";

export const metadata: Metadata = {
  title: "Servizi di Fresatura Dentale CAD/CAM",
  description:
    "Scopri i servizi di GIS Centro Fresaggio a Lecce: fresatura CAD/CAM, stampa 3D dentale, protesi su impianti, ortodonzia digitale e consulenza per laboratori odontotecnici.",
};

export default function ServiziPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Page header */}
        <div className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Servizi</p>
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Le nostre specializzazioni
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
              Un&apos;offerta completa di manufatti odontotecnici realizzati con tecnologia digitale
              e controllo qualità su ogni fase di lavorazione.
            </p>
          </div>
        </div>

        <ServiziSection />
        <CtaBannerSection />
      </main>
      <Footer />
    </>
  );
}
