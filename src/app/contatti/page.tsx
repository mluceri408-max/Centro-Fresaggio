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
        <ContattiSection />
      </main>
      <Footer />
    </>
  );
}
