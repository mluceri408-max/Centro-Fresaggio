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
        <ServiziSection />
        <CtaBannerSection />
      </main>
      <Footer />
    </>
  );
}
