"use client";

import { useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";

type SlideDefault = {
  layout: "default";
  titolo: string;
  paragrafi: string[];
};

type SlideChecklist = {
  layout: "checklist";
  titolo: string;
  paragrafo: string;
  punti: string[];
  valori: { titolo: string; descrizione: string; icona: string }[];
};

type SlidePromo = {
  layout: "promo";
  titolo: string;
  descrizione: string;
  punti: string[];
  cta: string;
};

type Slide = SlideDefault | SlideChecklist | SlidePromo;

const slides: Slide[] = [
  {
    layout: "default",
    titolo: "Affidati a chi fa della qualità una professione",
    paragrafi: [
      "Supportiamo laboratori odontotecnici con un team di più di 10 persone, esperto in fresaggio digitale e project management. Ogni progetto è seguito in ogni dettaglio, dalla consulenza iniziale fino alla consegna, con soluzioni su misura anche per i casi più complessi.",
      "Tecnologia all'avanguardia, formazione continua e attenzione alla qualità sono la nostra garanzia per risultati rapidi, precisi e affidabili. Affidati a un partner che unisce competenza, trasparenza e supporto costante.",
    ],
  },
  {
    layout: "checklist",
    titolo: "Il partner tecnologico per il tuo studio dentistico",
    paragrafo:
      "Fondato nel 2020, GIS Centro Fresaggio è cresciuto rapidamente diventando un punto di riferimento nel settore della produzione dentale digitale. Il nostro obiettivo è colmare il divario tra l'artigianato tradizionale e i progressi digitali moderni, offrendo restauri con precisione e durata senza precedenti grazie a tecnologia CAD/CAM e stampa 3D.",
    punti: [
      "Fresatura CAD/CAM con macchine di ultima generazione",
      "Stampa 3D per guide chirurgiche, modelli e provvisori",
      "Scanner intraorali e da banco per workflow digitale completo",
      "Forni di sintetizzazione per massima resistenza dei materiali",
      "Materiali certificati CE con tracciabilità completa",
      "Formazione continua per tecnici e professionisti del settore",
    ],
    valori: [
      {
        titolo: "Innovazione",
        descrizione: "adottare costantemente gli ultimi progressi nella tecnologia CAD/CAM",
        icona: "/icona-innovazione.png",
      },
      {
        titolo: "Qualità",
        descrizione: "fornire precisione e durata in ogni restauro",
        icona: "/icona-qualita.png",
      },
      {
        titolo: "Efficienza",
        descrizione: "ottimizzazione dei tempi senza compromettere la qualità",
        icona: "/icona-efficienza.png",
      },
    ],
  },
  {
    layout: "promo",
    titolo: "Offerte esclusive per i tuoi ordini",
    descrizione:
      "Promozioni riservate ai professionisti del settore. Risparmia sui servizi più richiesti e ottimizza il budget del tuo laboratorio.",
    punti: [
      "Sconto 15% sugli ordini superiori a 10 pezzi",
      "Bundle vantaggioso per fresatura zirconia + verniciatura",
      "Offerta stagionale su corone e protesi in PMMA",
      "Tariffe dedicate per collaborazioni continuative",
    ],
    cta: "Richiedi listino",
  },
];

export default function ChiSiamoCarousel() {
  const [current, setCurrent] = useState(0);
  const [hoveredCatalog, setHoveredCatalog] = useState(false);
  const [hoveredListino, setHoveredListino] = useState(false);

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);

  const slide = slides[current];

  return (
    <section id="chi-siamo-carousel" className="relative sm:-mt-20 z-10 flex items-center overflow-hidden bg-transparent">

      {/* Background image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/Sfondo%20banner.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-top"
      />

      {/* "Scopri chi siamo" nel tab in cima all'arco */}
      <a
        href="#chi-siamo-carousel"
        className="absolute top-3 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-white/80 hover:text-white transition-colors"
      >
        <span className="text-xs font-bold tracking-widest uppercase">Scopri chi siamo</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </a>

      {/* Left arrow */}
      <button
        onClick={prev}
        aria-label="Slide precedente"
        className="absolute left-3 sm:left-5 top-[58%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Right arrow */}
      <button
        onClick={next}
        aria-label="Slide successivo"
        className="absolute right-3 sm:right-5 top-[58%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Slide content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-14 lg:px-20 pt-10 sm:pt-24 pb-8 sm:pb-14">

        {slide.layout === "default" && (
          <div className="grid grid-cols-[3fr_2fr] gap-3 sm:gap-8 items-stretch">

            {/* Left: content box con pellicola trasparente */}
            <div className="relative rounded-xl sm:rounded-2xl overflow-hidden p-3 sm:p-8 lg:p-10 flex flex-col gap-2 sm:gap-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/Pellicola%20trasparente.png"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover"
                style={{ opacity: 0.32 }}
              />
              <div className="relative z-10 space-y-1.5 sm:space-y-5">
                <h2 className="text-sm sm:text-3xl lg:text-4xl font-bold text-white leading-tight uppercase">
                  {slide.titolo}
                </h2>
                <div className="space-y-1.5 sm:space-y-3">
                  {slide.paragrafi.map((p, i) => (
                    <p key={i} className="text-white/80 text-[9px] sm:text-sm leading-relaxed">{p}</p>
                  ))}
                </div>
              </div>
              <div className="relative z-10 w-fit">
                <div
                  className="absolute inset-0 rounded-full pointer-events-none transition-all duration-300"
                  style={{
                    padding: "2px",
                    background: hoveredCatalog
                      ? "linear-gradient(to bottom right, #ea6830, #c94022)"
                      : "#00d2ff",
                    WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    WebkitMaskComposite: "xor",
                    maskComposite: "exclude",
                  }}
                />
                <button
                  onMouseEnter={() => setHoveredCatalog(true)}
                  onMouseLeave={() => setHoveredCatalog(false)}
                  className="text-white/90 transition-colors duration-300 text-[8px] sm:text-xs font-bold tracking-widest uppercase px-3 sm:px-6 py-1.5 sm:py-2.5 rounded-full bg-transparent"
                >
                  Scarica il nostro catalogo
                </button>
              </div>
            </div>

            {/* Right: photo */}
            <div className="relative rounded-xl sm:rounded-2xl overflow-hidden min-h-[8rem] sm:min-h-[12rem] lg:min-h-[16rem]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/foto-banner1.png"
                alt="GIS Centro Fresaggio — qualità professionale"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>

          </div>
        )}

        {slide.layout === "checklist" && (
          <div className="grid grid-cols-[3fr_2fr] gap-3 sm:gap-8 items-stretch">

            {/* Left: content box con pellicola trasparente */}
            <div className="relative rounded-xl sm:rounded-2xl overflow-hidden p-3 sm:p-8 lg:p-10 flex flex-col gap-2 sm:gap-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/Pellicola%20trasparente.png"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover"
                style={{ opacity: 0.32 }}
              />
              <div className="relative z-10 space-y-1.5 sm:space-y-4">
                <h2 className="text-sm sm:text-2xl lg:text-3xl font-bold text-white leading-tight uppercase">
                  Il partner tecnologico per<br />il tuo studio dentistico
                </h2>
                <p className="text-white/80 text-[9px] sm:text-sm leading-relaxed">{slide.paragrafo}</p>
                <ul className="space-y-1 sm:space-y-2 pt-0.5 sm:pt-1">
                  {slide.punti.map((punto, i) => (
                    <li key={i} className="flex items-start gap-1.5 sm:gap-2">
                      <CheckCircle2 className="w-2.5 h-2.5 sm:w-4 sm:h-4 mt-0.5 shrink-0" style={{ color: "#00d2ff" }} />
                      <span className="text-white/85 text-[9px] sm:text-sm leading-snug">{punto}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: valori */}
            <div className="flex flex-col justify-start lg:justify-center gap-3 sm:gap-6 lg:gap-7 pl-0 lg:pl-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/certificazioni.png"
                alt="ISO 13485:2016 — ISO 9001:2015"
                className="w-auto max-w-[80px] sm:max-w-[180px] object-contain mb-1 sm:mb-2"
              />
              {slide.valori.map(({ titolo, descrizione, icona }, i) => (
                <div key={i} className="flex flex-col gap-0.5 sm:gap-1.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={icona} alt={titolo} className="w-4 h-4 sm:w-8 sm:h-8 mb-0.5 sm:mb-1 object-contain" />
                  <span className="text-[9px] sm:text-base font-bold uppercase tracking-wide" style={{ color: "#00d2ff" }}>
                    {titolo}
                  </span>
                  <span className="hidden sm:block text-white/75 text-sm leading-snug">{descrizione}</span>
                </div>
              ))}
            </div>

          </div>
        )}

        {slide.layout === "promo" && (
          <div className="grid grid-cols-[3fr_2fr] gap-3 sm:gap-8 items-stretch">

            {/* Left: content box con pellicola trasparente */}
            <div className="relative rounded-xl sm:rounded-2xl overflow-hidden p-3 sm:p-8 lg:p-10 flex flex-col gap-2 sm:gap-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/Pellicola%20trasparente.png"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover"
                style={{ opacity: 0.32 }}
              />
              <div className="relative z-10 space-y-1.5 sm:space-y-4">
                <h2 className="text-sm sm:text-3xl lg:text-4xl font-bold text-white leading-tight uppercase">
                  {slide.titolo}
                </h2>
                <p className="text-white/80 text-[9px] sm:text-sm leading-relaxed">{slide.descrizione}</p>
                <ul className="space-y-1 sm:space-y-2 pt-0.5 sm:pt-1">
                  {slide.punti.map((punto, i) => (
                    <li key={i} className="flex items-start gap-1.5 sm:gap-2">
                      <CheckCircle2 className="w-2.5 h-2.5 sm:w-4 sm:h-4 mt-0.5 shrink-0" style={{ color: "#00d2ff" }} />
                      <span className="text-white/85 text-[9px] sm:text-sm leading-snug">{punto}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative z-10 w-fit">
                <div
                  className="absolute inset-0 rounded-full pointer-events-none transition-all duration-300"
                  style={{
                    padding: "2px",
                    background: hoveredListino
                      ? "linear-gradient(to bottom right, #ea6830, #c94022)"
                      : "#00d2ff",
                    WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    WebkitMaskComposite: "xor",
                    maskComposite: "exclude",
                  }}
                />
                <button
                  onMouseEnter={() => setHoveredListino(true)}
                  onMouseLeave={() => setHoveredListino(false)}
                  className="text-white/90 transition-colors duration-300 text-[8px] sm:text-xs font-bold tracking-widest uppercase px-3 sm:px-6 py-1.5 sm:py-2.5 rounded-full bg-transparent"
                >
                  {slide.cta}
                </button>
              </div>
            </div>

            {/* Right: promo image */}
            <div className="relative rounded-xl sm:rounded-2xl overflow-hidden min-h-[8rem] sm:min-h-[12rem] lg:min-h-[16rem]" style={{ backgroundColor: "#0d2a4a" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/promo-offerte.png"
                alt="Offerte esclusive per professionisti"
                className="absolute inset-0 w-full h-full object-contain"
              />
            </div>

          </div>
        )}

      </div>

      {/* Dot indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Vai al slide ${i + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === current ? "bg-white w-6" : "bg-white/35 w-2"
            }`}
          />
        ))}
      </div>

    </section>
  );
}
