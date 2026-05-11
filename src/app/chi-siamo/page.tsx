import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ChiSiamoSection from "@/components/sections/ChiSiamoSection";
import ProcessoSection from "@/components/sections/ProcessoSection";
import CtaBannerSection from "@/components/sections/CtaBannerSection";
import { Cpu, Printer, ScanLine, Layers, Zap, GraduationCap, FlaskConical } from "lucide-react";

export const metadata: Metadata = {
  title: "Chi Siamo | Centro di Fresaggio Dentale Digitale",
  description:
    "GIS Centro Fresaggio, fondato nel 2020 a Lecce, è il centro di produzione dentale digitale specializzato in fresatura CAD/CAM, stampa 3D e restauri di precisione. Scopri la nostra missione.",
};


const tecnologie = [
  {
    icon: Cpu,
    nome: "Macchine di Fresatura CAD/CAM",
    descrizione: "Per restaurazioni ultra precise con tempi di produzione rapidi.",
  },
  {
    icon: Printer,
    nome: "Stampanti 3D",
    descrizione: "Superano i limiti tradizionali del settore dentale digitale.",
  },
  {
    icon: ScanLine,
    nome: "Scanner intraorali e da banco",
    descrizione: "Per flussi di lavoro digitali continui ed efficienti.",
  },
  {
    icon: Layers,
    nome: "Forni di sinterizzazione",
    descrizione: "Per migliorare la resistenza e la durata dei materiali.",
  },
  {
    icon: Zap,
    nome: "Materiali ad alta qualità",
    descrizione: "Selezionati per assicurare restauri affidabili e duraturi.",
  },
];

const partnership = [
  {
    icon: GraduationCap,
    titolo: "Scuole odontotecniche e centri di formazione",
    descrizione:
      "Offriamo supporto, stage e workshop formativi per preparare la nuova generazione di tecnici dentali, contribuendo attivamente alla crescita della professione.",
  },
  {
    icon: FlaskConical,
    titolo: "Partner nel settore dei materiali",
    descrizione:
      "Collaboriamo con i principali produttori di materiali odontoiatrici per testare e integrare soluzioni sempre più innovative ed efficienti.",
  },
];

export default function ChiSiamoPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Page header */}
        <div className="py-16" style={{ background: "linear-gradient(to right, #0d6585, #062030)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm font-semibold text-white/70 uppercase tracking-wider mb-2">Chi siamo</p>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 uppercase">
              La nostra storia
            </h1>
            <p className="text-white/75 text-lg mx-auto leading-relaxed text-center">
              Fondato nel 2020 a Lecce, GIS Centro Fresaggio è cresciuto rapidamente<br />
              fino a diventare un punto di riferimento nell&apos;industria dentale digitale, guidato dalla passione per<br />
              l&apos;innovazione, la qualità e l&apos;efficienza.
            </p>
          </div>
        </div>

        <ChiSiamoSection compact />

        {/* Missione */}
        <section className="py-20" style={{ backgroundImage: "url('/sfondo-servizi.png')", backgroundSize: "cover", backgroundPosition: "center" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: "#004f76" }}>
                La nostra missione
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 uppercase" style={{ color: "#004f76" }}>
                <span style={{ color: "#48c0ec" }}>Rivoluzionare</span>{" "}l&apos;industria dentale attraverso tecnologie avanzate
              </h2>
              <p className="text-base leading-relaxed mb-4 text-center" style={{ color: "#004f76" }}>
                Ci impegniamo a offrire soluzioni odontotecniche all&apos;avanguardia<br />
                capaci di coniugare precisione, durata ed eccellenza estetica,<br />
                per rispondere alle esigenze dei professionisti dentali e dei loro pazienti.
              </p>
              <p className="text-base leading-relaxed text-center" style={{ color: "#004f76" }}>
                Presso GIS Centro Fresaggio l&apos;eccellenza non è solo un obiettivo,<br />
                ma uno standard che guida ogni aspetto del nostro lavoro.<br />
                Crediamo che l&apos;unione tra artigianalità e tecnologia possa dare vita<br />
                a un futuro in cui i restauri dentali siano sempre più precisi, efficienti e accessibili.
              </p>
            </div>
          </div>
        </section>

        {/* Gallery foto */}
        <section className="py-20 bg-white overflow-hidden">
          <div className="flex gap-4 overflow-x-auto px-4 sm:px-8 pb-4 scrollbar-hide snap-x snap-mandatory">
            {[
              { src: "/gallery/gallery-1.jpg", alt: "GIS Centro Fresaggio — laboratorio" },
              { src: "/gallery/gallery-2.jpg", alt: "GIS Centro Fresaggio — fresatura CAD/CAM", objectPosition: "center 70%" },
              { src: "/gallery/gallery-3.jpg", alt: "GIS Centro Fresaggio — attrezzature" },
              { src: "/gallery/gallery-4.jpg", alt: "GIS Centro Fresaggio — restauri dentali", objectPosition: "center 30%" },
              { src: "/gallery/gallery-5.jpg", alt: "GIS Centro Fresaggio — produzione" },
              { src: "/gallery/gallery-6.avif", alt: "GIS Centro Fresaggio — tecnologia digitale" },
            ].map(({ src, alt, objectPosition }) => (
              <div
                key={src}
                className="shrink-0 snap-start w-72 h-56 sm:w-96 sm:h-72 rounded-2xl overflow-hidden"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={alt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  style={objectPosition ? { objectPosition } : undefined}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Tecnologie */}
        <section className="py-20" style={{ background: "linear-gradient(to right, #0d6585, #062030)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="text-sm font-semibold text-white/70 uppercase tracking-wider mb-2">Tecnologie ed attrezzature</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 uppercase">
                Investiamo nell&apos;innovazione
              </h2>
              <p className="text-white/75 max-w-xl mx-auto leading-relaxed">
                Il nostro impegno per l&apos;innovazione si riflette nell&apos;investimento in<br />
                macchinari all&apos;avanguardia che garantiscono precisione, efficienza ed eccellenza.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {tecnologie.map(({ icon: Icon, nome, descrizione }) => (
                <div key={nome} className="p-6 rounded-2xl border border-white/10 bg-white/10">
                  <h3 className="font-semibold mb-1" style={{ color: "#48c0ec" }}>{nome}</h3>
                  <p className="text-sm text-white/70 leading-relaxed">{descrizione}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Partnership strategiche */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 uppercase" style={{ color: "#004f76" }}>
                Partnership strategiche
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
                Oltre alla collaborazione con studi dentistici e laboratori odontotecnici, lavoriamo
                attivamente con diverse realtà del settore per promuovere l&apos;innovazione.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
              {partnership.map(({ icon: Icon, titolo, descrizione }) => (
                <div key={titolo} className="p-8 rounded-2xl border border-primary/20 bg-primary/4 space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground text-lg uppercase">{titolo}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{descrizione}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ProcessoSection />
        <CtaBannerSection />
      </main>
      <Footer />
    </>
  );
}
