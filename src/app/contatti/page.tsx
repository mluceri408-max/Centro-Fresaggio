import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContattiSection from "@/components/sections/ContattiSection";

export const metadata: Metadata = {
  title: "Contatti | GIS Centro Fresaggio Lecce",
  description:
    "Contatta GIS Centro Fresaggio a Lecce per un preventivo di fresatura dentale CAD/CAM, protesi digitali o collaborazione professionale. Tel: 0832 15 63 902.",
};

export default function ContattiPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Page header */}
        <div className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Contatti</p>
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Siamo qui per te
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
              Contattaci per un preventivo senza impegno, per una consulenza tecnica
              o per avviare una collaborazione continuativa con il tuo studio.
            </p>
          </div>
        </div>

        <ContattiSection />
      </main>
      <Footer />
    </>
  );
}
